"""Core tests. No MCP import anywhere: that is the point of invariant 7.

If these ever need `import mcp` to pass, retrieval logic has leaked into the
wrapper and PM-9, PM-15 and PM-16 all get harder.
"""

import pytest

from practice_memory import config, core

# Fixture mode, which is what `config.load({})` yields by default.
FIXTURES = config.load({})

# The compact record shape from docs/worked-example.md. PM-10 must return this
# same shape from real ServiceNow records, so it is pinned here from PM-2.
EXPECTED_FIELDS = {
    "number",
    "title",
    "symptom",
    "constraint",
    "resolution_summary",
    "type",
    "module",
    "origin_phase",
    "detected_phase",
    "release_family",
    "impact_band",
    "ask_me_about",
    "recurrence_count",
    "url",
}


def test_returns_a_record():
    assert len(core.search_field_notes("timezone")) == 1


def test_record_has_the_compact_shape():
    note = core.search_field_notes("")[0]
    assert set(note) == EXPECTED_FIELDS


def test_constraint_is_populated():
    # The constraint is what tells the next reader why the obvious fix was
    # unavailable. A note without one is the thing the curator reject list exists
    # to catch, so it is worth asserting from the very first record.
    assert core.search_field_notes("")[0]["constraint"].strip()


def test_names_a_person_to_ask():
    assert core.search_field_notes("")[0]["ask_me_about"]


def test_limit_is_respected():
    assert core.search_field_notes("", limit=0) == []


def test_a_query_word_does_not_match_inside_another_word():
    """Regression for D-68, found in the PM-24 shakedown.

    `pro` matched inside "approving" and `word` inside "wording", giving a
    Contract Management Pro question three matches against a note about clause
    libraries. Enough to clear any floor and name a person.
    """
    hay = "clause wording after templates exist means re-approving every template"
    assert not core._matches("pro", hay)
    # `word` DOES still match "wording", and that is the honest limit of prefix
    # matching: it is the same rule that makes `scope` find "scopes". The
    # threshold in `_corroborated` carries that case, not this function.
    assert core._matches("word", hay)


def test_a_query_word_still_matches_its_own_inflections():
    """The behaviour retrieval depends on, and the reason for anchoring only at
    the start of a word."""
    assert core._matches("scope", "the scope a flow runs in")
    assert core._matches("scope", "scopes and scoped applications")
    assert core._matches("integration", "raised by the integrations")


def test_a_facet_carrying_query_syntax_is_refused():
    """Regression for D-70, verified against the live instance before fixing.

    `client="Acme^ORnumber=FN0001001"` returned FN0001001 despite no note having
    that client. The curator gate held, because `state=published` is emitted first
    and `^OR` binds only to the preceding condition, so this is a correctness
    defect rather than a security one.
    """
    with pytest.raises(core.FacetRejected) as caught:
        core.search_field_notes("scope", client="Acme^ORnumber=FN0001001", cfg=FIXTURES)
    assert "list_taxonomy" in str(caught.value)


def test_an_ordinary_facet_value_still_passes():
    assert core._safe_facet("module", "Employee Center Pro") == "Employee Center Pro"


def test_get_field_note_refuses_a_number_that_is_not_one():
    assert core.get_field_note("ZZZ^ORnumberISNOTEMPTY", cfg=FIXTURES) is None
    assert core.get_field_note("", cfg=FIXTURES) is None


def test_a_question_that_reduces_to_nothing_declines_rather_than_browsing():
    """Regression for D-70. "What have we learned?" yielded zero query words, so
    no floor applied and the top of the corpus came back as an answer."""
    assert core.search_field_notes("What have we learned?", cfg=FIXTURES) == []
    assert core.search_field_notes("Tell me about the issues", cfg=FIXTURES) == []
    # An EMPTY query is a deliberate browse and must still work.
    assert core.search_field_notes("", cfg=FIXTURES)


def _rows(n, word="scope"):
    return [
        {"number": f"FN{i:07d}", "title": f"{word} note {i}", "sys_id": f"s{i}"}
        for i in range(n)
    ]


def test_a_truncated_candidate_set_is_never_silent(monkeypatch, caplog):
    """Regression for D-72.

    The old cap fetched 40 rows ordered by recurrence_count, so at corpus scale
    the best-matching note was invisible whenever it was new, and `matchable` was
    computed over the truncated page. Both look like ordinary poor results.
    """
    from practice_memory import servicenow

    live = config.load(
        {
            "PM_MODE": "live",
            "SN_INSTANCE": "x",
            "SN_MCP_USER": "u",
            "SN_MCP_PASSWORD": "p",
        }
    )
    monkeypatch.setattr(
        servicenow, "get_records", lambda *a, **k: _rows(core._CANDIDATE_CEILING)
    )
    monkeypatch.setattr(core, "_log_question", lambda *a, **k: None)
    with caplog.at_level("WARNING"):
        core.search_field_notes("scope", cfg=live)
    assert "ceiling" in caplog.text


