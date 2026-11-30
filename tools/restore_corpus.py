"""Restore data/corpus.json into an instance. PM-31.

An export nobody has restored from is a backup nobody has.

Safe by default: without --apply it only reports what it would do. Records keep
their original sys_id, so references between them survive. A record that already
exists is skipped, never overwritten, so a restore can be re-run. Every write is
read back and compared, because this platform can return 201 for a row it blanked
(D-39).

    python3 tools/restore_corpus.py                  # plan only
    python3 tools/restore_corpus.py --apply          # write what is missing
    python3 tools/restore_corpus.py --source seed --apply   # synthetic notes only
    python3 tools/restore_corpus.py --probe FN0001028 --apply

--probe proves the write path without deleting anything. It creates a Draft copy
of one note under a new sys_id, titled PMEM-TEST, and compares every field. Drafts
are never served, and the export skips PMEM-TEST rows, but the copy stays on the
instance until a curator deletes it, because this account cannot (D-41).

The taxonomy module table is not restored: its rows ship with the app (D-31).
The service account can create field notes and question log rows. Retro sessions
need the contributor role, so restoring one with a reader account reports an error.
"""

import argparse
import importlib.util
import json
import os
import pathlib
import sys
import uuid

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from practice_memory import config, servicenow

_spec = importlib.util.spec_from_file_location(
    "export_corpus", ROOT / "tools/export_corpus.py"
)
export = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(export)

# Parents first, so a note's retro_session reference points at a real record.
ORDER = (export.RETRO, export.NOTE, export.LOG)


class RestoreError(RuntimeError):
    """A record did not arrive intact."""


def local_table(name: str) -> str:
    """Backups name tables in the scope they came from. Match on what follows it."""
    suffix = name.split("_pmem_")[-1]
    for table in export.TABLES:
        if table.endswith(f"_pmem_{suffix}"):
            return table
    raise RestoreError(f"unknown table in backup: {name}")


def payload(row: dict) -> dict:
    """What to write. Redacted values restore as empty, and sys_ columns are the
    platform's own, except sys_id, which is what keeps references intact."""
    data = {"sys_id": export._value(row, "sys_id")}
    for field, cell in row.items():
        value = cell.get("value") if isinstance(cell, dict) else cell
        if field.startswith("sys_") or value in ("", None, export.MARK):
            continue
        data[field] = value
    return data


def write_verified(cfg, table: str, data: dict) -> None:
    servicenow.create_record(cfg.instance, cfg.user, cfg.password, table, data)
    rows = servicenow.get_records(
        cfg.instance,
        cfg.user,
        cfg.password,
        table=table,
        query=f"sys_id={data['sys_id']}",
        limit=1,
        display_value="all",
    )
    if not rows:
        raise RestoreError(f"{table} {data['sys_id']}: not there after the write")
    wrong = [f for f, v in data.items() if export._value(rows[0], f) != v]
    if wrong:
        raise RestoreError(f"{table} {data['sys_id']}: differs after write: {wrong}")


def restore(cfg, doc: dict, source: str | None = None, apply: bool = False) -> dict:
    """Create what is missing. Returns per-table counts, including failures."""
    report = {}
    backup = {local_table(name): rows for name, rows in doc["tables"].items()}
    for table in ORDER:
        counts = {"existing": 0, "created": 0, "planned": 0, "failed": []}
        report[table] = counts
        rows = backup.get(table, [])
        if source:
            rows = [
                r
                for r in rows
                if table == export.NOTE and export._value(r, "source") == source
            ]
        if not rows:
            continue
        present = {
            r["sys_id"]
            for r in servicenow.get_records(
                cfg.instance,
                cfg.user,
                cfg.password,
                table=table,
                fields=["sys_id"],
                limit=export.CEILING,
            )
        }
        for row in rows:
            data = payload(row)
            if data["sys_id"] in present:
                counts["existing"] += 1
            elif not apply:
                counts["planned"] += 1
            else:
                try:
                    write_verified(cfg, table, data)
                    counts["created"] += 1
                except (RestoreError, servicenow.ServiceNowError) as exc:
                    counts["failed"].append(str(exc))
    return report


def probe(cfg, doc: dict, number: str) -> str:
    """Write a Draft copy of one note under a new sys_id, and verify every field."""
    rows = next(r for n, r in doc["tables"].items() if local_table(n) == export.NOTE)
    match = [r for r in rows if export._value(r, "number") == number]
    if not match:
        raise RestoreError(f"{number} is not in the backup")
    data = payload(match[0])
    data.pop("number", None)  # the instance numbers it, so the copy cannot collide
    data["sys_id"] = uuid.uuid4().hex
    data["state"] = "draft"
    data["title"] = f"{export.TEST_PREFIX} restore probe of {number}"
    write_verified(cfg, export.NOTE, data)
    return data["sys_id"]


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--file", type=pathlib.Path, default=export.DEFAULT_OUT)
    ap.add_argument("--apply", action="store_true", help="actually write")
    ap.add_argument("--source", help="only field notes with this source, e.g. seed")
    ap.add_argument("--probe", metavar="NUMBER", help="see the module docstring")
    args = ap.parse_args()

    os.environ["PM_MODE"] = config.LIVE
    cfg = config.load()
    doc = json.loads(args.file.read_text())

    try:
        if args.probe:
            if not args.apply:
                sys.exit("--probe writes a record, so it also needs --apply")
            sys_id = probe(cfg, doc, args.probe)
            print(f"probe ok: every field of {args.probe} read back equal ({sys_id})")
            return
        report = restore(cfg, doc, source=args.source, apply=args.apply)
    except (RestoreError, servicenow.ServiceNowError) as exc:
        sys.exit(f"restore failed: {exc}")

    failed = 0
    for table, c in report.items():
        print(
            f"{table}: {c['existing']} existing, {c['created']} created, "
            f"{c['planned']} planned, {len(c['failed'])} failed"
        )
        failed += len(c["failed"])
        for message in c["failed"]:
            print(f"  {message}")
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
