"""PM-34. A response the instance should never give must name its likely cause."""

import subprocess
import sys
import urllib.request

import pytest

from practice_memory import config, servicenow


class _Resp:
    def __init__(self, body):
        self.body = body

    def __enter__(self):
        return self

    def __exit__(self, *a):
        return False

    def read(self):
        return self.body


def _serve(monkeypatch, outcome):
    def fake_urlopen(req, timeout):
        if isinstance(outcome, Exception):
            raise outcome
        return _Resp(outcome)

    monkeypatch.setattr(urllib.request, "urlopen", fake_urlopen)


def _calls():
    return [
        lambda: servicenow.get_records("i", "u", "p", table="t"),
        lambda: servicenow.create_record("i", "u", "p", table="t", data={}),
    ]


@pytest.mark.parametrize("call", _calls())
def test_html_with_a_200_names_suspension_instead_of_a_decode_error(monkeypatch, call):
    """Found 2026-10-07: a suspended instance answered 200 with an HTML page and
    six tests died on a JSONDecodeError that named nothing."""
    _serve(monkeypatch, b"<html>suspended</html>")
    with pytest.raises(servicenow.ServiceNowUnavailable, match="suspended"):
        call()


@pytest.mark.parametrize("call", _calls())
def test_a_timeout_reports_the_instance_as_unavailable(monkeypatch, call):
    _serve(monkeypatch, TimeoutError())
    with pytest.raises(servicenow.ServiceNowUnavailable, match="timed out"):
        call()


def test_unavailable_is_still_a_servicenow_error_for_existing_callers():
    assert issubclass(servicenow.ServiceNowUnavailable, servicenow.ServiceNowError)


def test_config_repr_never_contains_the_password():
    """pytest printed this repr, password included, into a failure header."""
    cfg = config.Config(mode="live", instance="i", user="u", password="hunter2-secret")
    assert "hunter2-secret" not in repr(cfg)
    assert "hunter2-secret" not in str(cfg)
    assert cfg.password == "hunter2-secret"


@pytest.mark.parametrize(
    "given",
    ["https://x.service-now.com/", "http://x.service-now.com", "x.service-now.com"],
)
def test_instance_may_be_a_url_or_a_bare_host(given):
    """.env.example shows a URL, and the client prefixes https:// itself."""
    cfg = config.load({"SN_INSTANCE": given})
    assert cfg.instance == "x.service-now.com"


def test_core_imports_no_mcp():
    """Invariant 7, which until PM-34 was asserted only in a docstring."""
    code = (
        "import sys, practice_memory.core;"
        "bad=[m for m in sys.modules if m=='mcp' or m.startswith('mcp.')];"
        "sys.exit(repr(bad) if bad else 0)"
    )
    done = subprocess.run(
        [sys.executable, "-c", code], capture_output=True, text=True, check=False
    )
    assert done.returncode == 0, done.stderr
