"""Result files are one per run and never overwritten.

Every result file is named by date, so a second run on the same day used to
replace the first. That happened on 2026-11-12 and was only caught because the
overwritten file was committed (D-87).
"""

import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

from results_path import unclaimed


def test_a_new_name_is_used_as_is(tmp_path):
    path = tmp_path / "baseline-2026-11-12-corpus33.json"
    assert unclaimed(path) == path


def test_a_taken_name_gets_a_run_number(tmp_path):
    path = tmp_path / "baseline-2026-11-12-corpus33.json"
    path.write_text("{}")
    assert unclaimed(path).name == "baseline-2026-11-12-corpus33-run2.json"


def test_run_numbers_keep_counting(tmp_path):
    path = tmp_path / "answers-2026-11-12.json"
    path.write_text("{}")
    (tmp_path / "answers-2026-11-12-run2.json").write_text("{}")
    assert unclaimed(path).name == "answers-2026-11-12-run3.json"


def test_it_never_returns_an_existing_file(tmp_path):
    path = tmp_path / "answers-2026-11-12.json"
    for _ in range(5):
        chosen = unclaimed(path)
        assert not chosen.exists()
        chosen.write_text("{}")
