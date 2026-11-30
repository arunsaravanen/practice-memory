"""PM-31. The corpus export: what it fetches, what it redacts, what it refuses.

No test here touches the instance. `servicenow.get_records` is replaced with a
fake that returns rows shaped like `sysparm_display_value=all`, which is what the
export asks for: every field as {"value": ..., "display_value": ...}.
"""

import importlib.util
import json
import pathlib
import sys
import urllib.request

import pytest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from practice_memory import servicenow

spec = importlib.util.spec_from_file_location(
    "export_corpus", ROOT / "tools/export_corpus.py"
)
export = importlib.util.module_from_spec(spec)
spec.loader.exec_module(export)

NOTE, RETRO, LOG, MODULE = export.TABLES


def _f(value, display=None):
    """One field as display_value=all returns it."""
    return {"value": value, "display_value": value if display is None else display}


def _note(number, sys_id, classification="internal_practice", client="", **extra):
    row = {
        "sys_id": _f(sys_id),
        "number": _f(number),
        "title": _f(f"title of {number}"),
        "narrative": _f(f"narrative of {number}"),
        "constraint": _f("a constraint"),
        "client": _f(client),
        "classification": _f(classification),
        "module": _f("a1b2c3", "HRSD"),
        "state": _f("published"),
    }
    row.update(extra)
    return row


@pytest.fixture
def fake_instance(monkeypatch):
    """Serve canned rows per table, and record what was asked for."""
    tables = {NOTE: [], RETRO: [], LOG: [], MODULE: []}
    calls = []

    def fake_get_records(instance, user, password, table, **kwargs):
        calls.append((table, kwargs))
        return list(tables[table])

    monkeypatch.setattr(servicenow, "get_records", fake_get_records)
    return tables, calls


# --- the client change the export depends on ---------------------------------


def test_get_records_defaults_to_display_values(monkeypatch):
    """Existing callers must not change behaviour. Search reads labels."""
    seen = []

    class _Resp:
        def __enter__(self):
            return self

        def __exit__(self, *a):
            return False

        def read(self):
            return b'{"result": []}'

    def fake_urlopen(req, timeout):
        seen.append(req.full_url)
        return _Resp()

    monkeypatch.setattr(urllib.request, "urlopen", fake_urlopen)
    servicenow.get_records("i", "u", "p", table="t")
    assert "sysparm_display_value=true" in seen[0]


def test_get_records_can_ask_for_raw_and_display(monkeypatch):
    """The export needs sys_ids for references, not names. `all` gives both."""
    seen = []

    class _Resp:
        def __enter__(self):
            return self

        def __exit__(self, *a):
            return False

        def read(self):
            return b'{"result": []}'

    monkeypatch.setattr(
        urllib.request,
        "urlopen",
        lambda req, timeout: seen.append(req.full_url) or _Resp(),
    )
    servicenow.get_records("i", "u", "p", table="t", display_value="all")
    assert "sysparm_display_value=all" in seen[0]


# --- what gets fetched --------------------------------------------------------


def test_every_table_is_fetched_with_all_columns_and_both_values(fake_instance):
    _, calls = fake_instance
    export.fetch_corpus("i", "u", "p")
    fetched = {table for table, _ in calls}
    assert fetched == set(export.TABLES)
    for _, kwargs in calls:
        assert kwargs.get("display_value") == "all"
        # No field list: a backup that names its columns silently drops the
        # next column anyone adds.
        assert not kwargs.get("fields")


def test_drafts_are_exported_not_only_published_notes(fake_instance):
    """A backup that drops drafts loses unpublished work."""
    tables, calls = fake_instance
    tables[NOTE] = [_note("FN1", "s1", state=_f("draft"))]
    corpus = export.fetch_corpus("i", "u", "p")
    assert [r["number"]["value"] for r in corpus[NOTE]] == ["FN1"]
    note_call = next(kw for t, kw in calls if t == NOTE)
    assert "state" not in (note_call.get("query") or "")


def test_a_table_at_the_ceiling_refuses_rather_than_truncating(fake_instance):
    """D-72: truncation is never silent. For a backup it is fatal."""
    tables, _ = fake_instance
    tables[NOTE] = [_note(f"FN{i}", f"s{i}") for i in range(export.CEILING)]
    with pytest.raises(export.ExportError, match="ceiling"):
        export.fetch_corpus("i", "u", "p")


def test_test_residue_is_left_out_of_the_backup(fake_instance):
    tables, _ = fake_instance
    tables[NOTE] = [_note("FN1", "s1"), _note("FN2", "s2", title=_f("PMEM-TEST probe"))]
    corpus = export.fetch_corpus("i", "u", "p")
    assert [r["number"]["value"] for r in corpus[NOTE]] == ["FN1"]


# --- redaction ----------------------------------------------------------------


def test_a_client_value_is_redacted_and_counted():
    """No real note carries a client today, so this fixture is the only thing
    exercising the rule. That is the point of writing it (D-79)."""
    row, redacted = export.redact(NOTE, _note("FN1", "s1", client="Acme Corp"))
    assert row["client"] == {"value": export.MARK, "display_value": export.MARK}
    assert redacted == ["client"]


def test_an_empty_field_stays_empty_rather_than_implying_data():
    """'[REDACTED]' on an empty field would claim a client that never existed."""
    row, redacted = export.redact(NOTE, _note("FN1", "s1", client=""))
    assert row["client"]["value"] == ""
    assert redacted == []


