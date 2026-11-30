"""list_taxonomy and facet filtering. Fixture mode, no network."""

from practice_memory import config, core, taxonomy

FIXTURES = config.load({})


def test_taxonomy_matches_the_fluent_source():
    # Generated from the same files that built the instance, so drift here means
    # tools/generate_taxonomy.py was not re-run.
    assert len(taxonomy.MODULES) == 10  # Employee Workflows scope only (D-43)
    assert taxonomy.CHOICES["type"]["roadmap_signal"] == "Roadmap Signal"


def test_list_taxonomy_returns_labels_not_database_values():
    # The model filters with what it is given. Handing it 'design' would leak the
    # database into the conversation and read badly in an answer.
    phases = core.list_taxonomy()["lifecycle_phase"]
    assert "Discovery / Design" in phases
    assert "design" not in phases


def test_list_taxonomy_covers_every_documented_facet():
    assert set(core.list_taxonomy()) == {
        "module",
        "lifecycle_phase",
        "failure_category",
        "integration_type",
        "release_family",
        "type",
        "impact_band",
    }


def test_list_taxonomy_needs_no_instance():
    # Must answer identically offline: PM-15 scores evals with no network, and a
    # facet list that needs a live call cannot be part of that.
    assert core.list_taxonomy()["module"]


def test_a_matching_facet_returns_the_note():
    assert core.search_field_notes("timezone", module="Platform Core", cfg=FIXTURES)


def test_a_nonmatching_facet_returns_nothing():
    # Narrowing to zero is correct. Falling back to unfiltered results is how a
    # system confidently answers a question it has nothing on (invariant 4).
    assert (
        core.search_field_notes("", module="Legal Service Delivery", cfg=FIXTURES) == []
    )


def test_lifecycle_phase_matches_origin_or_detected():
    # D-07: the gap between where a mistake was made and where it was paid for is
    # the lesson. Someone asking about Hypercare should find a Design mistake.
    assert core.search_field_notes("", lifecycle_phase="Build / Config", cfg=FIXTURES)
    assert core.search_field_notes("", lifecycle_phase="Test / UAT", cfg=FIXTURES)


def test_facets_accept_a_label_or_a_stored_value():
    # The model is handed labels by list_taxonomy; a human or a script may pass the
    # stored value. Both must work, or filtering silently returns nothing.
    assert core._stored_value("origin_phase", "Discovery / Design") == "design"
    assert core._stored_value("origin_phase", "design") == "design"
    assert core._stored_value("origin_phase", "discovery / design") == "design"


def test_unknown_facet_value_passes_through_rather_than_crashing():
    assert core._stored_value("origin_phase", "Nonsense") == "Nonsense"


def test_encoded_query_always_restricts_to_published():
    q = core._encoded_query({"module": "Platform Core"})
    assert q.startswith("state=published")
    assert "module.name=Platform Core" in q


def test_encoded_query_spans_both_phase_columns():
    q = core._encoded_query({"lifecycle_phase": "Hypercare"})
    assert "origin_phase=hypercare^ORdetected_phase=hypercare" in q


def test_results_are_ordered_by_recurrence():
    # "This has bitten us four times" is the sentence no single retro can produce.
    assert "ORDERBYDESCrecurrence_count" in core._encoded_query({})


def test_question_words_narrow_the_results():
    # The point of text search: a subject that is not in the corpus must return
    # nothing, even when the facets match perfectly.
    assert core.search_field_notes("timezone", module="Platform Core", cfg=FIXTURES)
    assert (
        core.search_field_notes(
            "payroll tax", module="Legal Service Delivery", cfg=FIXTURES
        )
        == []
    )


def test_an_empty_query_browses_rather_than_filtering():
    # Empty means "no subject filter". Treating it as a literal match would make
    # browsing impossible.
    assert core.search_field_notes("", cfg=FIXTURES)


def test_text_matching_covers_symptom_and_constraint_not_just_title():
    # Someone describes what they saw, which is the symptom, not the title we
    # happened to write.
    assert core.search_field_notes("record producer submission", cfg=FIXTURES)
    assert core.search_field_notes("browser timezone", cfg=FIXTURES)


def test_text_clause_searches_all_four_meaning_fields():
    clause = core._text_clause("journey artifacts")
    for field in ("title", "symptom", "constraint", "resolution"):
        assert f"{field}LIKEjourney" in clause
    # narrative is raw human input; matching it surfaces turn of phrase, not substance
    assert "narrative" not in clause


def test_any_word_may_match_and_ranking_sorts_out_precision():
    """D-47. ANDing every word scored 0% on synthesis and facet questions.

    A real question carries words the note does not use ("behaves", "differently"),
    so requiring all of them returns nothing. The clause ORs instead, and _rank
    counts how many words each note actually matched.
    """
    clause = core._text_clause("journey migration")
    assert "^OR" in clause
    assert "^title" not in clause.replace("^ORtitle", ""), "words must not be ANDed"
    assert "journey" in clause and "migration" in clause


def test_ranking_prefers_the_note_that_matches_more_of_the_question():
    many = {
        "title": "journey scope migration failed",
        "symptom": "",
        "constraint": "",
        "resolution_summary": "",
        "recurrence_count": 0,
    }
    few = {
        "title": "journey",
        "symptom": "",
        "constraint": "",
        "resolution_summary": "",
        "recurrence_count": 0,
    }
    ranked = core._rank([few, many], "journey scope migration")
    assert ranked[0] is many


def test_recurrence_breaks_ties_between_equally_relevant_notes():
    # "This has bitten us four times" is the sentence no single retro can produce.
    once = {
        "title": "journey",
        "symptom": "",
        "constraint": "",
        "resolution_summary": "",
        "recurrence_count": 1,
    }
    often = {
        "title": "journey",
        "symptom": "",
        "constraint": "",
        "resolution_summary": "",
        "recurrence_count": 9,
    }
    assert core._rank([once, often], "journey")[0] is often


def test_common_words_are_dropped():
    # Matching "the" wastes an AND group and lets unrelated notes through.
    assert core._text_clause("what is the journey") == core._text_clause("journey")


def test_a_question_of_only_common_words_matches_everything():
    # Better to browse than to return nothing because someone typed a vague question.
    assert core._text_clause("what is it") == ""


def test_text_clause_strips_query_syntax_from_the_search_term():
    # A caret or comma in the user's question would otherwise be read as encoded
    # query syntax and silently change which records match. `^OR` between fields
    # is the legitimate separator, so the term is what gets sanitised.
    assert core._text_clause("alpha^beta") == core._text_clause("alpha beta")
    assert core._text_clause("alpha,beta") == core._text_clause("alpha beta")
    assert "LIKEalpha" in core._text_clause("alpha^beta")


def test_empty_query_adds_no_text_clause():
    assert core._text_clause("   ") == ""
    assert core._encoded_query({}, "") == "state=published^ORDERBYDESCrecurrence_count"


def test_a_facet_survives_a_question_the_corpus_does_not_cover(monkeypatch):
    """PM-33, Q21. A facet asserts the topic (D-48), so wording may order results
    but not remove them. D-74 applied that to the relevance floor and the query;
    the coverage check still emptied the list."""
    monkeypatch.setattr(
        core, "_doc_frequency", lambda cfg: {"common": 3, "__corpus_size__": 9}
    )
    notes = [{"number": "FN1", "title": "common", "recurrence_count": 0}]
    question = "absentone absenttwo absentthree common"

    assert core._rank(notes, question, faceted=False, cfg=object()) == []
    assert core._rank(notes, question, faceted=True, cfg=object()) == notes
