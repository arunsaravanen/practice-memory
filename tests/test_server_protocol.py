"""Drive the real server over stdio JSON-RPC.

This is the test that would have caught the mcp 2.x rename. Unit tests on core
pass whether or not the MCP layer is wired correctly; only a real handshake
proves the server is actually speaking the protocol.
"""

import json
import subprocess
import sys

import pytest

PROTOCOL_VERSION = "2024-11-05"

# The MCP SDK lives in .venv. If pytest is running outside it, skip loudly
# rather than failing: a red suite for a missing dependency teaches nothing.
_HAS_MCP = (
    subprocess.run(
        [sys.executable, "-c", "import mcp"],
        capture_output=True,
        check=False,
    ).returncode
    == 0
)
pytestmark = pytest.mark.skipif(
    not _HAS_MCP,
    reason="mcp SDK not importable by this interpreter; run: .venv/bin/python -m pytest",
)


@pytest.fixture
def server():
    proc = subprocess.Popen(
        [sys.executable, "-m", "practice_memory.server"],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        bufsize=1,
    )
    yield proc
    proc.kill()
    proc.wait(timeout=5)


def call(proc, method, params=None, rid=None):
    msg = {"jsonrpc": "2.0", "method": method, "params": params or {}}
    if rid is not None:
        msg["id"] = rid
    proc.stdin.write(json.dumps(msg) + "\n")
    proc.stdin.flush()
    if rid is None:
        return None
    while True:
        line = proc.stdout.readline()
        if not line:
            raise AssertionError("server closed stdout")
        payload = json.loads(line)
        if payload.get("id") == rid:
            return payload


def handshake(proc):
    r = call(
        proc,
        "initialize",
        {
            "protocolVersion": PROTOCOL_VERSION,
            "capabilities": {},
            "clientInfo": {"name": "pytest", "version": "0"},
        },
        rid=1,
    )
    call(proc, "notifications/initialized")
    return r


def test_initialize(server):
    r = handshake(server)
    assert r["result"]["serverInfo"]["name"] == "practice-memory"


def test_tool_is_advertised(server):
    handshake(server)
    r = call(server, "tools/list", rid=2)
    names = [t["name"] for t in r["result"]["tools"]]
    assert "search_field_notes" in names


def test_tool_description_tells_the_model_to_cite_and_abstain(server):
    # Invariant 4: abstention is a first class output. The model only knows that
    # if the tool description says so, so it is worth a test.
    handshake(server)
    r = call(server, "tools/list", rid=2)
    desc = next(t for t in r["result"]["tools"] if t["name"] == "search_field_notes")[
        "description"
    ].lower()
    assert "cite" in desc
    assert "no note covers it" in desc


def test_tool_call_returns_the_note(server):
    handshake(server)
    r = call(
        server,
        "tools/call",
        {
            "name": "search_field_notes",
            "arguments": {"query": "timezone"},
        },
        rid=3,
    )
    assert "FN0001003" in json.dumps(r["result"])


def test_the_write_tool_carries_the_quality_bar(server):
    # PM-17: the curator reject list is enforced at capture, so it has to be in
    # front of the model at the moment it drafts.
    handshake(server)
    r = call(server, "tools/list", rid=4)
    desc = next(t for t in r["result"]["tools"] if t["name"] == "draft_field_note")[
        "description"
    ].lower()
    assert "platitude" in desc
    assert "one lesson per record" in desc


def test_the_capture_prompt_is_advertised(server):
    handshake(server)
    r = call(server, "prompts/list", rid=5)
    names = [p["name"] for p in r["result"]["prompts"]]
    assert "capture_field_note" in names


def test_the_capture_prompt_carries_the_same_quality_bar(server):
    """The bar travels with the connector, not with a Skill (PM-17)."""
    handshake(server)
    r = call(
        server,
        "prompts/get",
        {
            "name": "capture_field_note",
            "arguments": {},
        },
        rid=6,
    )
    text = json.dumps(r["result"]).lower()
    assert "constraint" in text
    assert "one lesson per record" in text
