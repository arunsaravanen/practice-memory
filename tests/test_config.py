"""Config resolution. No network, no instance."""

import pytest

from practice_memory import config


def test_defaults_to_fixtures():
    # Offline by default is deliberate: a missing credential should degrade to
    # "no data", not to a confusing auth error, and the eval harness must never
    # accidentally depend on a network.
    assert config.load({}).mode == config.FIXTURES


def test_rejects_an_unknown_mode():
    with pytest.raises(ValueError, match="PM_MODE"):
        config.load({"PM_MODE": "production"})


def test_live_requires_every_credential():
    with pytest.raises(ValueError, match="SN_MCP_PASSWORD"):
        config.load(
            {
                "PM_MODE": "live",
                "SN_INSTANCE": "example.service-now.com",
                "SN_MCP_USER": "pmem.mcp",
            }
        )


def test_describe_never_leaks_the_password():
    cfg = config.load(
        {
            "PM_MODE": "live",
            "SN_INSTANCE": "example.service-now.com",
            "SN_MCP_USER": "pmem.mcp",
            "SN_MCP_PASSWORD": "hunter2-should-not-appear",
        }
    )
    assert "hunter2" not in cfg.describe()
    assert "example.service-now.com" in cfg.describe()


def test_pointing_at_another_instance_is_config_not_code():
    # D-23: the app moves to the practice instance. If this ever needs a code change,
    # the migration became a rewrite.
    so = config.load(
        {
            "PM_MODE": "live",
            "SN_INSTANCE": "practice-dev.service-now.com",
            "SN_MCP_USER": "pmem.mcp",
            "SN_MCP_PASSWORD": "x",
        }
    )
    assert so.instance == "practice-dev.service-now.com"
