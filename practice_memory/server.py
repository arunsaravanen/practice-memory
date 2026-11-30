"""MCP wrapper. Thin by design: it adapts, it never decides.

Design invariant 7. Every tool here is a few lines that call into core and return
the result. Retrieval logic belongs in core.py, where the eval harness and any
future export job can reach it without going through MCP.

Run directly:      python -m practice_memory.server
Registered:        see .mcp.json
"""

from mcp.server import MCPServer

from practice_memory import core

# The curator reject list, moved from a weekly cleanup pass to the front door
# (PM-17). It has to reach the model in two places: the tool description, which
# every caller sees, and the capture prompt, which only clients supporting
# prompts show. One string, so the two cannot drift apart.
QUALITY_BAR = (
    "Five fields are required. Ask for anything missing rather than inventing "
    "it:\n"
    "- title: the symptom, not a category. 'Journey flow could not write to the "
    "Journey table', not 'HR scope issues'\n"
    "- narrative: their own three or four sentences, kept verbatim. A stranger "
    "must be able to follow what happened in 30 seconds\n"
    "- constraint: what stopped the obvious fix. A note without this cannot "
    "help the next reader, who will just ask why you did not do the obvious "
    "thing\n"
    "- module: exactly one value from list_taxonomy\n"
    "- ask_me_about: who takes the call in six months, written first.last. "
    "Default to the person you are talking to and confirm it; never invent a "
    "name\n\n"
    "Refuse platitudes. 'Communication could be better' is not a lesson, and a "
    "do_differently that any project on earth could have written is not an "
    "action: it has to name the specific thing to do instead. If they describe "
    "several separate lessons, save several notes. One lesson per record, or "
    "none of them can be found on its own."
)

mcp = MCPServer(
    name="practice-memory",
    version="0.5.0",
    instructions=(
        "Delivery knowledge for a ServiceNow practice. Call list_taxonomy FIRST "
        "and filter using only the values it returns. Every answer must cite the "
        "field note numbers it came from and name a person to ask. If no note "
        "covers the question, say so plainly rather than guessing: an honest "
        "'we have nothing on this' is a correct answer and a confident wrong one "
        "loses the practice permanently."
    ),
)


@mcp.tool(
    description=(
        "List every valid facet value: modules, lifecycle phases, failure "
        "categories, integration types, release families, types and impact bands. "
        "CALL THIS BEFORE search_field_notes. Filtering with an invented value "
        "returns nothing and makes the corpus look empty when it is not."
    )
)
def list_taxonomy() -> dict:
    """Valid values for every searchable facet."""
    return core.list_taxonomy()


@mcp.tool(
    description=(
        "Search delivery field notes: lessons from past ServiceNow projects. "
        "Returns compact records with the symptom, the constraint that ruled out "
        "the obvious fix, what actually worked, and who to ask. Facets narrow "
        "hard, so prefer them over a broad query: use values from list_taxonomy. "
        "lifecycle_phase matches notes that either originated OR were detected in "
        "that phase. Results are ordered by how often the problem has recurred. "
        "Cite the note numbers. If nothing is returned, say no note covers it "
        "rather than answering from general knowledge."
    )
)
def search_field_notes(
    query: str,
    module: str | None = None,
    lifecycle_phase: str | None = None,
    failure_category: str | None = None,
    integration_type: str | None = None,
    release_family: str | None = None,
    client: str | None = None,
    limit: int = 8,
) -> list[dict]:
    """Find published field notes relevant to a question."""
    return core.search_field_notes(
        query,
        module=module,
        lifecycle_phase=lifecycle_phase,
        failure_category=failure_category,
        integration_type=integration_type,
        release_family=release_family,
        client=client,
        limit=limit,
    )


@mcp.tool(
    description=(
        "Get the full field note for a number such as FN0001042: the verbatim "
        "narrative, what was tried and failed, what to do differently, and any "
        "reusable asset. Call this after search_field_notes when one record looks "
        "like the answer and you need the detail behind the summary. Returns null "
        "if no published note has that number."
    )
)
def get_field_note(number: str) -> dict | None:
    """Full record for one field note."""
    return core.get_field_note(number)


