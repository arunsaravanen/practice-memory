"""get_field_note and find_expert. Fixture mode, no network."""

from practice_memory import config, core

FIXTURES = config.load({})


def test_get_field_note_returns_the_full_record():
    note = core.get_field_note("FN0001003", cfg=FIXTURES)
    assert note and note["number"] == "FN0001003"


def test_get_field_note_is_case_insensitive():
    # A model retyping a number from its own earlier output should not miss.
    assert core.get_field_note("fn0001003", cfg=FIXTURES)


def test_unknown_number_returns_none_not_an_exception():
    # Invariant 4: "no note with that number" is an ordinary answer. A stack trace
    # is not an abstention.
    assert core.get_field_note("FN9999999", cfg=FIXTURES) is None


def test_blank_number_returns_none():
    assert core.get_field_note("", cfg=FIXTURES) is None
    assert core.get_field_note("   ", cfg=FIXTURES) is None


def test_find_expert_names_people_with_evidence():
    experts = core.find_expert("timezone", cfg=FIXTURES)
    assert experts
    top = experts[0]
    assert top["person"]
    # A ranked name with no evidence is an assertion. With note numbers the reader
    # can check before interrupting a colleague.
    assert top["notes"] == ["FN0001003"]
    assert top["mentions"] == 1


def test_find_expert_respects_facets():
    assert core.find_expert("", module="Platform Core", cfg=FIXTURES)
    assert core.find_expert("", module="Legal Service Delivery", cfg=FIXTURES) == []


def test_find_expert_returns_empty_when_nobody_covers_the_topic():
    # Better an empty list than a plausible name. Sending someone to the wrong
    # colleague costs two people's time and burns trust in the routing.
    assert core.find_expert("payroll tax", cfg=FIXTURES) == []


def test_find_expert_ranking_is_stable_on_ties():
    experts = core.find_expert("timezone", cfg=FIXTURES)
    names = [e["person"] for e in experts]
    assert names == sorted(names, key=lambda n: n) or len(names) == 1


def test_find_expert_declines_when_the_subject_is_absent(monkeypatch):
    """Regression for D-67, the PM-24 shakedown's worst finding.

    "LIP integration" named three people, none of whom had touched LIP. The
    subject word matches nothing, `_rank` discounts it as unmatchable (D-49), and
    every note mentioning "integration" clears the floor on the one word left.
    """
    corpus = [
        {
            "number": "FN1",
            "title": "Spoke retry",
            "symptom": "retrying a failed integration",
            "constraint": "",
            "resolution_summary": "",
            "ask_me_about": ["adriana.wolfe"],
            "recurrence_count": 0,
        },
        {
            "number": "FN2",
            "title": "Case skipped lifecycle",
            "symptom": "raised by the integration",
            "constraint": "",
            "resolution_summary": "",
            "ask_me_about": ["aileen.mottern"],
            "recurrence_count": 0,
        },
    ]
    monkeypatch.setattr(core, "search_field_notes", lambda *a, **k: corpus)
    assert core.find_expert("LIP integration", cfg=FIXTURES) == []


def test_find_expert_keeps_a_person_the_notes_actually_support(monkeypatch):
    """The legitimate case the strict fix must not break.

    "HR scope boundaries" is asked in the reader's vocabulary: nobody ever wrote
    "boundaries". It passes because the notes match `hr` and `scope`, which is the
    bar, not because the same name appears twice. Two weak notes are the same weak
    evidence twice (D-70).
    """
    corpus = [
        {
            "number": "FN1",
            "title": "HR Journey artifacts across scope",
            "symptom": "",
            "constraint": "hr le scope",
            "resolution_summary": "",
            "ask_me_about": ["arun.saravanen"],
            "recurrence_count": 0,
        },
        {
            "number": "FN2",
            "title": "Flow in HR Enterprise scope could not write",
            "symptom": "",
            "constraint": "hr scope",
            "resolution_summary": "",
            "ask_me_about": ["arun.saravanen"],
            "recurrence_count": 0,
        },
    ]
    monkeypatch.setattr(core, "search_field_notes", lambda *a, **k: corpus)
    people = core.find_expert("HR scope boundaries", cfg=FIXTURES)
    assert [p["person"] for p in people] == ["arun.saravanen"]
    assert people[0]["mentions"] == 2


def test_find_expert_still_browses_with_no_topic(monkeypatch):
    """An empty topic asserts nothing, so there is nothing to corroborate."""
    corpus = [
        {
            "number": "FN1",
            "title": "t",
            "symptom": "",
            "constraint": "",
            "resolution_summary": "",
            "ask_me_about": ["solo.person"],
            "recurrence_count": 0,
        },
    ]
    monkeypatch.setattr(core, "search_field_notes", lambda *a, **k: corpus)
    assert [p["person"] for p in core.find_expert("", cfg=FIXTURES)] == ["solo.person"]


def test_find_expert_ignores_a_name_repeated_within_one_note(monkeypatch):
    """Regression for D-70. `mentions` counted name occurrences, not notes, so a
    single note listing someone twice cleared a bar that says "two or more notes"."""
    corpus = [
        {
            "number": "FN9",
            "title": "spoke integration retry",
            "symptom": "integration",
            "constraint": "",
            "resolution_summary": "",
            "ask_me_about": ["solo.person", "solo.person"],
            "recurrence_count": 0,
        },
    ]
    monkeypatch.setattr(core, "search_field_notes", lambda *a, **k: corpus)
    assert core.find_expert("LIP integration", cfg=FIXTURES) == []