def test_a_restricted_note_loses_its_free_text_and_keeps_its_shape():
    """Restricted is the author saying the content is sensitive. The note's
    existence, number, module and phases survive; its words do not."""
    row, redacted = export.redact(NOTE, _note("FN1", "s1", classification="restricted"))
    for field in ("title", "narrative", "constraint"):
        assert row[field]["value"] == export.MARK
    assert row["number"]["value"] == "FN1"
    assert row["module"]["value"] == "a1b2c3"
    assert set(redacted) >= {"title", "narrative", "constraint"}


def test_an_internal_note_keeps_its_free_text():
    row, redacted = export.redact(NOTE, _note("FN1", "s1"))
    assert row["narrative"]["value"] == "narrative of FN1"
    assert redacted == []


def test_retro_session_project_and_deck_link_are_redacted():
    """Project names and SharePoint links routinely contain the client's name."""
    row = {
        "sys_id": _f("r1"),
        "client": _f("Acme"),
        "project": _f("Acme HR Transformation"),
        "deck_link": _f("https://acme.sharepoint.com/deck"),
        "sprint": _f("S4"),
    }
    out, redacted = export.redact(RETRO, row)
    assert set(redacted) == {"client", "project", "deck_link"}
    assert out["sprint"]["value"] == "S4"


def test_a_client_facet_inside_the_question_log_is_redacted():
    """facets_used is a JSON string written by core._log_question."""
    facets = json.dumps({"client": "Acme", "module": "HRSD"}, sort_keys=True)
    out, redacted = export.redact(LOG, {"facets_used": _f(facets)})
    assert json.loads(out["facets_used"]["value"]) == {
        "client": export.MARK,
        "module": "HRSD",
    }
    assert redacted == ["facets_used.client"]


def test_unparseable_facets_are_redacted_whole_rather_than_trusted():
    out, redacted = export.redact(LOG, {"facets_used": _f("client=Acme")})
    assert out["facets_used"]["value"] == export.MARK
    assert redacted == ["facets_used"]


def test_a_retro_session_reference_does_not_leak_the_project_name():
    """Found while building this. retro_session's display field is `project`, so
    a field note's reference to it carries the project name as its display
    value. Redacting `project` in the retro session table alone would leak it
    through every field note that links to one. The sys_id survives, because
    that is all a restore needs."""
    row = _note("FN1", "s1", retro_session=_f("r1", "Acme HR Transformation"))
    out, redacted = export.redact(NOTE, row)
    assert out["retro_session"] == {"value": "r1", "display_value": export.MARK}
    assert "retro_session.display_value" in redacted
    assert "Acme" not in json.dumps(out)


def test_a_note_reference_in_the_log_does_not_leak_a_title():
    """field_note's display field is `title`, which a restricted note redacts."""
    row = {"converted_to_note": _f("s9", "Acme SSO broke in UAT")}
    out, redacted = export.redact(LOG, row)
    assert out["converted_to_note"] == {"value": "s9", "display_value": export.MARK}
    assert redacted == ["converted_to_note.display_value"]


def test_an_empty_reference_is_left_alone():
    row = _note("FN1", "s1", retro_session=_f("", ""))
    out, redacted = export.redact(NOTE, row)
    assert out["retro_session"] == {"value": "", "display_value": ""}
    assert redacted == []


def test_redaction_does_not_mutate_the_input():
    original = _note("FN1", "s1", client="Acme")
    export.redact(NOTE, original)
    assert original["client"]["value"] == "Acme"


# --- the written file ---------------------------------------------------------


def test_document_states_what_was_redacted_and_is_deterministic(fake_instance):
    tables, _ = fake_instance
    tables[NOTE] = [
        _note("FN2", "s2", client="Acme"),
        _note("FN1", "s1", retro_session=_f("r1", "Acme Phase 2")),
    ]
    corpus = export.fetch_corpus("i", "u", "p")
    doc = export.build_document(corpus, instance="i", exported_at="T")

    assert doc["redaction"]["counts"] == {
        f"{NOTE}.client": 1,
        f"{NOTE}.retro_session.display_value": 1,
    }
    assert "not_redacted" in doc["redaction"]
    # Sorted by number, so re-exporting unchanged data produces no diff.
    assert [r["number"]["value"] for r in doc["tables"][NOTE]] == ["FN1", "FN2"]
    assert doc["counts"][NOTE] == 2
    # No redacted value survives anywhere in the serialised document.
    assert "Acme" not in json.dumps(doc)


def test_write_is_pretty_printed_with_sorted_keys(tmp_path, fake_instance):
    out = tmp_path / "corpus.json"
    export.write_document({"b": 1, "a": {"y": 2, "x": 1}}, out)
    text = out.read_text()
    assert text.index('"a"') < text.index('"b"')
    assert text.endswith("\n")
    assert "\n  " in text


def test_a_duplicate_link_does_not_leak_a_restricted_title():
    row = _note("FN1", "s1", duplicate_of=_f("s9", "Acme SSO broke"))
    out, redacted = export.redact(NOTE, row)
    assert out["duplicate_of"] == {"value": "s9", "display_value": export.MARK}
    assert "duplicate_of.display_value" in redacted
