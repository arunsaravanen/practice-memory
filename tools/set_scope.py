"""Point this repo at another instance's application scope.

A scoped app must start with the instance's vendor prefix (D-26), which is the
`glide.appcreator.company.code` system property. This app was built under
`x_snc_pmem`, so it cannot install anywhere else until that name is changed in
the Fluent source and in the Python that names its tables.

    python3 tools/set_scope.py x_acme_pmem

Run it once in your own clone, before the first deploy. It rewrites the working
tree and commits nothing. The scope must keep its `_pmem` ending, because restore
matches backup tables on it.
"""

import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OLD = "x_snc_pmem"
PATTERN = re.compile(r"x_[a-z0-9]+_pmem")
# Everything that runs. Docs, the decision log, eval history and the backup are a
# record of this instance and stay as written.
PATHS = ("servicenow", "practice_memory", "tools", "tests")
SKIP = {"tools/set_scope.py", "tests/test_set_scope.py"}


def rewrite(root: pathlib.Path, files: list[str], new: str) -> list[str]:
    """Replace the scope in the given files. Returns the ones that changed."""
    changed = []
    for name in files:
        path = root / name
        if name in SKIP or not path.is_file():
            continue
        try:
            text = path.read_text()
        except UnicodeDecodeError:
            continue
        if OLD in text:
            path.write_text(text.replace(OLD, new))
            changed.append(name)
    return changed


def main() -> None:
    if len(sys.argv) != 2 or not PATTERN.fullmatch(sys.argv[1]):
        sys.exit("usage: set_scope.py x_<vendor>_pmem, in lower case")
    files = subprocess.run(
        ["git", "ls-files", *PATHS],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=True,
    ).stdout.split()
    changed = rewrite(ROOT, files, sys.argv[1])
    print(f"{len(changed)} files now use {sys.argv[1]}")
    if not changed:
        print(f"nothing to do: {OLD} was not found")


if __name__ == "__main__":
    main()
