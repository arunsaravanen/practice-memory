# Worked example: one lesson captured, one question answered

> **Real, not synthetic.** Every field below is taken from FN0001006 and FN0001001,
> two notes actually in the corpus. The previous version of this document was an
> invented CMDB story about a module this team does not own (D-43).

---

## 1. Capture: four sentences become a record

The contributor never sees a 24 field form (D-08, D-09). They talk, Claude asks for
what is missing, and `draft_field_note` writes it.

> **Contributor:** We built a flow for manager update. Whenever a manager changes
> for a journey, it should update the HR lifecycle onboarding case as well as the
> journey case. We built it in HR Enterprise scope. It got the HR profile details
> but couldn't update the journey record. We gave restricted caller access and did
> ACLs, nothing worked. We created the flow in the Journey Designer scope instead
> and everything worked.
>
> **Claude:** Two things before I save. Where did this surface, during build or
> later? And who takes the call on this in six months?
>
> **Contributor:** During build. Me.
>
> **Claude:** Saved as **FN0001006**, state Draft. A curator publishes it before
> anyone can find it in a search.

**Ninety seconds.** The two questions are the value: neither the phase gap nor the
named person can be inferred from the text.

---

## 2. What got stored

| Field | Value |
|---|---|
| **number** | FN0001006 |
| **title** | A flow in HR Enterprise scope could read HR profile data but could not update Journey records |
| **type** | Problem-Solution |
| **state** | Draft, until a curator publishes |
| **module** | HRSD |
| **symptom** | The flow read HR profile data successfully but failed to update the associated journey record |
| **constraint** | Restricted caller access and ACLs did not unlock it. The scope a flow runs in governs what it can write, and no cross-scope grant from HR Enterprise made the Journey record writable. |
| **what_we_tried** | Restricted caller access, then ACLs. Neither made the Journey record writable from HR Enterprise scope. |
| **resolution** | Build the flow in the Journey Designer scope, the scope that owns the record being written. |
| **do_differently** | Choose a flow's scope by what it needs to write, not by where the triggering data lives. If cross-scope access is not working after restricted caller access and ACLs, the answer is usually the wrong scope, not a missing grant. |
| **origin_phase** | Build / Config |
| **detected_phase** | Build / Config |
| **failure_category** | Architecture / Design |
| **ask_me_about** | arun.saravanen |

**`constraint` and `what_we_tried` are the fields that make this reusable.** Without
them the note reads as "put the flow in the right scope", and the next reader spends
the same two days on restricted caller access before reaching the same conclusion.

---

## 3. The question, months later

Someone on a different HR build types into Claude:

> "My flow can read HR profile data but silently fails to update the journey record.
> I've tried restricted caller access. What am I missing?"

### 3a. What the server does

```
tool: list_taxonomy          # first, always: without it the model invents facets
tool: search_field_notes
args: { "query": "flow update journey record scope", "module": "HRSD" }
```

### 3b. What comes back

Compact records, not full text. Eight of these fit in a reply; eight full narratives
do not.

```json
[
  {
    "number": "FN0001006",
    "title": "A flow in HR Enterprise scope could read HR profile data but could not update Journey records",
    "symptom": "The flow read HR profile data successfully but failed to update the associated journey record",
    "constraint": "Restricted caller access and ACLs did not unlock it. The scope a flow runs in governs what it can write...",
    "resolution_summary": "Build the flow in the Journey Designer scope, the scope that owns the record being written.",
    "type": "Problem-Solution",
    "module": ["HRSD"],
    "origin_phase": "Build / Config",
    "detected_phase": "Build / Config",
    "ask_me_about": ["arun.saravanen"],
    "recurrence_count": 0,
    "url": "https://<instance>/x_snc_pmem_field_note.do?sys_id=..."
  }
]
```

One row is also written to `x_snc_pmem_question_log`, server side, whether or not
the question was answered. Nothing is asked of the model to make that happen.

### 3c. What Claude answers

> You are not missing a grant. The scope is wrong.
>
> **The failure:** a flow in HR Enterprise scope can read HR profile data but cannot
> write Journey records. The scope a flow runs in governs what it can write, and no
> cross-scope grant changes that.
>
> **Do not keep going on restricted caller access.** That was tried, along with ACLs,
> and neither worked.
>
> **What worked:** rebuild the flow in the Journey Designer scope, the scope that
> owns the record being written. The rule to carry forward is to choose a flow's
> scope by what it needs to *write*, not by where the triggering data lives.
>
> **Ask arun.saravanen.** He hit this during build.
>
> Source: FN0001006.

---

## 4. And a related one

`find_expert("HR scope")` also surfaces **FN0001001**: Journey artifacts cannot be
moved between HR LE and HR Enterprise scope, so phase two had to be rebuilt by hand.

Different symptom, same root cause: **an HR scope boundary decided by where the work
started rather than by where the data lives.** Two notes, one wall, and neither retro
would have produced either.

That pairing is what `recurrence_count` exists to count, and what makes "this has
bitten us twice" an answer no single retro can give.

---

## 5. What this proves about the design

| Design decision | What you can see it doing here |
|---|---|
| Note is atomic, session is context | The answer used one note, not a whole meeting |
| `constraint` is required | It is what stops the reader repeating restricted caller access |
| `what_we_tried` is kept | The abandoned approaches are half the value |
| `origin_phase` vs `detected_phase` | Made and found in Build here; on FN0001003 it is Build then UAT, and that gap is the lesson |
| `ask_me_about` | The named person is the highest-value part of the answer |
| Question log | Even a good answer leaves a row showing what people ask |
| Faceted retrieval, no embeddings | module plus a few words narrowed the corpus with no vector index |
| Draft by default | Nothing reaches a search until a human publishes it |
