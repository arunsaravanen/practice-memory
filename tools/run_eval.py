"""Score the golden question set against the corpus. PM-15.

Runs headless against `practice_memory.core`, not through a chat client. That is
what invariant 7 and D-04 exist to make possible: the same functions the MCP
server wraps are callable by a harness, so a score does not depend on a model
being in the loop.

WHAT THIS MEASURES, AND WHAT IT DOES NOT
----------------------------------------
It measures **retrieval**: given a question, does the right note come back. That
is a precondition for a good answer, not a guarantee of one.

It does NOT measure answer quality. Section 11 says answer accuracy is rubric
graded 0 to 2 by a human on first pass, and nothing here substitutes for that.
A perfect retrieval score with a model that ignores the results is still a bad
system.

Facet selection is held constant: where a question declares `expected_facets`,
those are passed. Elsewhere only the question text is used. In real use the model
chooses facets, so this isolates the retrieval layer from the model's judgement.

    python3 tools/run_eval.py                 # score and write evals/results/
    python3 tools/run_eval.py --dry-run       # score, write nothing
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


def _imports():
    """Import the package after making the repo root importable.

    Done inside a function rather than after a module-level sys.path hack, so the
    imports stay at the top of their scope and both ruff versions in play agree
    about it. One enables E402 and the other does not.
    """
    sys.path.insert(0, str(ROOT))
    from practice_memory import config, core, servicenow

    return config, core, servicenow


def corpus_stats(cfg, core, servicenow) -> dict:
    """Corpus size, split real versus seed.

    Filters on the STORED value 'seed', not its display label: choice labels do
    not resolve through the Table API (D-33), so comparing against the label
    silently classifies every seed note as real.
    """
    rows = servicenow.get_records(
        cfg.instance,
        cfg.user,
        cfg.password,
        core.TABLE,
        query="state=published",
        fields=["number", "source"],
        limit=500,
    )
    seed = [r for r in rows if r.get("source") == "seed"]
    return {
        "published": len(rows),
        "real": len(rows) - len(seed),
        "seed": len(seed),
    }


def score_question(q: dict, cfg, core) -> dict:
    """Score one question. Returns the raw numbers, no judgement."""
    facets = q.get("expected_facets") or {}
    expected = set(q.get("expected_notes") or [])

    if q["class"] == "expertise":
        experts = core.find_expert(q["question"], cfg=cfg, log=False, **facets)
        names = [e["person"] for e in experts]
        wanted = set(q.get("expected_experts") or [])
        # Any accepted spelling counts as a hit. Q22 deliberately spans two
        # spellings of one person, which is how the eval surfaces that problem.
        hit = bool(wanted & set(names)) if wanted else not names
        return {"returned": names, "hit": hit, "abstained": not names}

    notes = core.search_field_notes(
        q["question"], cfg=cfg, log=False, limit=20, **facets
    )
    returned = [n["number"] for n in notes]
    found = expected & set(returned)

    return {
        "returned": returned,
        "expected": sorted(expected),
        "found": sorted(found),
        "recall": len(found) / len(expected) if expected else None,
        "precision": len(found) / len(returned) if returned else None,
        "abstained": not returned,
        "hit": (not returned) if q.get("must_abstain") else (found == expected),
    }


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true", help="Score but write nothing")
    args = ap.parse_args()

    config, core, servicenow = _imports()
    cfg = config.load({**config._read_dotenv(), "PM_MODE": "live"})
    spec = json.loads(EVAL_FILE.read_text())
    stats = corpus_stats(cfg, core, servicenow)

    results = []
    for q in spec["questions"]:
        outcome = score_question(q, cfg, core)
        results.append(
            {
                "id": q["id"],
                "class": q["class"],
                "corpus": q["corpus"],
                "kind": q.get("kind"),
                **outcome,
            }
        )

    def summarise(rows: list[dict]) -> dict:
        if not rows:
            return {}
        recalls = [r["recall"] for r in rows if r.get("recall") is not None]
        precs = [r["precision"] for r in rows if r.get("precision") is not None]
        return {
            "n": len(rows),
            "exact": round(sum(1 for r in rows if r["hit"]) / len(rows), 3),
            "recall": round(sum(recalls) / len(recalls), 3) if recalls else None,
            "precision": round(sum(precs) / len(precs), 3) if precs else None,
        }

    by_class = {
        c: summarise([r for r in results if r["class"] == c])
        for c in sorted({r["class"] for r in results})
    }
    negatives = [r for r in results if r["class"] == "negative"]
    real_only = [r for r in results if r["corpus"] == "real"]

    report = {
        "run_at": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
        "eval_version": spec["version"],
        "corpus": stats,
        "overall": summarise(results),
        "by_class": by_class,
        # Reported separately because the story says so, and because a system
        # that answers everything confidently scores well on the other classes.
        "abstention_correctness": round(
            sum(1 for r in negatives if r["abstained"]) / len(negatives), 3
        )
        if negatives
        else None,
        # D-45: 20 of 27 notes are synthetic. Retrieval that works on invented
        # notes and fails on real ones would be hidden by a single average.
        # One abstention number says the system leaks. This says where. Out of
        # domain questions share no vocabulary and should be easy; adversarial
        # ones share vocabulary with real notes and ask something else, which is
        # where a confident wrong answer actually comes from.
        "abstention_by_kind": {
            kind: {
                "n": len([r for r in negatives if r.get("kind") == kind]),
                "correct": round(
                    sum(
                        1 for r in negatives if r.get("kind") == kind and r["abstained"]
                    )
                    / len([r for r in negatives if r.get("kind") == kind]),
                    3,
                ),
            }
            for kind in sorted({r.get("kind") for r in negatives if r.get("kind")})
        },
        "real_notes_only": summarise(real_only),
        "results": results,
    }

    c = report["corpus"]
    print(f"corpus: {c['published']} published  ({c['real']} real, {c['seed']} seed)\n")
    print(f"  {'class':16} {'n':>3} {'exact':>7} {'recall':>7} {'prec':>7}")
    for name, s in by_class.items():
        print(
            f"  {name:16} {s['n']:>3} {s['exact']:>7.0%} "
            f"{(s['recall'] if s['recall'] is not None else float('nan')):>7.0%} "
            f"{(s['precision'] if s['precision'] is not None else float('nan')):>7.0%}"
        )
    o = report["overall"]
    print(
        f"\n  {'OVERALL':16} {o['n']:>3} {o['exact']:>7.0%} "
        f"{o['recall']:>7.0%} {o['precision']:>7.0%}"
    )
    print(
        f"\n  abstention correctness (negatives): {report['abstention_correctness']:.0%}"
    )
    for kind, v in report["abstention_by_kind"].items():
        print(f"     {kind:16} {v['correct']:>5.0%}  ({v['n']} questions)")
    r = report["real_notes_only"]
    if r:
        print(
            f"  questions leaning on REAL notes:     {r['exact']:.0%} exact "
            f"({r['n']} questions)"
        )

    print("\n  misses:")
    for res in results:
        if not res["hit"]:
            want = res.get("expected") or res.get("returned")
            print(
                f"   {res['id']} [{res['class']}] expected {want} got {res['returned'][:4]}"
            )

    if args.dry_run:
        print("\n  dry run, nothing written")
        return
    RESULTS_DIR.mkdir(exist_ok=True)
    stamp = report["run_at"][:10]
    out = unclaimed(RESULTS_DIR / f"baseline-{stamp}-corpus{c['published']}.json")
    out.write_text(json.dumps(report, indent=2) + "\n")
    print(f"\n  wrote {out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