def test_a_normal_result_set_warns_about_nothing(monkeypatch, caplog):
    from practice_memory import servicenow

    live = config.load(
        {
            "PM_MODE": "live",
            "SN_INSTANCE": "x",
            "SN_MCP_USER": "u",
            "SN_MCP_PASSWORD": "p",
        }
    )
    monkeypatch.setattr(servicenow, "get_records", lambda *a, **k: _rows(5))
    monkeypatch.setattr(core, "_log_question", lambda *a, **k: None)
    with caplog.at_level("WARNING"):
        core.search_field_notes("scope", cfg=live)
    assert "ceiling" not in caplog.text


def test_the_model_supplied_limit_is_clamped(monkeypatch):
    """limit=0 used to return nothing and file the question as a gap, and a huge
    limit went straight to the Table API."""
    from practice_memory import servicenow

    live = config.load(
        {
            "PM_MODE": "live",
            "SN_INSTANCE": "x",
            "SN_MCP_USER": "u",
            "SN_MCP_PASSWORD": "p",
        }
    )
    monkeypatch.setattr(servicenow, "get_records", lambda *a, **k: _rows(80))
    monkeypatch.setattr(core, "_log_question", lambda *a, **k: None)
    assert core.search_field_notes("scope", limit=0, cfg=live) == []
    assert (
        len(core.search_field_notes("scope", limit=9999, cfg=live)) == core._MAX_RESULTS
    )


def test_a_zero_limit_is_not_filed_as_an_unanswered_question(monkeypatch):
    """It is a caller mistake, not a gap in the corpus. Logging it would put an
    entry in the content backlog that nobody actually asked for (D-72)."""
    from practice_memory import servicenow

    live = config.load(
        {
            "PM_MODE": "live",
            "SN_INSTANCE": "x",
            "SN_MCP_USER": "u",
            "SN_MCP_PASSWORD": "p",
        }
    )
    logged = []
    monkeypatch.setattr(servicenow, "get_records", lambda *a, **k: _rows(5))
    monkeypatch.setattr(core, "_log_question", lambda *a, **k: logged.append(a))
    assert core.search_field_notes("scope", limit=0, cfg=live) == []
    assert logged == []


def test_idf_weights_a_rare_word_above_a_common_one():
    """The whole point. `le` in one note must outweigh `hr` in six."""
    freq = {"__corpus_size__": 33, "hr": 6, "le": 1, "integration": 3}
    assert core._idf("le", freq) > core._idf("hr", freq)
    # An absent word outweighs every present one: a word in no note is the most
    # discriminating term a question can contain (D-73).
    assert core._idf("lip", freq) > core._idf("le", freq)


def test_idf_degrades_to_unweighted_when_frequency_is_unavailable():
    """A weighting layer must not be able to take retrieval down with it."""
    assert core._idf("anything", {}) == 1.0


def test_idf_is_never_zero_on_a_single_document_corpus():
    """Without the floor of 1, a word in the only document scores 0, the total
    weight is 0, and the relevance floor rejects everything. Fixtures are one
    note, so this is not hypothetical."""
    assert core._idf("timezone", {"__corpus_size__": 1, "timezone": 1}) > 0


def test_a_facet_is_not_narrowed_by_the_question_wording():
    """Regression for D-74.

    D-48 says a facet has already asserted the topic, so the floor drops. That was
    implemented in _rank while the encoded query still filtered by wording at the
    instance, and a floor cannot drop for a note that was never fetched. Measured:
    type=Roadmap Signal returned 3 notes on the facet alone and 0 with the LIKE
    clause appended.
    """
    with_facet = core._encoded_query(
        {"type": "roadmap_signal"}, "platform gaps out of box"
    )
    assert "LIKE" not in with_facet
    assert "type=roadmap_signal" in with_facet
    # With no facet the wording is still what narrows.
    assert "LIKE" in core._encoded_query({}, "platform gaps")


def test_a_plural_question_reaches_a_singular_corpus():
    """Regression for D-74. "timezones" scored coverage 0.00 against a corpus
    holding "timezone", because _matches only anchors at the start of a word."""
    assert core._query_words("timezones and dates") == ["timezone", "date"]


def test_singular_folding_leaves_alone_what_it_should():
    """Over-stemming trades a visible bug for a subtler one."""
    for word in ("access", "class", "gas", "was"):
        assert core._singular(word) == word
    # `es` only after a sibilant: dates -> dat would be worse than doing nothing.
    assert core._singular("dates") == "date"
    assert core._singular("boxes") == "box"
    assert core._singular("matches") == "match"
