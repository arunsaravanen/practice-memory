"""Export the corpus to data/corpus.json, with client-identifying data redacted. PM-31.

WHY THIS EXISTS
---------------
`example` is a Personal Developer Instance. It suspended itself after 38 days
of inactivity and was found down on 2026-10-07. The Fluent source in
`servicenow/` rebuilds the app; nothing rebuilt the data. With System
Orientation cancelled (D-78) there is no second instance, so this file is the
only durable copy of the corpus.

ONE FILE, OVERWRITTEN, VERSIONED BY GIT
---------------------------------------
`evals/results/` keeps one file per run because a result is an immutable
measurement. A backup is the opposite: a current snapshot, where the useful
question is "what changed since last time". So there is one file, records are
sorted and keys are sorted, and `git diff data/corpus.json` answers that
question line by line. Old snapshots live in git history.

WHAT IS REDACTED, AND WHY (D-79)
--------------------------------
The repo has a private remote. The Data constraint permits client names but
restricts them to the practice, so they do not go into a repo by default.

1. Structured client fields, always: `field_note.client`, and
   `retro_session.client`, `.project` and `.deck_link`, because project names
   and SharePoint links routinely contain the client's name.
2. A `client` facet inside `question_log.facets_used`, which is a JSON string
   written by `core._log_question`. Unparseable facets are redacted whole
   rather than trusted.
3. Every free-text field of a note classified `restricted`. That is the author
   saying the content is sensitive. The note's number, module and phases
   survive; its words do not. This is the first thing in the system that makes
   `classification` do anything (D-60 recorded that it did nothing).
4. Reference display values that copy a redactable field. Found while building
   this: `retro_session`'s display field is `project`, and `field_note`'s is
   `title`. So a field note's link to a retro session carries the project name,
   and a question log's link to a note carries its title. Redacting the source
   alone would leak through the copies. The sys_id is kept, because that is all
   a restore needs.

A non-empty value becomes "[REDACTED]". An empty value stays empty, because
marking an empty field would claim data that never existed.

NOT REDACTED, stated in the file as well as here: free text of
`internal_practice` notes, and `question_log.question_text`. Neither can be
redacted structurally. The first is covered by classification being a human
assertion that the note is safe to share within the practice. The second is a
known limit.

    python3 tools/export_corpus.py            # write data/corpus.json
    python3 tools/export_corpus.py --dry-run  # fetch, redact, summarise, write nothing

Always reads the live instance. It does not honour PM_MODE=fixtures, because an
export run against the one-note fixture would write a one-note "backup" and
report success. That exact mistake was made by hand on 2026-10-09 while checking
whether the corpus had survived the suspension.
"""

import argparse
import copy
import datetime
import json
import os
import pathlib
import sys
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from practice_memory import config, core, servicenow

NOTE = core.TABLE
RETRO = "x_snc_pmem_retro_session"
LOG = core.QUESTION_LOG
MODULE = core.MODULE_TABLE
TABLES = (NOTE, RETRO, LOG, MODULE)

DEFAULT_OUT = ROOT / "data" / "corpus.json"
FORMAT = "practice-memory-corpus/1"
MARK = "[REDACTED]"
# Test residue that cannot be deleted automatically (D-62) is not worth backing up.
TEST_PREFIX = "PMEM-TEST"

# A backup that silently stops at a page boundary is worse than no backup,
# because it looks complete. If any table returns this many rows the export
# refuses to write rather than guess (D-72: truncation is never silent).
CEILING = 5000

ALWAYS = {
    NOTE: ("client",),
    RETRO: ("client", "project", "deck_link"),
}

RESTRICTED_FREE_TEXT = (
    "title",
    "narrative",
    "constraint",
    "symptom",
    "resolution",
    "do_differently",
    "what_we_tried",
    "reusable_asset_link",
)

# References whose target's display field is itself redactable. The value is a
# sys_id and is kept; the display value is a cached copy and is not.
REFERENCE_DISPLAY = {
    NOTE: ("retro_session", "duplicate_of"),  # display `project` and `title`
    LOG: ("converted_to_note",),  # field_note displays `title`
}


class ExportError(RuntimeError):
    """The export cannot be trusted, so nothing was written."""


def _value(row: dict, field: str) -> str:
    cell = row.get(field)
    if isinstance(cell, dict):
        return cell.get("value") or ""
    return cell or ""


def _marked() -> dict:
    return {"value": MARK, "display_value": MARK}