@mcp.tool(
    description=(
        "Find who to ask about a topic. Ranks people by how often they are named "
        "as the person to ask, and returns the note numbers naming each one so the "
        "reader can check before interrupting anyone. Use this when the question "
        "is 'who knows about X', or alongside search results, because a name is "
        "often more useful than any paragraph. Returns an empty list when nobody "
        "in the corpus covers the topic; say so rather than guessing at a name."
    )
)
def find_expert(
    topic: str = "",
    module: str | None = None,
    failure_category: str | None = None,
    limit: int = 5,
) -> list[dict]:
    """People ranked by how often they are named as the person to ask."""
    return core.find_expert(
        topic, module=module, failure_category=failure_category, limit=limit
    )


@mcp.tool(
    description=(
        "Save a delivery lesson as a Draft field note. Use this when someone wants "
        "to record something they learned, not to answer a question.\n\n"
        + QUALITY_BAR
        + "\n\nShow the drafted record and get confirmation before calling this. "
        "It saves as Draft and a curator publishes it, so nothing you save here is "
        "immediately visible to colleagues."
    )
)
def draft_field_note(
    title: str,
    narrative: str,
    constraint: str,
    module: str,
    ask_me_about: str,
    symptom: str = "",
    resolution: str = "",
    do_differently: str = "",
    what_we_tried: str = "",
    type: str = "",
    origin_phase: str = "",
    detected_phase: str = "",
    failure_category: str = "",
    integration_type: str = "",
    release_family: str = "",
    impact_band: str = "",
    client: str = "",
    reusable_asset_link: str = "",
) -> dict:
    """Create a Draft field note and return its number and link."""
    try:
        return core.draft_field_note(
            title=title,
            narrative=narrative,
            constraint=constraint,
            module=module,
            ask_me_about=ask_me_about,
            symptom=symptom,
            resolution=resolution,
            do_differently=do_differently,
            what_we_tried=what_we_tried,
            type=type,
            origin_phase=origin_phase,
            detected_phase=detected_phase,
            failure_category=failure_category,
            integration_type=integration_type,
            release_family=release_family,
            impact_band=impact_band,
            client=client,
            reusable_asset_link=reusable_asset_link,
        )
    except core.DraftRejected as exc:
        # A refusal the model can act on beats a stack trace it cannot.
        return {"saved": False, "reason": str(exc)}


@mcp.prompt(
    name="capture_field_note",
    title="Capture a delivery lesson",
    description=(
        "Guided capture for one delivery lesson: interviews for the three or four "
        "sentences and fills the rest. Arrives with the connector, so it works "
        "with no Skill installed."
    ),
)
def capture_field_note(lesson: str = "") -> str:
    """The guided flow, for clients that surface prompts.

    PM-18's Skill is a richer version of this conversation. This one is the
    floor: it ships inside the connector, so it reaches everyone the connector
    reaches whatever the answer to PM-19 turns out to be.
    """
    opening = (
        f'They have already said:\n\n"{lesson}"\n\n'
        if lesson.strip()
        else (
            "Ask what they learned. Three or four sentences in their own words: "
            "what happened, why the obvious fix did not work, what they did "
            "instead.\n\n"
        )
    )
    return (
        "You are capturing one delivery lesson for the practice memory corpus.\n\n"
        + opening
        + "Draft the note from what they gave you. Infer every field you can and "
        "leave a field empty rather than guessing at it. Then ask only for what "
        "is still missing, at most two questions: almost always the two nobody "
        "can infer are the constraint and the named person.\n\n"
        + QUALITY_BAR
        + "\n\nShow the draft for confirmation, then call draft_field_note. Two "
        "minutes of their time is the whole budget. If it takes longer, the "
        "design has failed."
    )


def main() -> None:
    mcp.run(transport="stdio")


if __name__ == "__main__":
    main()
