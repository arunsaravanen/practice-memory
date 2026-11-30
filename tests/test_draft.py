"""draft_field_note. Validation and receipts, no instance."""

import io
import json
import urllib.error

import pytest

from practice_memory import config, core, servicenow

LIVE = config.load(
    {
        "PM_MODE": "live",
        "SN_INSTANCE": "x.service-now.com",
        "SN_MCP_USER": "u",
        "SN_MCP_PASSWORD": "p",
    }
)
GOOD = {
    "title": "Journey flow could not write",
    "narrative": "The flow could not update the journey record.",
    "constraint": "Scope governs what a flow can write and no grant unlocked it.",
    "module": "Platform Core",
    "ask_me_about": "arun.saravanen",
}


@pytest.fixture
def instance(monkeypatch):
    """Record what would be written; never touch a network."""
    writes = []

    def fake_get(inst, user, pw, table, query="", fields=None, limit=8):
        if table == core.MODULE_TABLE:
            return [{"name": "Platform Core", "sys_id": "mod123"}]
        return [{"number": "FN0000099", "title": "t", "state": "draft"}]

    def fake_create(inst, user, pw, table, data):
        writes.append((table, data))
        return {"sys_id": "new123"}

    monkeypatch.setattr(servicenow, "get_records", fake_get)
    monkeypatch.setattr(servicenow, "create_record", fake_create)
    return writes


def test_a_good_note_returns_a_receipt_with_a_number_and_link(instance):
    r = core.draft_field_note(**GOOD, cfg=LIVE)
    # A receipt, not a promise. "It has been saved" is unverifiable; a number and
    # a link can be checked.
    assert r["number"] == "FN0000099"
    assert "new123" in r["url"]


@pytest.mark.parametrize(
    "missing", ["title", "narrative", "constraint", "module", "ask_me_about"]
)
def test_each_required_field_is_refused_when_absent(instance, missing):
    payload = {**GOOD, missing: ""}
    with pytest.raises(core.DraftRejected, match=missing):
        core.draft_field_note(**payload, cfg=LIVE)
    assert instance == [], "a rejected note must leave nothing behind"


def test_whitespace_does_not_count_as_a_value(instance):
    with pytest.raises(core.DraftRejected):
        core.draft_field_note(**{**GOOD, "constraint": "   "}, cfg=LIVE)
    assert instance == []


def test_a_missing_field_is_refused_with_a_question_not_an_error(instance):
    """PM-17. A specific question gets answered; a generic error gets abandoned."""
    with pytest.raises(
        core.DraftRejected, match="What made the obvious fix unavailable"
    ):
        core.draft_field_note(**{**GOOD, "constraint": ""}, cfg=LIVE)
    assert instance == []


def test_only_the_missing_field_is_asked_about(instance):
    """Asking after a field they already supplied teaches the reader to skim."""
    with pytest.raises(core.DraftRejected) as refusal:
        core.draft_field_note(**{**GOOD, "constraint": ""}, cfg=LIVE)
    assert "ask_me_about" not in str(refusal.value)


def test_an_unknown_module_is_refused_and_says_what_to_do(instance):
    with pytest.raises(core.DraftRejected, match="list_taxonomy"):
        core.draft_field_note(**{**GOOD, "module": "Nonsense"}, cfg=LIVE)
    assert instance == [], "nothing should be written for an unknown module"


def test_module_matching_is_case_insensitive(instance):
    core.draft_field_note(**{**GOOD, "module": "platform core"}, cfg=LIVE)
    assert instance[0][1]["module"] == "mod123"


def test_state_is_always_draft(instance):
    core.draft_field_note(**GOOD, cfg=LIVE)
    assert instance[0][1]["state"] == "draft"


def test_choice_labels_are_converted_to_stored_values(instance):
    core.draft_field_note(**GOOD, origin_phase="Discovery / Design", cfg=LIVE)
    assert instance[0][1]["origin_phase"] == "design"


def test_fixture_mode_refuses_to_write():
    # Writing in fixture mode would mean the eval harness could create records.
    with pytest.raises(core.DraftRejected, match="fixture mode"):
        core.draft_field_note(**GOOD, cfg=config.load({}))


def test_a_record_that_comes_back_empty_is_reported_not_receipted(monkeypatch):
    """The D-39 trap, guarded.

    A 201 with a sys_id looks like success even when every field was silently
    dropped for want of a field-level ACL. Returning a cheerful receipt for a
    blank record is worse than an error, because nobody goes looking.
    """
    monkeypatch.setattr(servicenow, "create_record", lambda *a, **k: {"sys_id": "s"})

    def fake_get(inst, user, pw, table, query="", fields=None, limit=8):
        if table == core.MODULE_TABLE:
            return [{"name": "Platform Core", "sys_id": "mod123"}]
        return [{"number": "FN0000099", "title": "", "state": "draft"}]

    monkeypatch.setattr(servicenow, "get_records", fake_get)
    with pytest.raises(core.DraftRejected, match="D-39"):
        core.draft_field_note(**GOOD, cfg=LIVE)


class _FakeHTTPError(urllib.error.HTTPError):
    """An HTTPError carrying a body, which is what the real one does."""

    def __init__(self, code: int, body: str):
        super().__init__(
            url="https://x/api",
            code=code,
            msg="err",
            hdrs=None,
            fp=io.BytesIO(body.encode()),
        )


def test_403_reports_the_data_policy_not_a_guess_about_acls():
    """A create refused by a Data Policy must say so.

    Regression for D-61. The handler used to discard the response body and
    assert an ACL cause, which sends the reader hunting through ACLs for a
    mandatory-field problem.
    """
    exc = _FakeHTTPError(
        403,
        json.dumps(
            {
                "error": {
                    "message": "Operation Failed",
                    "detail": "Data Policy Exception: \n\tThe following fields are mandatory: Integration type",
                }
            }
        ),
    )
    detail = servicenow._error_detail(exc)
    assert "Data Policy Exception" in detail
    assert "Integration type" in detail


def test_error_detail_is_empty_when_the_body_is_not_json():
    """A parse failure must not become a second error on top of the first."""
    assert servicenow._error_detail(_FakeHTTPError(500, "<html>gateway</html>")) == ""


def test_error_detail_is_empty_when_the_shape_is_unexpected():
    assert (
        servicenow._error_detail(_FakeHTTPError(403, json.dumps({"result": []}))) == ""
    )
