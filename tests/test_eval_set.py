"""The golden question set is data, so it can be checked like data.

A malformed eval set produces a baseline nobody can trust, and the failure is
silent: a question referencing a note that does not exist simply scores zero and
looks like a retrieval miss.
"""

import json
import pathlib

import pytest

EVAL = json.loads(
    (
        pathlib.Path(__file__).resolve().parents[1] / "evals/golden_questions.json"
    ).read_text()
)
QUESTIONS = EVAL["questions"]


CORE = [q for q in QUESTIONS if not q["id"].startswith("N")]
NEGATIVES = [q for q in QUESTIONS if q["class"] == "negative"]


def test_the_core_thirty_are_unchanged():
    # The recorded baseline is only meaningful if the questions behind it stay
    # the same. Negatives were added alongside, never in place of these.
    assert len(CORE) == 30


def test_there_are_enough_negatives_to_measure_with():
    # Five moved abstention correctness in 20 point steps, which cannot show
    # whether a change helped. Twenty gives 5 point resolution.
    assert len(NEGATIVES) >= 20


def test_negatives_cover_every_failure_kind():
    # Out of domain is the easy case. The adversarial ones share vocabulary with
    # real notes and are where a confident wrong answer actually comes from.
    kinds = {q.get("kind") for q in NEGATIVES if q.get("kind")}
    assert {"out_of_domain", "adversarial", "in_domain_gap", "wrong_kind"} <= kinds


def test_ids_are_unique():
    ids = [q["id"] for q in QUESTIONS]
    assert len(set(ids)) == len(ids)


def test_every_class_is_represented():
    assert {q["class"] for q in QUESTIONS} == set(EVAL["classes"])


def test_negatives_are_not_under_weighted():
    # The story calls the negatives non-negotiable and invariant 4 requires
    # abstention to be correct every time. 30 does not divide cleanly into the
    # target ratios, so this asserts the rounding went the safe way.
    negatives = sum(1 for q in QUESTIONS if q["class"] == "negative")
    assert negatives >= 30 * 0.15


@pytest.mark.parametrize("q", QUESTIONS, ids=[q["id"] for q in QUESTIONS])
def test_each_question_is_well_formed(q):
    assert q["question"].strip()
    assert q["tests"].strip(), "every question must say what it is testing"
    if q["class"] == "negative":
        assert q.get("must_abstain") is True
        assert q.get("expected_notes", []) == [], (
            "a negative cannot expect a source note"
        )
    else:
        assert q.get("expected_notes") or q.get("expected_experts"), (
            "a non-negative question needs an expected answer to score against"
        )


def test_facet_questions_declare_the_facet_they_test():
    for q in QUESTIONS:
        if q["class"] == "facet":
            assert q.get("expected_facets"), f"{q['id']} has no expected_facets"


def test_expected_notes_are_plausible_numbers():
    for q in QUESTIONS:
        for n in q.get("expected_notes", []):
            assert n.startswith("FN") and n[2:].isdigit(), f"{q['id']}: {n}"


def test_every_question_records_which_corpus_it_leans_on():
    # PM-15 reports the score twice, over everything and over the real notes
    # alone. Without this tag that split is impossible.
    for q in QUESTIONS:
        assert q["corpus"] in {"real", "seed", "mixed", "any"}
