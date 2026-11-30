"""Instance row to compact record. Pure mapping, no network."""

from practice_memory import core
from tests.test_core import EXPECTED_FIELDS

# A row shaped like the Table API actually returns for this table. Choices come
# back as STORED VALUES ('design'), not labels: the dictionary's `choice`
# attribute is empty, so the platform does not resolve them. References do resolve
# ('HRSD'). Everything is a string, including integers.
ROW = {
    "number": "FN0001001",
    "title": "HR Journey artifacts cannot be moved between HR scopes",
    "symptom": "",
    "constraint": "No supported way to migrate Journey artifacts across HR scopes",
    "resolution": "Rebuilt manually in Enterprise scope",
    "type": "problem_solution",
    "module": "HRSD",
    "origin_phase": "design",
    "detected_phase": "build",
    "release_family": "",
    "impact_band": "",
    "ask_me_about": "a.saravanen",
    "recurrence_count": "",
    "sys_id": "abc123",
}


def test_produces_exactly_the_contract_shape():
    assert set(core._to_compact(ROW, "x.service-now.com")) == EXPECTED_FIELDS


def test_renames_resolution_to_resolution_summary():
    # The column is `resolution`; the answer contract calls it
    # `resolution_summary`. Getting this wrong is silent: the key just goes empty.
    out = core._to_compact(ROW, "x.service-now.com")
    assert out["resolution_summary"] == "Rebuilt manually in Enterprise scope"


def test_list_fields_are_lists_even_when_single_valued():
    # module is one reference on the table today but a list in the contract, so a
    # multi-module note later changes the data and not this shape.
    out = core._to_compact(ROW, "x.service-now.com")
    assert out["module"] == ["HRSD"]
    assert out["ask_me_about"] == ["a.saravanen"]


def test_empty_list_fields_become_empty_lists_not_none():
    assert core._to_compact(ROW, "x.service-now.com")["release_family"] == []


def test_empty_recurrence_count_becomes_zero():
    # ServiceNow returns "" for an unset integer. int("") raises, so this is a
    # real crash waiting on the first note nobody has marked as recurring.
    assert core._to_compact(ROW, "x.service-now.com")["recurrence_count"] == 0


def test_url_points_at_the_configured_instance():
    out = core._to_compact(ROW, "practice-dev.service-now.com")
    assert out["url"].startswith("https://practice-dev.service-now.com/")
    assert "abc123" in out["url"]


def test_labels_translate_stored_values_to_what_a_reader_sees():
    # 'design' is a database value. 'Discovery / Design' is what the answer
    # contract promises a reader. The gap between them is this mapping.
    labels = {
        "origin_phase": {"design": "Discovery / Design"},
        "type": {"problem_solution": "Problem-Solution"},
    }
    out = core._to_compact(ROW, "x.service-now.com", labels)
    assert out["origin_phase"] == "Discovery / Design"
    assert out["type"] == "Problem-Solution"


def test_missing_labels_fall_back_to_the_stored_value():
    # Degraded, not broken. A denied sys_choice read must not empty the field.
    out = core._to_compact(ROW, "x.service-now.com", {})
    assert out["origin_phase"] == "design"
