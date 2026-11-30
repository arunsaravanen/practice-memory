"""The scope rewrite: every running file changes, and nothing else does."""

import importlib.util
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("set_scope", ROOT / "tools/set_scope.py")
set_scope = importlib.util.module_from_spec(spec)
spec.loader.exec_module(set_scope)


def test_rewrites_the_scope_and_reports_only_what_changed(tmp_path):
    (tmp_path / "a.ts").write_text("table: 'x_snc_pmem_field_note'")
    (tmp_path / "b.py").write_text("nothing here")
    (tmp_path / "bin").write_bytes(b"\xff\xfe\x00")

    changed = set_scope.rewrite(
        tmp_path, ["a.ts", "b.py", "bin", "gone"], "x_acme_pmem"
    )

    assert changed == ["a.ts"]
    assert (tmp_path / "a.ts").read_text() == "table: 'x_acme_pmem_field_note'"


def test_only_a_valid_scope_is_accepted():
    assert set_scope.PATTERN.fullmatch("x_acme_pmem")
    for bad in ("acme", "x_acme", "x_Acme_pmem", "x_acme_pmem; rm -rf"):
        assert not set_scope.PATTERN.fullmatch(bad)
