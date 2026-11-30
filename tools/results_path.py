"""Pick a results filename that no earlier run has used.

Result files are named by date. A second run on the same day must not replace
the first, because evals/README.md promises one file per run, never overwritten.
"""

import pathlib


def unclaimed(path: pathlib.Path) -> pathlib.Path:
    """Return `path` if it is free, otherwise the first free `-runN` variant."""
    if not path.exists():
        return path
    n = 2
    while True:
        candidate = path.with_name(f"{path.stem}-run{n}{path.suffix}")
        if not candidate.exists():
            return candidate
        n += 1
