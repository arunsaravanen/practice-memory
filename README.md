# Practice Memory

[![CI](https://github.com/arunsaravanen/practice-memory/actions/workflows/ci.yml/badge.svg)](https://github.com/arunsaravanen/practice-memory/actions/workflows/ci.yml)

**Ask Claude what your delivery team has already learned. Get an answer that cites the notes it came from
and names a person to ask, or a plain "no note covers this".**

Delivery teams keep solving the same problems. The fix stays in someone's head or a chat thread, and months
later someone else hits the same wall. Practice Memory keeps each lesson as one ServiceNow record and lets
Claude answer from those records through a custom MCP server.

## How it works

```mermaid
flowchart LR
    P[Someone learns<br/>something hard] -->|says it in plain words| C[Claude]
    C <--> M[MCP server<br/>5 tools]
    M -->|saves a draft| D[(ServiceNow<br/>field notes)]
    D --> H{A person<br/>publishes}
    H -->|published notes only| M
    Q[Someone asks<br/>a question] --> C
    C --> A[Answer with sources and a person to ask,<br/>or 'no note covers this']
```

- **People control what goes in.** Claude can only create drafts. A person publishes each note before any
  search can find it.
- **The write tool can't edit history.** Create and update rights are split on the platform, so this holds
  even if the prompt fails.
- **The logic doesn't depend on MCP.** Search and ranking live in one plain Python module. The server, the
  evals and the backup tools all call the same code, and a test enforces the boundary.

## Does it work?

45 test questions on 33 notes, 2026-11-12. The answers were graded by a model session that could not see
which questions were traps.

| What was tested | Result |
|---|---|
| Declines when no note answers the question | **19 of 20** trap questions |
| Answers when a note does | **24 of 25** questions |
| Cites the notes it was expected to cite | **23 of 25** questions |

**The most useful lesson:** my first score measured the wrong step. It checked whether *search* came back
empty, so a correct "no note covers this" from Claude counted as a failure. On the same 20 trap questions,
search alone scores 11 and the full answer scores 19. Score what the user sees before you tune anything.
[How the numbers were measured](docs/results.md), including where they were wrong.

**The limits:** one builder, one instance, no second user. 20 of the 33 notes are synthetic, and I wrote the
test questions myself. [The full list](docs/limits.md).

## Try it in two minutes

You need Python 3.14. The tests need no ServiceNow instance and no credentials.

```bash
git clone https://github.com/arunsaravanen/practice-memory && cd practice-memory
python3 -m venv .venv && .venv/bin/pip install -r requirements-dev.txt
.venv/bin/python -m pytest -q        # 215 pass offline, 6 live tests skip
```

To ask real questions, deploy the app to your own instance: [setup guide](docs/setup.md).

## Go deeper

| If you want | Read | Time |
|---|---|---|
| One real note and one real answer | [Worked example](docs/worked-example.md) | 5 min |
| The system on a whiteboard, then the detail | [Architecture](docs/architecture.md) | 2 to 20 min |
| What I chose, what I rejected, what broke | [Engineering narrative](docs/engineering-narrative.md) | 15 min |
| How the evals work, in plain terms | [Evals](evals/README.md) | 5 min |
| Every decision, in order | [Decision log](DECISIONS.md), 88 entries | reference |

**In the repo:** `practice_memory/` (MCP server and search), `servicenow/` (the scoped app as Fluent source:
four tables, three roles, 22 ACLs), `evals/` (questions and every scored run), `tools/` (backup, restore,
scoring). [CLAUDE.md](CLAUDE.md) holds the rules the coding agent worked under. The original plans are kept
as history: [solution design](docs/solution-design.md), [stories](docs/phase1-stories.md),
[migration log](docs/migration-log.md) and [note template](docs/field-note-template.md).

---

Built by [Arun Saravanen](https://arunsaravanen.dev). I work at ServiceNow, views my own. This is a personal
project, not a ServiceNow product, and ServiceNow does not endorse it. It is a finished case study, not
maintained software. [MIT license](LICENSE).
