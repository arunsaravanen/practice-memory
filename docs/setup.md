# Run Practice Memory on your own instance

The [README](../README.md) covers what this is and how to run the tests without an instance. This page is the
full setup. Run every command from the repository root.

You need Python 3.14, Node, Claude Code, and admin on a ServiceNow instance. **Steps 3 and 5 onward
have only ever run against the original instance**, so expect to find something this guide missed.

```bash
# 1. Install
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
(cd servicenow && npm ci)

# 2. Use your instance's prefix. It is the system property glide.appcreator.company.code.
.venv/bin/python tools/set_scope.py x_<yourcode>_pmem

# 3. Deploy the app
cd servicenow
npx now-sdk auth --add <your-instance> --type basic --alias pmem
npx now-sdk install
cd ..
```

4. In ServiceNow, create a service account with the roles `x_<yourcode>_pmem.reader` and
   `snc_basic_auth_api_access`. Do not give the second role to `admin` (D-28).
5. Copy `.env.example` to `.env`, fill in `SN_INSTANCE`, `SN_MCP_USER` and `SN_MCP_PASSWORD`, and set
   `PM_MODE=live`.
6. Load the 20 synthetic notes, then open Claude Code in this folder. `.mcp.json` starts the server.

```bash
.venv/bin/python tools/restore_corpus.py --source seed --apply
```

Try the system with "What have we learned about HR scope?" Capture a note by telling Claude what you
learned. It saves a Draft, and a person publishes it in ServiceNow before it is served.

## Everyday commands

```bash
.venv/bin/python -m pytest -q                 # tests, live ones skip without credentials
.venv/bin/python tools/export_corpus.py       # refresh the backup
.venv/bin/python tools/restore_corpus.py      # show what a restore would write
.venv/bin/python tools/run_eval.py            # score retrieval
./tools/render_diagram.sh                     # redraw the architecture diagram
```
