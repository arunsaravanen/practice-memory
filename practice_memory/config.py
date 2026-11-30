"""Where the data comes from. Config only, no retrieval logic.

PM-9. The host and credentials are never hardcoded, so pointing at System
Orientation is a config change and not a code change (D-23). That is the
difference between a migration and a rewrite.
"""

import os
import pathlib
from dataclasses import dataclass, field

FIXTURES = "fixtures"
LIVE = "live"


@dataclass(frozen=True)
class Config:
    """Resolved data source settings."""

    mode: str
    instance: str | None = None
    user: str | None = None
    # repr=False: pytest printed this into a failure header on 2026-10-07 (PM-34).
    password: str | None = field(default=None, repr=False)

    @property
    def is_live(self) -> bool:
        return self.mode == LIVE

    def describe(self) -> str:
        """Safe to log: names the target without leaking the credential."""
        if not self.is_live:
            return "fixtures (offline)"
        return f"live: {self.instance} as {self.user}"


def _read_dotenv() -> dict[str, str]:
    """Parse .env from the repo root. Absent is fine.

    The MCP server is launched by the client, not by a shell, so it inherits no
    exported variables. Credentials cannot go in .mcp.json because that file is
    committed. Reading .env here is what lets the server authenticate without a
    secret ever entering source control.

    Parsed rather than sourced: an earlier shell `source .env` broke on an `&` in
    a password, which is exactly the class of bug this avoids.
    """
    path = pathlib.Path(__file__).resolve().parents[1] / ".env"
    if not path.exists():
        return {}
    values = {}
    for line in path.read_text().splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        values[key.strip()] = value.strip().strip('"').strip("'")
    return values


def _host(instance: str | None) -> str | None:
    """Accept a URL or a bare host. The client adds https:// itself."""
    if not instance:
        return instance
    return instance.strip().removeprefix("https://").removeprefix("http://").rstrip("/")


def load(env: dict[str, str] | None = None) -> Config:
    """Read config from the environment.

    Defaults to fixtures. Choosing offline by default means a missing or broken
    credential degrades to "no data" rather than to a confusing auth error, and
    the eval harness never accidentally depends on a network.
    """
    if env is None:
        # Real environment wins over .env, so a deliberate override is possible.
        env = {**_read_dotenv(), **os.environ}
    mode = (env.get("PM_MODE") or FIXTURES).strip().lower()
    if mode not in (FIXTURES, LIVE):
        raise ValueError(f"PM_MODE must be {FIXTURES!r} or {LIVE!r}, got {mode!r}")

    cfg = Config(
        mode=mode,
        instance=_host(env.get("SN_INSTANCE")),
        user=env.get("SN_MCP_USER"),
        password=env.get("SN_MCP_PASSWORD"),
    )
    if cfg.is_live:
        missing = [
            name
            for name, value in (
                ("SN_INSTANCE", cfg.instance),
                ("SN_MCP_USER", cfg.user),
                ("SN_MCP_PASSWORD", cfg.password),
            )
            if not value
        ]
        if missing:
            raise ValueError(f"PM_MODE=live needs {', '.join(missing)}")
    return cfg
