"""The answer-layer judge, tested without spending money.

Only the deterministic parts: prompt assembly and the pass/fail rule. The model
call itself is not mocked, because a mocked judge tests nothing.
"""

import importlib.util
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

spec = importlib.util.spec_from_file_location("judge", ROOT / "tools/judge_answers.py")
judge = importlib.util.module_from_spec(spec)
spec.loader.exec_module(judge)


def test_it_judges_against_the_real_server_instructions():
    """An idealised prompt would measure a system nobody is running."""
    from practice_memory import server

    assert "no note covers the question" in server.mcp.instructions.lower()
    assert "cite" in server.mcp.instructions.lower()


def test_empty_results_are_stated_plainly_not_hidden():
    # "(the search returned no field notes)" is a fact the model must see. An
    # empty string would read as a prompt-building bug and invite invention.
    assert "no field notes" in judge.render_notes([])


def test_rendered_notes_carry_the_fields_an_answer_needs():
    rendered = judge.render_notes(
        [
            {
                "number": "FN0000001",
                "title": "T",
                "symptom": "S",
                "constraint": "C",
                "resolution_summary": "R",
                "module": ["HRSD"],
                "ask_me_about": ["a.b"],
            }
        ]
    )
    for needed in ("FN0000001", "symptom", "constraint", "what worked", "a.b"):
        assert needed in rendered


def test_missing_fields_are_marked_rather_than_blank():
    # A blank line invites the model to fill the gap. Saying "none recorded"
    # tells it the corpus is silent, which is the honest signal.
    rendered = judge.render_notes(
        [
            {
                "number": "FN0000002",
                "title": "T",
                "symptom": "",
                "constraint": "",
                "resolution_summary": "",
                "module": [],
                "ask_me_about": [],
            }
        ]
    )
    assert "(none recorded)" in rendered
    assert "(nobody named)" in rendered


def test_the_model_is_opus_5():
    assert judge.MODEL == "claude-opus-5"


def test_positives_are_reported_per_class_not_swallowed(tmp_path, monkeypatch, capsys):
    """Regression for D-75.

    The 45 question pack exists to see whether the answer layer rescues synthesis.
    `score_verdicts` computed everything over negatives only, so 30 graded rows
    aggregated into nothing and the run reported a 20 question result.
    """
    verdicts = tmp_path / "v.json"
    verdicts.write_text(
        json.dumps(
            [
                # answered, and from the note the eval expects
                {
                    "id": "Q01",
                    "answered": True,
                    "cited_notes": ["FN0001006"],
                    "answer": "x",
                },
                # answered, but citing something else entirely
                {
                    "id": "Q02",
                    "answered": True,
                    "cited_notes": ["FN9999999"],
                    "answer": "x",
                },
                {
                    "id": "N01",
                    "answered": False,
                    "cited_notes": [],
                    "answer": "nothing covers this",
                },
            ]
        )
    )
    monkeypatch.setattr(judge, "RESULTS_DIR", tmp_path)
    judge.score_verdicts(verdicts)
    report = json.loads(next(tmp_path.glob("answers-*.json")).read_text())

    assert "direct_lookup" in report["by_class"]
    dl = report["by_class"]["direct_lookup"]
    # Both answered, so the answer RATE is 100 percent...
    assert dl["answered"] == 1.0
    # ...but only one cited the expected evidence. Reporting only the first would
    # call a system that cites the wrong notes a success.
    assert dl["cited_expected"] == 0.5
    # A negative has no expected notes, so there is nothing to be right about.
    assert report["by_class"]["negative"]["cited_expected"] is None
