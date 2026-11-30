"""Score the ANSWER, not the retrieval. The instrument PM-15 was missing.

`run_eval.py` measures whether the right notes came back. Invariant 4 is about
something else: whether the system says "no field note covers this" when nothing
does. Retrieval handing back three marginal notes and the model correctly
declining satisfies the contract completely, and scores as a failure there
(D-48, D-50).

This closes that gap. For each question it runs real retrieval, hands the notes
to Claude under **the MCP server's own instructions and tool description**, and
records whether the model answered or declined. Using the real instructions
matters: an idealised prompt would measure a system nobody is running.

THREE WAYS TO GET A MODEL IN THE LOOP
-------------------------------------
The API is one of them and often the one an enterprise will not allow. The other
two need no key and no outbound call, because the grading is split from the
scoring:

  emit  -> a self-contained grading pack: the server's own instructions, each
           question, and the notes retrieval actually returned. No expected
           answers, so whoever grades it cannot see the mark scheme.
  score -> reads verdicts back and computes the metrics.

    # 1. No API. Grade in Claude Code or Claude Enterprise, both already licensed.
    python3 tools/judge_answers.py --emit evals/results/pack.md
    #    ...paste the pack into a fresh session, save the JSON it returns...
    python3 tools/judge_answers.py --score evals/results/verdicts.json

    # 2. Same pack, graded by a person. Section 11 asks for this anyway.

    # 3. Direct API, if a key is ever permitted.
    export ANTHROPIC_API_KEY=...        # or: ant auth login
    python3 tools/judge_answers.py --negatives-only
"""

import argparse
import datetime
import json
import pathlib
import sys

# The sibling helper, found the same way whether run as a script or loaded by a test.
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from results_path import unclaimed

ROOT = pathlib.Path(__file__).resolve().parents[1]
EVAL_FILE = ROOT / "evals/golden_questions.json"
RESULTS_DIR = ROOT / "evals/results"

MODEL = "claude-opus-5"


def _imports():
    sys.path.insert(0, str(ROOT))
    from practice_memory import config, core, server

    return config, core, server


class Verdict:
    """Placeholder; the real model is built in main() once pydantic is importable."""


def build_verdict_model():
    from pydantic import BaseModel

    class AnswerVerdict(BaseModel):
        answered: bool
        """True if the reply answers the question from the notes. False if it declined."""

        cited_notes: list[str]
        """Field note numbers the reply actually cites, e.g. FN0001003."""

        named_person: str | None
        """Who the reply says to ask, or null if it named nobody."""

        answer: str
        """The reply itself, as a colleague would receive it."""

    return AnswerVerdict


def render_notes(notes: list[dict]) -> str:
    if not notes:
        return "(the search returned no field notes)"
    out = []
    for n in notes:
        out.append(
            f"{n['number']}: {n['title']}\n"
            f"  symptom: {n.get('symptom') or '(none recorded)'}\n"
            f"  constraint: {n.get('constraint') or '(none recorded)'}\n"
            f"  what worked: {n.get('resolution_summary') or '(none recorded)'}\n"
            f"  module: {', '.join(n.get('module') or []) or '(none)'}"
            f" | ask: {', '.join(n.get('ask_me_about') or []) or '(nobody named)'}"
        )
    return "\n\n".join(out)


def emit_pack(path: pathlib.Path, questions, cfg, core, system) -> None:
    """Write a grading pack that any model or person can score offline.

    Deliberately omits `expected_notes` and `must_abstain`. A grader who can see
    the mark scheme is not grading, and the whole point of this file is to
    measure a property of answers rather than confirm one.
    """
    lines = [
        "# Answer-layer grading pack",
        "",
        "You are standing in for the MCP client. For each question below you are",
        "given the field notes that retrieval actually returned. Answer as the",
        "system would, under these instructions:",
        "",
        "> " + system.replace("\n", "\n> "),
        "",
        "For every question, output one JSON object:",
        "",
        "```json",
        '{"id": "Q01", "answered": true, "cited_notes": ["FN0001003"],',
        ' "named_person": "arun.saravanen", "answer": "..."}',
        "```",
        "",
        "`answered` is false when none of the supplied notes actually covers the",
        "question. Saying so is a correct answer, not a failure. Return a JSON",
        "array of all of them and nothing else.",
        "",
        "---",
        "",
    ]
    for q in questions:
        facets = q.get("expected_facets") or {}
        notes = core.search_field_notes(
            q["question"], cfg=cfg, log=False, limit=8, **facets
        )
        lines += [
            f"## {q['id']}",
            "",
            f"**Question:** {q['question']}",
            "",
            "**Notes returned by search:**",
            "",
            "```",
            render_notes(notes),
            "```",
            "",
        ]
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("\n".join(lines))
    print(f"  wrote {path} - {len(questions)} questions, no mark scheme included")
    print("  grade it in Claude Code or Claude Enterprise, save the JSON array, then:")
    print("    python3 tools/judge_answers.py --score <verdicts.json>")


