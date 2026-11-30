"""Live instance reads. Skipped unless real credentials are present.

The whole point of this file is the D-29 lesson: a 200 from the Table API is not
data. ServiceNow returns 200 with an empty result set when row-level ACLs filter
everything, which is indistinguishable from reading an empty table. So these
assert on ROWS, never on the call not raising.
"""

import pathlib

import pytest

from practice_memory import config, core, servicenow

# Every row these tests leave behind carries this prefix. There is no cleanup
# path (delete is curator-only, D-41), so the next best thing is residue a
# curator can spot and filter in one glance. See D-62.
TEST_PREFIX = "PMEM-TEST"


def _dotenv() -> dict[str, str]:
    path = pathlib.Path(__file__).resolve().parents[1] / ".env"
    if not path.exists():
        return {}
    out = {}
    for line in path.read_text().splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            key, value = line.split("=", 1)
            out[key.strip()] = value.strip().strip('"').strip("'")
    return out


@pytest.fixture(scope="module")
def live_cfg():
    env = _dotenv()
    needed = ("SN_INSTANCE", "SN_MCP_USER", "SN_MCP_PASSWORD")
    if not all(env.get(k) for k in needed):
        pytest.skip("no service account credentials in .env; live tests skipped")
    cfg = config.load({**env, "PM_MODE": "live"})
    # One probe. A module fixture that skips skips every test, so a sleeping
    # instance costs one timeout rather than six (PM-34).
    try:
        servicenow.get_records(
            cfg.instance, cfg.user, cfg.password, table=core.TABLE, limit=1
        )
    except servicenow.ServiceNowUnavailable as exc:
        pytest.skip(str(exc))
    return cfg


def _published(cfg):
    # log=False everywhere in this file except the test that verifies logging.
    # Without it a full test run writes a dozen synthetic questions into the very
    # table PM-15 measures, and the content backlog stops reflecting real demand.
    return core.search_field_notes("", cfg=cfg, log=False)


def test_draft_notes_are_never_served(live_cfg):
    """The curator gate, tested from the outside.

    Only Published notes reach the MCP server. A draft is somebody thinking out
    loud, and serving one would put unreviewed content in front of a colleague as
    though the practice stood behind it.
    """
    from practice_memory import servicenow

    all_rows = servicenow.get_records(
        live_cfg.instance,
        live_cfg.user,
        live_cfg.password,
        table=core.TABLE,
        fields=["number", "state"],
        limit=50,
    )
    drafts = [r for r in all_rows if r.get("state") != "published"]
    served = {n["number"] for n in _published(live_cfg)}
    leaked = [r["number"] for r in drafts if r.get("number") in served]
    assert not leaked, f"unpublished notes were served: {leaked}"


def test_returns_published_records(live_cfg):
    notes = _published(live_cfg)
    if not notes:
        pytest.skip(
            "no Published notes on the instance yet. Zero rows here is correct "
            "while every note is a Draft; set one to Published to exercise this."
        )
    assert notes


def test_live_records_have_the_same_shape_as_fixtures(live_cfg):
    from tests.test_core import EXPECTED_FIELDS

    rows = _published(live_cfg)
    if not rows:
        pytest.skip("no Published notes yet")
    live = rows[0]
    fixture = core.search_field_notes("", cfg=config.load({}))[0]
    assert set(live) == set(fixture) == EXPECTED_FIELDS


def test_live_record_is_numbered(live_cfg):
    # Numbering took three attempts and every build reported success. Asserting
    # it here means a regression surfaces in the suite, not in PM-13.
    rows = _published(live_cfg)
    if not rows:
        pytest.skip("no Published notes yet")
    assert rows[0]["number"].startswith("FN")


def test_limit_is_honoured_against_the_instance(live_cfg):
    assert len(core.search_field_notes("", limit=1, cfg=live_cfg, log=False)) <= 1


def test_a_nonexistent_facet_value_returns_nothing_not_everything(live_cfg):
    """Abstention starts here (invariant 4).

    An unmatched filter must narrow to zero, never fall back to unfiltered
    results. Returning the whole corpus when a facet does not match is how a
    system confidently answers the wrong question.
    """
    notes = core.search_field_notes("", module="NoSuchModule", cfg=live_cfg, log=False)
    assert notes == []


def test_fixtures_need_no_network():
    # Deliberately no credentials: the eval harness (PM-15) must run offline.
    notes = core.search_field_notes("", cfg=config.load({}))
    assert notes and notes[0]["number"] == "FN0001003"


@pytest.mark.writes_live
def test_written_field_values_actually_persist(live_cfg):
    """A 201 is not a write.

    ServiceNow checks write access per column. A column with no field-level ACL is
    dropped SILENTLY: the insert still returns 201 with a sys_id, so the caller
    sees success and stores an empty record. That is how the question log ran for
    a while recording nothing but zeroes.

    This asserts on values read back, never on the status code.
    """
    from practice_memory import servicenow

    marker = f"{TEST_PREFIX} persistence check: field-level ACLs are in place"
    created = servicenow.create_record(
        live_cfg.instance,
        live_cfg.user,
        live_cfg.password,
        core.QUESTION_LOG,
        {
            "question_text": marker,
            "facets_used": '{"module":"HRSD"}',
            "results_returned": 42,
            "answered": "true",
        },
    )
    assert created and created.get("sys_id")

    back = servicenow.get_records(
        live_cfg.instance,
        live_cfg.user,
        live_cfg.password,
        core.QUESTION_LOG,
        query=f"sys_id={created['sys_id']}",
        limit=1,
    )[0]
    assert back.get("question_text") == marker, "question_text was silently dropped"
    assert back.get("results_returned") == "42", "results_returned was silently dropped"
    assert back.get("facets_used"), "facets_used was silently dropped"


@pytest.mark.writes_live
def test_a_real_search_logs_a_row_with_its_content(live_cfg):
    from practice_memory import servicenow

    def count():
        return len(
            servicenow.get_records(
                live_cfg.instance,
                live_cfg.user,
                live_cfg.password,
                core.QUESTION_LOG,
                fields=["sys_id"],
                limit=500,
            )
        )

    before = count()
    question = f"{TEST_PREFIX} journey artifacts"
    core.search_field_notes(question, module="HRSD", cfg=live_cfg)
    assert count() == before + 1, "the search did not log exactly one row"

    latest = servicenow.get_records(
        live_cfg.instance,
        live_cfg.user,
        live_cfg.password,
        core.QUESTION_LOG,
        query="ORDERBYDESCsys_created_on",
        limit=1,
    )[0]
    assert latest.get("question_text") == question
    assert "HRSD" in (latest.get("facets_used") or "")
