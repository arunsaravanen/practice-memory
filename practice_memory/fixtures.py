"""Offline field notes, shaped exactly like the live ones.

Kept behind the same interface as the live source so the eval harness (PM-15) can
score retrieval with no network and no instance.

This is a real note from the corpus (FN0001003), not an invented one. A synthetic
fixture drifts from what the system actually returns, and the CMDB story that used
to live here described a module this team does not own (D-43).

Chosen because its origin and detected phases differ (Build, then UAT), which is
what lets a test prove `lifecycle_phase` matches on either column. A note whose
phases are the same cannot exercise that.
"""

FIELD_NOTES: list[dict] = [
    {
        "number": "FN0001003",
        "title": (
            "Record producer date validation passed or failed depending on the "
            "submitter's timezone"
        ),
        "symptom": (
            "The same record producer submission was accepted or rejected "
            "depending on who submitted it and when"
        ),
        "constraint": (
            "A client script runs in the user's browser timezone and the server "
            "evaluates in its own. There is no way to make the two agree from the "
            "client. Client scripts also do not run at all for records arriving via "
            "integration, import set or mobile."
        ),
        "resolution_summary": (
            "Move date comparison and validation server side into a business rule "
            "or data policy. Keep client script validation only as immediate UX "
            "feedback, never as the rule itself."
        ),
        "type": "Problem-Solution",
        "module": ["Platform Core"],
        "origin_phase": "Build / Config",
        "detected_phase": "Test / UAT",
        "release_family": [],
        "impact_band": "",
        "ask_me_about": ["arun.saravanen"],
        "recurrence_count": 0,
        "url": (
            "https://example.service-now.com/x_snc_pmem_field_note.do"
            "?sys_id=ab6cb8f00f8f43105c5677d800d1b289"
        ),
    }
]
