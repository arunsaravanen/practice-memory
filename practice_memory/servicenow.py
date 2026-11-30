"""Thin ServiceNow Table API client. Knows HTTP, knows nothing about field notes.

Two things learned on the instance are encoded here rather than left to callers:

1. **A 200 is not data.** ServiceNow returns 200 with an empty result set when
   row-level ACLs filter everything out, which is indistinguishable from reading
   an empty table. Callers get the rows and decide; this module never reports
   success as though it were content. See D-29.
2. **Basic auth is gated.** Calls 401 unless the account holds
   `snc_basic_auth_api_access`. The error message says so, because a bare 401
   sent someone hunting for a wrong password for an hour. See D-28.
"""

import base64
import json
import urllib.error
import urllib.parse
import urllib.request

TIMEOUT_SECONDS = 20


class ServiceNowError(RuntimeError):
    """A call to the instance failed. Message is safe to surface to a user."""


class ServiceNowUnavailable(ServiceNowError):
    """The instance did not answer as an API at all, so nothing can be concluded."""


def _read_result(response, instance: str):
    """Parse a Table API body. A 200 carrying HTML is an instance, not an API."""
    try:
        return json.loads(response.read()).get("result")
    except (ValueError, AttributeError) as exc:
        raise ServiceNowUnavailable(
            f"{instance} answered with something other than Table API JSON. It is "
            "probably suspended, hibernating or redirecting to a login page. Open "
            "it in a browser to see which."
        ) from exc


def _timed_out(instance: str) -> ServiceNowUnavailable:
    return ServiceNowUnavailable(
        f"{instance} timed out after {TIMEOUT_SECONDS}s. It may be waking up."
    )


def _auth_header(user: str, password: str) -> str:
    return "Basic " + base64.b64encode(f"{user}:{password}".encode()).decode()


def get_records(
    instance: str,
    user: str,
    password: str,
    table: str,
    query: str = "",
    fields: list[str] | None = None,
    limit: int = 8,
    display_value: str = "true",
) -> list[dict]:
    """Return rows from a table. Display values by default, so choices arrive as labels.

    `sysparm_display_value=true` matters for reading: without it a choice comes
    back as 'problem_solution' and a reference as a sys_id, neither of which is
    what the answer contract shows a reader.

    The export wants the opposite (PM-31). A backup restored from display values
    would turn every reference into a name that cannot be written back, so it
    asks for `all`, which returns each field as {"value", "display_value"}.
    """
    params = {
        "sysparm_limit": str(limit),
        "sysparm_display_value": display_value,
        "sysparm_exclude_reference_link": "true",
    }
    if query:
        params["sysparm_query"] = query
    if fields:
        params["sysparm_fields"] = ",".join(fields)

    url = f"https://{instance}/api/now/table/{table}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(
        url,
        headers={
            "Authorization": _auth_header(user, password),
            "Accept": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT_SECONDS) as response:
            return _read_result(response, instance) or []
    except urllib.error.HTTPError as exc:
        if exc.code == 401:
            raise ServiceNowError(
                f"{instance} rejected the credentials for {user!r}. If the password is "
                "correct, the account is probably missing the "
                "'snc_basic_auth_api_access' role, which this instance requires for "
                "basic auth (see D-28)."
            ) from exc
        if exc.code == 403:
            raise ServiceNowError(
                f"{user!r} is authenticated but not permitted to read {table!r}. "
                "Check the x_snc_pmem.reader role and the table ACLs."
            ) from exc
        raise ServiceNowError(
            f"{instance} returned HTTP {exc.code} for {table!r}"
        ) from exc
    except TimeoutError as exc:
        raise _timed_out(instance) from exc
    except urllib.error.URLError as exc:
        raise ServiceNowUnavailable(
            f"Could not reach {instance}: {exc.reason}"
        ) from exc


def get_choice_labels(
    instance: str, user: str, password: str, table: str
) -> dict[str, dict[str, str]]:
    """Return {column: {stored_value: label}} for a table's choice fields.

    Why this exists: the Table API will not resolve choice labels for this app's
    columns. `sysparm_display_value=all` returns display_value identical to value
    ('design', not 'Discovery / Design'), because the dictionary's `choice`
    attribute is empty and the SDK's `dropdown` option does not populate it.

    Reading `sys_choice` directly is the reliable path, and PM-10's list_taxonomy
    needs this same map to give the model real facet values, so it is shared
    rather than a workaround bolted onto one caller.
    """
    rows = get_records(
        instance,
        user,
        password,
        table="sys_choice",
        query=f"name={table}^inactive=false",
        fields=["element", "value", "label"],
        limit=500,
    )
    labels: dict[str, dict[str, str]] = {}
    for row in rows:
        element = row.get("element")
        if element:
            labels.setdefault(element, {})[row.get("value", "")] = row.get("label", "")
    return labels


def _error_detail(exc: urllib.error.HTTPError) -> str:
    """Pull ServiceNow's own explanation out of an error response.

    Returns "" when the body is missing or not the shape we expect. The caller
    always has a fallback, so a parse failure must never become a second error
    on top of the first.
    """
    try:
        body = json.load(exc)
    except (ValueError, OSError, AttributeError):
        # ValueError covers malformed JSON and bad encoding, OSError a body
        # that cannot be read, AttributeError an error object with no stream.
        return ""
    error = body.get("error") if isinstance(body, dict) else None
    if not isinstance(error, dict):
        return ""
    parts = [str(error.get(k, "")).strip() for k in ("message", "detail")]
    return " ".join(p for p in parts if p)


def create_record(
    instance: str, user: str, password: str, table: str, data: dict
) -> dict | None:
    """Insert one record. Returns the created row, or raises ServiceNowError."""
    url = f"https://{instance}/api/now/table/{table}"
    req = urllib.request.Request(
        url,
        method="POST",
        data=json.dumps(data).encode(),
        headers={
            "Authorization": _auth_header(user, password),
            "Accept": "application/json",
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT_SECONDS) as response:
            return _read_result(response, instance)
    except urllib.error.HTTPError as exc:
        # Read the body before guessing. A 403 here has two quite different
        # causes and ServiceNow tells you which: an ACL refusal, or a Data
        # Policy rejecting the payload. This used to assert the first and
        # discard the server's answer, which sent the reader hunting through
        # ACLs for a mandatory-field problem (D-61).
        detail = _error_detail(exc)
        if exc.code == 403:
            raise ServiceNowError(
                f"{instance} refused the create on {table!r} as {user!r}: "
                f"{detail or 'no detail returned. Check the ACLs for this table.'}"
            ) from exc
        raise ServiceNowError(
            f"{instance} returned HTTP {exc.code} creating {table!r}"
            + (f": {detail}" if detail else "")
        ) from exc
    except TimeoutError as exc:
        raise _timed_out(instance) from exc
    except urllib.error.URLError as exc:
        raise ServiceNowUnavailable(
            f"Could not reach {instance}: {exc.reason}"
        ) from exc
