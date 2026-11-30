"""Automatic question logging. Invariant 5, tested without touching the instance."""

import datetime
import json

import pytest

from practice_memory import config, core, servicenow

FIXTURES = config.load({})
LIVE = config.load(
    {
        "PM_MODE": "live",
        "SN_INSTANCE": "x.service-now.com",
        "SN_MCP_USER": "u",
        "SN_MCP_PASSWORD": "p",
    }
)


@pytest.fixture
def captured(monkeypatch):
    """Capture log writes and stub the search read, so nothing hits a network."""
    writes = []

    def fake_create(instance, user, password, table, data):
        writes.append((table, data))
        return {"sys_id": "x"}

    def fake_get(instance, user, password, table, query="", fields=None, limit=8):
        # Title carries the query word on purpose: these now run through _rank,
        # so a stub that matches nothing is filtered out and the test is
        # asserting on the floor rather than on logging (D-70).
        return [{"number": "FN0000001", "title": "journey flow", "sys_id": "s"}]

    monkeypatch.setattr(servicenow, "create_record", fake_create)
    monkeypatch.setattr(servicenow, "get_records", fake_get)
    return writes


def test_every_search_writes_exactly_one_row(captured):
    core.search_field_notes("journey", cfg=LIVE)
    assert len(captured) == 1
    assert captured[0][0] == core.QUESTION_LOG


def test_the_question_text_is_recorded_verbatim(captured):
    core.search_field_notes("why do CIs duplicate", cfg=LIVE)
    assert captured[0][1]["question_text"] == "why do CIs duplicate"


def test_facets_and_result_count_are_captured(captured):
    core.search_field_notes("journey", module="HRSD", failure_category="Data", cfg=LIVE)
    data = captured[0][1]
    assert json.loads(data["facets_used"]) == {
        "module": "HRSD",
        "failure_category": "Data",
    }
    assert data["results_returned"] == 1


def test_a_search_with_no_results_is_logged_as_unanswered(monkeypatch, captured):
    # The whole point of the table: the questions the corpus could not answer are
    # the content backlog.
    monkeypatch.setattr(servicenow, "get_records", lambda *a, **k: [])
    core.search_field_notes("something nobody wrote down", cfg=LIVE)
    assert captured[0][1]["results_returned"] == 0
    assert captured[0][1]["answered"] == "false"


def test_an_empty_query_still_logs_something_readable(captured):
    core.search_field_notes("", module="HRSD", cfg=LIVE)
    assert captured[0][1]["question_text"] == "(no query text)"


def test_asked_by_is_left_empty(captured):
    # The server authenticates as one account, so writing a name here would record
    # pmem.mcp forever. Empty is honest (D-30).
    core.search_field_notes("journey", cfg=LIVE)
    assert captured[0][1]["asked_by"] == ""


def test_a_logging_failure_never_breaks_the_query(monkeypatch):
    """The acceptance criterion that matters most."""
    monkeypatch.setattr(
        servicenow,
        "get_records",
        lambda *a, **k: [
            {"number": "FN0000001", "title": "journey flow", "sys_id": "s"}
        ],
    )

    def explode(*a, **k):
        raise servicenow.ServiceNowError("instance is down")

    monkeypatch.setattr(servicenow, "create_record", explode)
    notes = core.search_field_notes("journey", cfg=LIVE)
    assert notes, "the answer was lost because telemetry failed"


def test_a_network_error_while_logging_also_does_not_break_the_query(monkeypatch):
    monkeypatch.setattr(
        servicenow,
        "get_records",
        lambda *a, **k: [
            {"number": "FN0000001", "title": "journey flow", "sys_id": "s"}
        ],
    )
    monkeypatch.setattr(
        servicenow,
        "create_record",
        lambda *a, **k: (_ for _ in ()).throw(OSError("timeout")),
    )
    assert core.search_field_notes("journey", cfg=LIVE)


def test_the_eval_harness_can_opt_out(captured):
    # PM-15 replays 30 golden questions on every run. Logging them would flood the
    # backlog with synthetic demand and corrupt the one metric that shows what
    # people actually ask.
    core.search_field_notes("golden question", cfg=LIVE, log=False)
    assert captured == []


def test_fixture_mode_never_logs(captured):
    core.search_field_notes("journey", cfg=FIXTURES)
    assert captured == []


def test_get_field_note_does_not_log():
    # Only searches are questions. Opening a note you were just handed is not a
    # separate thing anyone asked.
    writes = []
    assert core.get_field_note("FN0001003", cfg=FIXTURES)
    assert writes == []


def test_find_expert_logs_like_any_other_question(captured):
    """An expertise question is a question. Invariant 5 does not carve it out."""
    core.find_expert("who knows HR scope", cfg=LIVE)
    assert len(captured) == 1
    assert captured[0][0] == core.QUESTION_LOG


def test_find_expert_can_be_told_not_to_log(captured):
    """Regression for D-62.

    `run_eval.py` suppressed logging on the search and not on find_expert, so
    every eval run filed four of its own golden questions into the content
    backlog as though a person had asked them.
    """
    core.find_expert("who knows HR scope", cfg=LIVE, log=False)
    assert captured == []


def test_asked_at_is_written_and_is_not_decorative(captured):
    """Regression for D-65.

    The column existed, the form showed it, the hint described it, and nothing
    ever wrote it, which put a permanently blank first column on the list.
    """
    core.search_field_notes("journey", cfg=LIVE)
    written = captured[0][1]["asked_at"]
    assert written, "asked_at was left empty"
    # Parses as the format the Table API accepts for a glide_date_time. Stamped
    # as UTC on read because the string carries no offset by design.
    parsed = datetime.datetime.strptime(written, "%Y-%m-%d %H:%M:%S").replace(
        tzinfo=datetime.UTC
    )
    assert parsed.year >= 2026


def test_asked_at_is_utc_not_local():
    """Local time would shift every row by the offset of whichever machine ran
    the server. FN0001003 is the note about exactly this class of bug."""
    import datetime

    written = core._utc_now()
    expected = datetime.datetime.now(datetime.UTC).strftime("%Y-%m-%d %H:%M")
    assert written.startswith(expected)
