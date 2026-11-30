"""Generate docs/phase1-stories.md from Linear.

Linear is the source of truth for the plan (D-21). This pulls the
practice-memory project and renders it as markdown so the repo stands alone
for anyone without Linear access. The output is generated: never hand-edit it.

Usage:
    export LINEAR_API_KEY=lin_api_...
    python3 tools/export_from_linear.py
    python3 tools/export_from_linear.py --check   # non-zero if stale
"""

import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.request

ENDPOINT = "https://api.linear.app/graphql"
PROJECT = "practice-memory"
OUT = "docs/phase1-stories.md"
PRIORITY = {0: "None", 1: "Urgent", 2: "High", 3: "Medium", 4: "Low"}

QUERY = """
query($name: String!) {
  projects(filter: {name: {eq: $name}}, first: 1) {
    nodes {
      name
      description
      projectMilestones(first: 50) {
        nodes { id name description sortOrder }
      }
      issues(first: 250) {
        nodes {
          identifier title description url priority
          state { name type }
          projectMilestone { id }
        }
      }
    }
  }
}
"""


def gql(query: str, variables: dict) -> dict:
    key = os.environ.get("LINEAR_API_KEY")
    if not key:
        sys.exit("LINEAR_API_KEY is not set.")
    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps({"query": query, "variables": variables}).encode(),
        headers={"Content-Type": "application/json", "Authorization": key},
    )
    try:
        with urllib.request.urlopen(req) as resp:
            body = json.load(resp)
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code} from Linear: {e.read().decode()[:400]}")
    if "errors" in body:
        sys.exit("Linear API error: " + json.dumps(body["errors"], indent=2)[:800])
    return body["data"]


def story_number(identifier_title: str) -> int:
    """Sort key from the PM-N prefix, so PM-10 follows PM-9 rather than PM-1."""
    m = re.match(r"PM-(\d+)", identifier_title)
    return int(m.group(1)) if m else 9999


def hours(description: str) -> float:
    m = re.search(r"Estimate:\s*(\d+(?:\.\d+)?)\s*(h|m)\b", description or "")
    if not m:
        return 0.0
    n = float(m.group(1))
    return n / 60 if m.group(2) == "m" else n


def fmt_hours(total: float) -> str:
    h, mins = int(total), round((total - int(total)) * 60)
    return f"{h}h {mins}m" if mins else f"{h}h"


def render(project: dict) -> str:
    issues = project["issues"]["nodes"]
    miles = sorted(project["projectMilestones"]["nodes"], key=lambda m: m["sortOrder"])
    by_ms: dict = {m["id"]: [] for m in miles}
    orphans = []
    for i in issues:
        ms = (i["projectMilestone"] or {}).get("id")
        if ms in by_ms:
            by_ms[ms].append(i)
        else:
            orphans.append(i)

    total = sum(hours(i["description"]) for i in issues)
    done = sum(1 for i in issues if i["state"]["type"] == "completed")

    out = [
        "# Practice Memory: Phase 1 stories",
        "",
        "<!-- GENERATED FILE. Do not edit by hand. -->",
        "",
        f"Generated from Linear by `tools/export_from_linear.py`. The **{project['name']}**",
        "project in Linear (team ARU) is the source of truth for the plan. See D-21.",
        "",
        project["description"],
        "",
        (
            f"{len(issues)} stories, {fmt_hours(total)}. {done} done. "
            "Sliced vertically so each one leaves something that works."
        ),
        "",
        "---",
        "",
    ]

    for m in miles:
        rows = sorted(by_ms[m["id"]], key=lambda i: story_number(i["title"]))
        sub = sum(hours(i["description"]) for i in rows)
        out += [f"## {m['name']}", ""]
        if m["description"]:
            out += [m["description"], ""]
        out += [f"*{len(rows)} stories, {fmt_hours(sub)}.*", ""]
        for i in rows:
            state = i["state"]["name"]
            mark = " ✅" if i["state"]["type"] == "completed" else ""
            out += [
                f"### {i['title']}{mark}",
                "",
                (
                    f"[{i['identifier']}]({i['url']}) · "
                    f"{PRIORITY.get(i['priority'], '?')} · {state}"
                ),
                "",
                (i["description"] or "").strip(),
                "",
            ]

    if orphans:
        out += ["## Not on a milestone", ""]
        for i in sorted(orphans, key=lambda i: story_number(i["title"])):
            out += [f"- [{i['identifier']}]({i['url']}) {i['title']}"]
        out += [""]

    return "\n".join(out).rstrip() + "\n"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument(
        "--check",
        action="store_true",
        help="Exit non-zero if the file is stale. Writes nothing.",
    )
    ap.add_argument("--out", default=OUT)
    args = ap.parse_args()

    nodes = gql(QUERY, {"name": PROJECT})["projects"]["nodes"]
    if not nodes:
        sys.exit(f"No Linear project named {PROJECT!r}.")
    text = render(nodes[0])

    if args.check:
        try:
            with open(args.out, encoding="utf-8") as f:
                current = f.read()
        except FileNotFoundError:
            current = ""
        if current != text:
            sys.exit(f"{args.out} is stale. Run: python3 {sys.argv[0]}")
        print(f"{args.out} is up to date.")
        return

    with open(args.out, "w", encoding="utf-8") as f:
        f.write(text)
    print(f"wrote {args.out} ({len(text.splitlines())} lines)")


if __name__ == "__main__":
    main()