def redact(table: str, row: dict) -> tuple[dict, list[str]]:
    """Return a redacted copy of one record and the names of what was redacted.

    Pure: no I/O, and the input is never mutated, so a caller can compare
    before and after.
    """
    out = copy.deepcopy(row)
    redacted: list[str] = []

    fields = list(ALWAYS.get(table, ()))
    if table == NOTE and _value(row, "classification") == "restricted":
        fields += RESTRICTED_FREE_TEXT
    for field in fields:
        if _value(out, field):
            out[field] = _marked()
            redacted.append(field)

    for field in REFERENCE_DISPLAY.get(table, ()):
        cell = out.get(field)
        if isinstance(cell, dict) and cell.get("display_value"):
            cell["display_value"] = MARK
            redacted.append(f"{field}.display_value")

    if table == LOG and _value(out, "facets_used"):
        raw = _value(out, "facets_used")
        try:
            facets = json.loads(raw)
            if not isinstance(facets, dict):
                raise TypeError("facets_used is not an object")
        except (ValueError, TypeError):
            out["facets_used"] = _marked()
            redacted.append("facets_used")
        else:
            if facets.get("client"):
                facets["client"] = MARK
                text = json.dumps(facets, sort_keys=True)
                out["facets_used"] = {"value": text, "display_value": text}
                redacted.append("facets_used.client")

    return out, redacted


def fetch_corpus(instance: str, user: str, password: str) -> dict[str, list[dict]]:
    """Read every record of every table, every column, raw and display values.

    No field list, so a column added later is backed up without anyone
    remembering to add it here. No state filter, so drafts are backed up too:
    serving only published notes is a rule about reading, not about keeping.
    """
    corpus = {}
    for table in TABLES:
        rows = servicenow.get_records(
            instance,
            user,
            password,
            table=table,
            limit=CEILING,
            display_value="all",
        )
        if len(rows) >= CEILING:
            raise ExportError(
                f"{table} returned {len(rows)} rows, which is the ceiling. The table "
                "may hold more, so this export may be truncated. Refusing to write "
                "a backup that could be silently incomplete."
            )
        corpus[table] = [
            r
            for r in rows
            if not any(
                _value(r, f).startswith(TEST_PREFIX) for f in ("title", "question_text")
            )
        ]
    return corpus


def _sort_key(row: dict) -> tuple[str, str]:
    return (_value(row, "number"), _value(row, "sys_id"))


def build_document(
    corpus: dict[str, list[dict]], instance: str, exported_at: str
) -> dict:
    """Redact every record and wrap the result in a self-describing header."""
    tables: dict[str, list[dict]] = {}
    counts: Counter = Counter()
    for table, rows in corpus.items():
        cleaned = []
        for row in rows:
            out, redacted = redact(table, row)
            for name in redacted:
                counts[f"{table}.{name}"] += 1
            cleaned.append(out)
        tables[table] = sorted(cleaned, key=_sort_key)

    return {
        "format": FORMAT,
        "generated_by": "tools/export_corpus.py",
        "exported_at": exported_at,
        "instance": instance,
        "counts": {table: len(rows) for table, rows in tables.items()},
        "redaction": {
            "decision": "D-79",
            "mark": MARK,
            "always": {table: list(fields) for table, fields in ALWAYS.items()}
            | {LOG: ["facets_used.client"]},
            "when_classification_is_restricted": {NOTE: list(RESTRICTED_FREE_TEXT)},
            "reference_display_values": {
                table: list(fields) for table, fields in REFERENCE_DISPLAY.items()
            },
            "counts": dict(sorted(counts.items())),
            "not_redacted": (
                "Free text of internal_practice notes, and question_log.question_text. "
                "Neither can be redacted structurally. The first is covered by "
                "classification being a human assertion that the note is safe within "
                "the practice; the second is a known limit."
            ),
        },
        "restore_notes": (
            f"{MODULE} is included for reference only. Its rows ship with the app as "
            "Fluent Records (D-31) and are restored by `now-sdk deploy`, not from "
            "this file. Redacted values restore as empty: client attribution is "
            "deliberately not recoverable from this backup (D-79)."
        ),
        "tables": tables,
    }


def write_document(doc: dict, path: pathlib.Path) -> None:
    """Pretty-printed with sorted keys, so an unchanged corpus is an unchanged file."""
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        json.dumps(doc, indent=2, sort_keys=True, ensure_ascii=False) + "\n"
    )


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dry-run", action="store_true", help="write nothing")
    ap.add_argument("--out", type=pathlib.Path, default=DEFAULT_OUT)
    args = ap.parse_args()

    # Real environment wins over .env in config.load, so this forces live mode
    # whatever PM_MODE says. See the module docstring for why.
    os.environ["PM_MODE"] = config.LIVE
    cfg = config.load()

    try:
        corpus = fetch_corpus(cfg.instance, cfg.user, cfg.password)
    except (ExportError, servicenow.ServiceNowError) as exc:
        sys.exit(f"export failed, nothing written: {exc}")

    exported_at = datetime.datetime.now(datetime.UTC).replace(microsecond=0).isoformat()
    doc = build_document(corpus, instance=cfg.instance, exported_at=exported_at)

    print(f"instance  {cfg.instance}")
    for table, n in doc["counts"].items():
        print(f"  {n:5}  {table}")
    redacted = doc["redaction"]["counts"]
    print(f"redacted  {sum(redacted.values())} values")
    for name, n in redacted.items():
        print(f"  {n:5}  {name}")

    if args.dry_run:
        print("dry run: nothing written")
        return
    write_document(doc, args.out)
    print(
        f"wrote     {args.out.relative_to(ROOT) if args.out.is_relative_to(ROOT) else args.out}"
    )


if __name__ == "__main__":
    main()
