"""PM-31. Restore logic against a fake instance that stores what it is given."""

import importlib.util
import pathlib
import sys

import pytest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from practice_memory import config, servicenow

spec = importlib.util.spec_from_file_location(
    "restore_corpus", ROOT / "tools/restore_corpus.py"
)
restore = importlib.util.module_from_spec(spec)
spec.loader.exec_module(restore)
export = restore.export

CFG = config.Config(mode="live", instance="i", user="u", password="p")


def _f(value, display=None):
    return {"value": value, "display_value": value if display is None else display}


def _note(number, sys_id, source="seed", **extra):
    row = {
        "sys_id": _f(sys_id),
        "sys_created_on": _f("2026-01-01"),
        "number": _f(number),
        "title": _f(f"title {number}"),
        "client": _f(""),
        "source": _f(source),
        "module": _f("m1", "HRSD"),
        "state": _f("published"),
    }
    row.update(extra)
    return row


def _doc(*notes):
    return {"tables": {export.NOTE: list(notes)}}


@pytest.fixture
def instance(monkeypatch):
    """table -> sys_id -> stored fields"""
    store = {t: {} for t in export.TABLES}

    def create(inst, user, pw, table, data):
        store[table][data["sys_id"]] = dict(data)
        return data

    def read(
        inst, user, pw, table, query="", fields=None, limit=8, display_value="true"
    ):
        rows = list(store[table].values())
        if query.startswith("sys_id="):
            wanted = query.removeprefix("sys_id=")
            rows = [r for r in rows if r["sys_id"] == wanted]
        if display_value == "all":
            return [{k: _f(v) for k, v in r.items()} for r in rows]
        return [dict(r) for r in rows]

    monkeypatch.setattr(servicenow, "create_record", create)
    monkeypatch.setattr(servicenow, "get_records", read)
    return store


def test_nothing_is_written_without_apply(instance):
    report = restore.restore(CFG, _doc(_note("FN1", "s1")))
    assert report[export.NOTE]["planned"] == 1
    assert instance[export.NOTE] == {}


def test_a_missing_note_returns_with_its_original_sys_id_and_number(instance):
    report = restore.restore(CFG, _doc(_note("FN1", "s1")), apply=True)
    assert report[export.NOTE]["created"] == 1
    stored = instance[export.NOTE]["s1"]
    assert stored["number"] == "FN1"
    assert stored["module"] == "m1", "a reference restores as its sys_id, not its name"
    assert "sys_created_on" not in stored


def test_an_existing_note_is_never_overwritten(instance):
    instance[export.NOTE]["s1"] = {"sys_id": "s1", "title": "edited since the backup"}
    report = restore.restore(CFG, _doc(_note("FN1", "s1")), apply=True)
    assert report[export.NOTE]["existing"] == 1
    assert instance[export.NOTE]["s1"]["title"] == "edited since the backup"


def test_a_redacted_value_restores_as_empty_not_as_the_marker(instance):
    row = _note("FN1", "s1", client=_f(export.MARK))
    restore.restore(CFG, _doc(row), apply=True)
    assert "client" not in instance[export.NOTE]["s1"]


def test_a_write_that_comes_back_different_is_reported_as_failed(instance, monkeypatch):
    """D-39: the platform can answer 201 and blank a column."""

    def blanking_create(inst, user, pw, table, data):
        instance[table][data["sys_id"]] = {"sys_id": data["sys_id"], "title": ""}

    monkeypatch.setattr(servicenow, "create_record", blanking_create)
    report = restore.restore(CFG, _doc(_note("FN1", "s1")), apply=True)
    assert report[export.NOTE]["created"] == 0
    assert "differs after write" in report[export.NOTE]["failed"][0]


def test_source_filter_restores_only_those_notes(instance):
    doc = _doc(_note("FN1", "s1"), _note("FN2", "s2", source="ad_hoc"))
    restore.restore(CFG, doc, source="seed", apply=True)
    assert set(instance[export.NOTE]) == {"s1"}


def test_a_backup_from_another_scope_maps_to_this_one():
    assert restore.local_table("x_acme_pmem_field_note") == export.NOTE
    with pytest.raises(restore.RestoreError):
        restore.local_table("x_acme_pmem_unknown")


def test_probe_writes_a_labelled_draft_under_a_new_identity(instance):
    new_id = restore.probe(CFG, _doc(_note("FN1", "s1")), "FN1")
    stored = instance[export.NOTE][new_id]
    assert new_id != "s1"
    assert stored["state"] == "draft"
    assert stored["title"].startswith(export.TEST_PREFIX)
    assert "number" not in stored