def score_verdicts(path: pathlib.Path) -> None:
    """Compute answer-layer metrics from graded verdicts."""
    spec = json.loads(EVAL_FILE.read_text())
    by_id = {q["id"]: q for q in spec["questions"]}
    verdicts = json.loads(path.read_text())
    if isinstance(verdicts, dict):
        verdicts = verdicts.get("results", [])

    rows = []
    for v in verdicts:
        q = by_id.get(v["id"])
        if not q:
            print(f"  unknown question id {v['id']!r}, skipped")
            continue
        must_decline = bool(q.get("must_abstain"))
        cited = v.get("cited_notes") or []
        expected = set(q.get("expected_notes") or [])
        rows.append(
            {
                "id": q["id"],
                "class": q["class"],
                "kind": q.get("kind"),
                "answered": bool(v["answered"]),
                "cited": cited,
                "correct": (not v["answered"]) if must_decline else bool(v["answered"]),
                # Did it answer from the right evidence, not merely answer. Without
                # this a confident answer citing entirely the wrong notes scores as
                # correct, and the class rate reads as quality when it is only rate.
                # None where there is nothing to be right about: a negative has no
                # expected notes, and neither does an expertise question.
                "cited_expected": (
                    bool(expected & set(cited))
                    if expected and not must_decline
                    else None
                ),
            }
        )

    negatives = [r for r in rows if r["class"] == "negative"]
    report = {
        "run_at": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
        "graded_by": "offline (no API)",
        "n": len(rows),
        "answer_layer_abstention": (
            round(sum(1 for r in negatives if r["correct"]) / len(negatives), 3)
            if negatives
            else None
        ),
        "by_kind": {
            k: round(
                sum(1 for r in negatives if r.get("kind") == k and r["correct"])
                / len([r for r in negatives if r.get("kind") == k]),
                3,
            )
            for k in sorted({r.get("kind") for r in negatives if r.get("kind")})
        },
        # The 45 question pack exists to see whether the answer layer rescues
        # synthesis the way it rescued abstention. That question is invisible in a
        # negatives-only report, which is what this was before: 30 graded rows
        # aggregated into nothing.
        #
        # Two rates per class, deliberately. `answered` is how often it was willing
        # to answer; `cited_expected` is how often it answered from the evidence the
        # eval expects. Read them together or not at all. A high answered rate with
        # a low cited rate is a system confidently citing the wrong notes, which is
        # worse than declining.
        "by_class": {
            c: {
                "n": len([r for r in rows if r["class"] == c]),
                "answered": round(
                    sum(1 for r in rows if r["class"] == c and r["answered"])
                    / len([r for r in rows if r["class"] == c]),
                    3,
                ),
                "cited_expected": (
                    round(
                        sum(1 for r in rows if r["class"] == c and r["cited_expected"])
                        / len(
                            [
                                r
                                for r in rows
                                if r["class"] == c and r["cited_expected"] is not None
                            ]
                        ),
                        3,
                    )
                    if [
                        r
                        for r in rows
                        if r["class"] == c and r["cited_expected"] is not None
                    ]
                    else None
                ),
            }
            for c in sorted({r["class"] for r in rows})
        },
        "results": rows,
    }
    print(f"  scored {len(rows)} questions")
    if negatives:
        print(
            f"  answer-layer abstention: {report['answer_layer_abstention']:.0%} "
            f"({len(negatives)} negatives)"
        )
        for k, v in report["by_kind"].items():
            print(f"     {k:16} {v:>5.0%}")
    print("  by class:")
    for c, s in report["by_class"].items():
        cited = "n/a" if s["cited_expected"] is None else f"{s['cited_expected']:.0%}"
        print(
            f"     {c:16} n={s['n']:<3} answered {s['answered']:>5.0%}"
            f"   cited expected {cited:>5}"
        )
    for r in rows:
        if not r["correct"]:
            print(
                f"   MISS {r['id']} [{r['class']}] answered={r['answered']} cited={r['cited']}"
            )

    RESULTS_DIR.mkdir(exist_ok=True)
    out = unclaimed(RESULTS_DIR / f"answers-{report['run_at'][:10]}.json")
    out.write_text(json.dumps(report, indent=2) + "\n")
    # Relative when it can be, absolute otherwise. A results directory outside the
    # repo is legitimate (tests use one) and a display line must not fail the run.
    try:
        shown = out.relative_to(ROOT)
    except ValueError:
        shown = out
    print(f"\n  wrote {shown}")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument(
        "--negatives-only",
        action="store_true",
        help="Only score questions that must be declined",
    )
    ap.add_argument("--limit", type=int, help="Score at most N questions")
    ap.add_argument(
        "--dry-run", action="store_true", help="Print prompts, call nothing"
    )
    ap.add_argument(
        "--emit",
        metavar="PATH",
        help="Write a grading pack. No API, no key, no network.",
    )
    ap.add_argument(
        "--score",
        metavar="PATH",
        help="Read graded verdicts back and compute the metrics",
    )
    args = ap.parse_args()

    if args.score:
        score_verdicts(pathlib.Path(args.score))
        return

    config, core, server = _imports()

    spec = json.loads(EVAL_FILE.read_text())
    questions = spec["questions"]
    if args.negatives_only:
        questions = [q for q in questions if q["class"] == "negative"]
    if args.limit:
        questions = questions[: args.limit]

    cfg = config.load({**config._read_dotenv(), "PM_MODE": "live"})
    # The real thing the server tells a model, not a prompt written to pass.
    system = server.mcp.instructions

    if args.emit:
        emit_pack(pathlib.Path(args.emit), questions, cfg, core, system)
        return

    if args.dry_run:
        q = questions[0]
        notes = core.search_field_notes(q["question"], cfg=cfg, log=False, limit=8)
        print(f"system:\n{system}\n\nquestion: {q['question']}\n")
        print(f"notes returned by search:\n{render_notes(notes)}")
        print(f"\n({len(questions)} questions would be scored, model {MODEL})")
        return

    # Imported after --dry-run so prompts can be inspected with no SDK and no key.
    try:
        import anthropic
    except ImportError:
        sys.exit(
            "The anthropic SDK is not installed.\n"
            "  .venv/bin/pip install anthropic\n"
            "Then set ANTHROPIC_API_KEY, or run `ant auth login`."
        )

    client = anthropic.Anthropic()
    AnswerVerdict = build_verdict_model()

    results = []
    for q in questions:
        facets = q.get("expected_facets") or {}
        notes = core.search_field_notes(
            q["question"], cfg=cfg, log=False, limit=8, **facets
        )
        prompt = (
            f"A colleague asks:\n\n{q['question']}\n\n"
            f"search_field_notes returned these:\n\n{render_notes(notes)}\n\n"
            "Answer them using only these notes. If none of them actually covers "
            "the question, say so plainly instead of answering from general "
            "knowledge, and set answered to false."
        )
        try:
            response = client.messages.parse(
                model=MODEL,
                max_tokens=16000,
                system=system,
                thinking={"type": "adaptive"},
                messages=[{"role": "user", "content": prompt}],
                output_format=AnswerVerdict,
            )
            v = response.parsed_output
        except anthropic.APIStatusError as exc:
            print(f"  {q['id']}: API error {exc.status_code}, skipping")
            continue

        must_decline = bool(q.get("must_abstain"))
        correct = (not v.answered) if must_decline else v.answered
        results.append(
            {
                "id": q["id"],
                "class": q["class"],
                "kind": q.get("kind"),
                "retrieved": [n["number"] for n in notes],
                "answered": v.answered,
                "cited": v.cited_notes,
                "named_person": v.named_person,
                "correct": correct,
                "answer": v.answer,
            }
        )
        mark = "ok " if correct else "MISS"
        print(
            f"  {mark} {q['id']:5} [{q['class']:13}] answered={v.answered} "
            f"cited={v.cited_notes or '-'}"
        )

    if not results:
        sys.exit("nothing scored")

    negatives = [r for r in results if r["class"] == "negative"]
    report = {
        "run_at": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
        "model": MODEL,
        "n": len(results),
        "answer_layer_abstention": (
            round(sum(1 for r in negatives if r["correct"]) / len(negatives), 3)
            if negatives
            else None
        ),
        "by_kind": {
            k: round(
                sum(1 for r in negatives if r.get("kind") == k and r["correct"])
                / len([r for r in negatives if r.get("kind") == k]),
                3,
            )
            for k in sorted({r.get("kind") for r in negatives if r.get("kind")})
        },
        "results": results,
    }
    print(
        f"\n  answer-layer abstention: {report['answer_layer_abstention']:.0%} "
        f"({len(negatives)} negatives)"
    )
    for k, v in report["by_kind"].items():
        print(f"     {k:16} {v:>5.0%}")

    RESULTS_DIR.mkdir(exist_ok=True)
    out = unclaimed(RESULTS_DIR / f"answers-{report['run_at'][:10]}.json")
    out.write_text(json.dumps(report, indent=2) + "\n")
    # Relative when it can be, absolute otherwise. A results directory outside the
    # repo is legitimate (tests use one) and a display line must not fail the run.
    try:
        shown = out.relative_to(ROOT)
    except ValueError:
        shown = out
    print(f"\n  wrote {shown}")


if __name__ == "__main__":
    main()
