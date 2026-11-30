"""Retrieval core. Plain functions, no MCP anywhere in this file.

Design invariant 7: the same functions must be callable by an export job, a
ServiceNow script, or the eval harness without change. MCP is a thin wrapper over
this, never the other way round.

One signature serves every target. Which data source answers is configuration
(PM-9), so pointing at the practice instance is a config change, not a code change.
"""

import datetime
import json
import logging
import math
import re

from practice_memory import config, fixtures, servicenow, taxonomy

_log = logging.getLogger(__name__)

TABLE = "x_snc_pmem_field_note"
QUESTION_LOG = "x_snc_pmem_question_log"

# Only what the compact record needs. Pulling the whole row would drag `narrative`
# and `what_we_tried` into every search result, and the answer contract is
# deliberately compact: full text is what get_field_note() is for.
_LIVE_FIELDS = [
    "number",
    "title",
    "symptom",
    "constraint",
    "resolution",
    "type",
    "module",
    "origin_phase",
    "detected_phase",
    "release_family",
    "impact_band",
    "ask_me_about",
    "recurrence_count",
    "sys_id",
]


# Choice label maps, keyed by instance. Fetched once per process: the taxonomy is
# frozen for phase 1 (D-32), so it cannot drift underneath a running server.
# Facets the model may filter on, mapped to how each is queried on the instance.
# `lifecycle_phase` deliberately spans two columns: a lesson made in Design and
# paid for in Hypercare is relevant to someone asking about either (D-07).
_FACETS: dict[str, tuple] = {
    "module": ("module.name", None),
    "lifecycle_phase": (("origin_phase", "detected_phase"), "origin_phase"),
    "failure_category": ("failure_category", "failure_category"),
    "integration_type": ("integration_type", "integration_type"),
    "release_family": ("release_family", "release_family"),
    "type": ("type", "type"),
    "client": ("client", None),
}


# Characters that mean something to the encoded-query parser. A facet value
# carrying any of them can change the shape of the query rather than filter it.
_QUERY_METACHARACTERS = "^=,!<>"


class FacetRejected(ValueError):
    """A facet value was refused before it reached the query. User-facing."""


def _safe_facet(name: str, value: str) -> str:
    """Refuse a facet value that could rewrite the query instead of narrowing it.

    `_query_words` has always stripped `^` and `,` from the question text, so the
    injection surface was known; the facet loop applied nothing. Verified against
    the instance: `client="Acme^ORnumber=FN0001001"` returns FN0001001 even though
    no note has that client (D-70).

    The curator gate survives regardless, because `state=published` is emitted
    first and `^OR` binds only to the condition before it. So this is a
    correctness fix, not a security one, and saying which matters.
    """
    bad = [c for c in _QUERY_METACHARACTERS if c in value]
    if bad:
        raise FacetRejected(
            f"{name}={value!r} contains {''.join(bad)!r}, which the query parser "
            "reads as syntax. Filter on a plain value from list_taxonomy."
        )
    return value


def _stored_value(column: str | None, given: str) -> str:
    """Accept a label or a stored value and return what the database holds.

    list_taxonomy hands the model labels ('Discovery / Design'), but the column
    stores 'design'. Accepting either is deliberate: a model that filters with the
    exact string it was just given must not silently get zero results, which is
    the very failure list_taxonomy exists to prevent.
    """
    if not column:
        return given
    choices = taxonomy.CHOICES.get(column, {})
    if given in choices:
        return given
    for value, label in choices.items():
        if label.lower() == given.strip().lower():
            return value
    return given


def _as_list(value: str | None) -> list[str]:
    """Comma-separated instance values become a list.

    The compact shape carries `module`, `release_family` and `ask_me_about` as
    lists because a lesson can span two modules and two releases (see
    worked-example.md). `module` is currently a single reference on the table, so
    this yields one element. Making the column multi-valued later changes the
    data, not this contract.
    """
    if not value:
        return []
    return [part.strip() for part in str(value).split(",") if part.strip()]


def _to_compact(row: dict, instance: str, labels: dict | None = None) -> dict:
    """Map one instance row into the compact record the answer contract expects.

    Choice columns are turned into the labels a reader should see: 'design'
    becomes 'Discovery / Design'. The map comes from the generated taxonomy rather
    than the instance, because `sys_choice` is 403 for this account and because
    fixture mode has no instance to ask (D-33).
    """
    labels = taxonomy.CHOICES if labels is None else labels

    def label(column: str) -> str:
        raw = row.get(column) or ""
        return labels.get(column, {}).get(raw, raw)

    sys_id = row.get("sys_id", "")
    return {
        "number": row.get("number") or "",
        "title": row.get("title") or "",
        "symptom": row.get("symptom") or "",
        "constraint": row.get("constraint") or "",
        # The column is `resolution`; the contract calls it `resolution_summary`.
        "resolution_summary": row.get("resolution") or "",
        "type": label("type"),
        "module": _as_list(row.get("module")),
        "origin_phase": label("origin_phase"),
        "detected_phase": label("detected_phase"),
        "release_family": _as_list(row.get("release_family")),
        "impact_band": label("impact_band"),
        "ask_me_about": _as_list(row.get("ask_me_about")),
        "recurrence_count": int(row.get("recurrence_count") or 0),
        "url": f"https://{instance}/{TABLE}.do?sys_id={sys_id}",
    }


def _utc_now() -> str:
    """Now, in the format the Table API accepts for a glide_date_time.

    UTC on purpose. ServiceNow stores date-times in UTC and renders them in the
    reader's timezone, so sending local time would shift every row by the offset
    of whichever machine happened to run the server. FN0001003 is the note about
    exactly that class of bug.
    """
    return datetime.datetime.now(datetime.UTC).strftime("%Y-%m-%d %H:%M:%S")


def _log_question(cfg, query: str, facets: dict, count: int) -> None:
    """Record one question. Never raises.

    Invariant 5: every query is logged, answered or not, and the unanswered ones
    become the prioritised content backlog. That loop is what makes the corpus
    grow toward real demand instead of growing randomly and stalling.

    Server side on purpose, not a tool the model can choose to call. A model that
    can decide not to log will eventually not log, and the gaps it fails to record
    are exactly the ones worth knowing about.

    Swallows every failure by design. A retrieval tool that returns nothing
    because its telemetry write timed out has traded the user's answer for a
    metric, which is the wrong way round.
    """
    if not cfg.is_live:
        return
    try:
        servicenow.create_record(
            cfg.instance,
            cfg.user,
            cfg.password,
            QUESTION_LOG,
            {
                "question_text": (query or "").strip() or "(no query text)",
                "facets_used": json.dumps(facets, sort_keys=True) if facets else "",
                "results_returned": count,
                # Provisional. Zero results is definitely unanswered; a non-zero
                # count is only probably answered, since eight records the model
                # could not use is still a gap. Correcting that needs the model's
                # own assessment, which nothing writes back yet. See D-39.
                "answered": "true" if count else "false",
                # Deliberately empty: the server authenticates as one account, so
                # anything it wrote here would name pmem.mcp forever (D-30).
                "asked_by": "",
                # `sys_created_on` records this too, but that is platform
                # telemetry: it moves if a row is ever re-imported and it is not
                # the field the form, the list or the hint point at. Leaving the
                # domain column empty made it decorative and put a permanently
                # blank first column on the list (D-65).
                "asked_at": _utc_now(),
            },
        )
    except (servicenow.ServiceNowError, OSError, ValueError) as exc:
        # The user's answer must survive a broken log, but a log that fails
        # silently is a log nobody knows is broken. Warn on stderr, which is where
        # the MCP client collects server output; stdout is the protocol channel and
        # writing there would corrupt the session.
        _log.warning("question log write failed, continuing: %s", exc)


def list_taxonomy() -> dict:
    """Valid values for every facet, so the model filters with real ones.

    Not optional, and not a nicety. Without it a model invents filter values,
    gets zero results, and tells the user the corpus is empty. That is the most
    common way a working retrieval server still fails in practice.

    Served from the generated taxonomy, so it answers identically in fixture and
    live mode and needs no instance call.
    """
    return {
        "module": taxonomy.MODULES,
        "lifecycle_phase": sorted(taxonomy.CHOICES.get("origin_phase", {}).values()),
        "failure_category": sorted(
            taxonomy.CHOICES.get("failure_category", {}).values()
        ),
        "integration_type": sorted(
            taxonomy.CHOICES.get("integration_type", {}).values()
        ),
        "release_family": sorted(taxonomy.CHOICES.get("release_family", {}).values()),
        "type": sorted(taxonomy.CHOICES.get("type", {}).values()),
        "impact_band": sorted(taxonomy.CHOICES.get("impact_band", {}).values()),
    }


# Fields the question text is matched against. Deliberately not `narrative`:
# that is raw human input, and matching it surfaces notes on turn of phrase
# rather than substance. These four are the ones written to be read by a stranger.
# How many candidate rows a search may pull before ranking. The old cap was
# max(limit*5, 40), which at 33 notes fetched the whole corpus and hid a defect
# that only appears at the 200 to 600 records D-05 designs for: the page was
# ordered by `recurrence_count`, so a question matching 200 notes only ever saw
# the 40 most-recurring, and the best match was invisible whenever it was new.
# `matchable` was then computed over that truncated page, so a word present only
# in note 41 was judged absent and the relevance floor dropped (D-72).
#
# Fetch everything that matches instead. 600 compact rows is well under a
# megabyte, and ranking 600 in Python is microseconds. The ceiling exists only so
# a pathological query cannot pull an unbounded set.
# The two knobs, swept jointly against the golden set on the 33 note corpus.
#
# _COVERAGE: how much of a question's weight must be carried by words the corpus
# actually contains before we answer at all. "Do we hold this subject?"
# _SHARE: of the weight that IS reachable, how much one note must carry.
# "Which note answers it?"
#
# They are separate because they fail in opposite directions, and conflating them
# is what produced every abstention bug this week. Applying the floor to the raw
# total, absent words included, took direct lookup from 100 to 62 percent, because
# a question always contains words the author never wrote.
#
# Re-swept after D-74 fixed facet fetching and plural folding, because both change
# which words are reachable and therefore what the weights mean.
#
#   cov  share   exact   abst  direct  synth  facet  expert
#   0.35  0.55    0.644   0.45    1.00   0.43   0.83    1.00
#   0.40  0.55    0.689   0.60    1.00   0.43   0.83    0.75   <- chosen
#   0.45  0.55    0.644   0.60    1.00   0.43   0.50    0.75
#   0.50  0.55    0.667   0.65    1.00   0.43   0.50    0.75
#
# 0.40 over 0.50 is one question each way: it loses N08, an adversarial negative,
# and gains facet Q18 and Q19. The trade is deliberate and asymmetric.
# **Retrieval over-returning is recoverable; under-returning is not.** The answer
# layer declines 83 percent of adversarial cases after retrieval hands it
# plausible notes, so a false positive there is caught downstream. It cannot cite
# a note it never received, so a facet miss is final. That is the 25 versus 95
# split used as a design rule rather than read as a curiosity.
#
# **This is at the resolution limit of a 45 question set.** Every choice above is
# one or two questions wide, so further tuning would fit the test rather than the
# system. More questions before more sweeping.
#
# 0.55 replaces D-47's 0.6. That number was swept for a count of WORDS; weighting
# changed the unit, and keeping it cost Q02, whose one relevant note carried 12.9
# of the 13.9 weight the old figure demanded.
_COVERAGE = 0.40
_SHARE = 0.55

_CANDIDATE_CEILING = 1000

# The model supplies `limit`. Clamped because it reaches the Table API, and
# because limit=0 used to return nothing and file the question as an unanswered
# gap, injecting a false entry into the content backlog invariant 5 keeps.
_MAX_RESULTS = 50

_TEXT_FIELDS = ("title", "symptom", "constraint", "resolution")
# The same four as they are named on the instance row, before _to_compact
# renames `resolution` to `resolution_summary`.
_TEXT_FIELDS_RAW = ("title", "symptom", "constraint", "resolution")


# Words too common to narrow anything. Matching them wastes a whole AND group and
# lets an unrelated note through on "the".
# Words that carry no retrieval signal: English function words plus the
# scaffolding people wrap around a real question. Matching them wastes a slot
# and inflates the relevance floor, which is what made every synthesis question
# unanswerable: 'What have we learned about HR scope boundaries' counted four
# words when only 'scope' could ever match anything.
_STOPWORDS = frozenset(
    [
        # Two-letter function words. They only became reachable when the
        # length gate dropped to let HR, EC, CM and LE through, so they are
        # carried here rather than by a rule that cannot tell an acronym
        # from a pronoun (D-70).
        "if",
        "so",
        "up",
        "no",
        "he",
        "my",
        "me",
        "us",
        "a",
        "about",
        "an",
        "and",
        "any",
        "anything",
        "approach",
        "are",
        "around",
        "as",
        "at",
        "be",
        "been",
        "before",
        "bitten",
        "but",
        "by",
        "can",
        "caught",
        "did",
        "do",
        "does",
        "for",
        "from",
        "get",
        "give",
        "go",
        "going",
        "gone",
        "got",
        "had",
        "has",
        "have",
        "help",
        "hit",
        "hitting",
        "how",
        "i",
        "in",
        "is",
        "issue",
        "issues",
        "it",
        "its",
        "keep",
        "know",
        "learn",
        "learned",
        "lesson",
        "lessons",
        "long",
        "look",
        "made",
        "make",
        "many",
        "much",
        "need",
        "not",
        "of",
        "on",
        "one",
        "only",
        "or",
        "other",
        "our",
        "over",
        "problem",
        "problems",
        "should",
        "some",
        "take",
        "tell",
        "than",
        "that",
        "the",
        "their",
        "them",
        "then",
        "there",
        "these",
        "they",
        "thing",
        "things",
        "this",
        "to",
        "too",
        "use",
        "used",
        "using",
        "want",
        "was",
        "way",
        "we",
        "well",
        "went",
        "were",
        "what",
        "when",
        "where",
        "which",
        "who",
        "why",
        "will",
        "with",
        "work",
        "works",
        "wrong",
        "you",
        "your",
    ]
)


def _singular(word: str) -> str:
    """Fold an obvious plural onto its singular, so the reader and the author agree.

    `_matches` anchors at the start of a word, so a corpus word `timezone` is
    found by the query word `timezone` and also finds "timezones". It does not
    work in reverse: the reader types "timezones" and `\btimezones` cannot match
    "timezone". `_doc_frequency` then counts exact tokens, marks the plural
    absent, and the coverage test declines a question the corpus can answer.
    Measured: "What mistakes have we made around timezones and dates?" scored
    coverage 0.00 with all three content words absent, while the corpus holds
    "mistake", "timezone" and "date" (D-74).

    Deliberately not a stemmer. No `-ing`, no `-ed`, no `-ies`. Over-stemming
    merges terms that mean different things and trades a visible bug for a subtler
    one, and every rule here has to be defensible to somebody reading a wrong
    result six months from now. `ss` is excluded so "access" and "class" survive,
    and three characters is the floor so "gas" and "was" are left alone.
    """
    # Drop `es` only after a sibilant, where the singular genuinely lacks it:
    # boxes -> box, matches -> match. Applying it generally gives dates -> dat and
    # notes -> not, which is worse than doing nothing.
    if len(word) > 4 and word.endswith(("ches", "shes", "xes", "zes", "ses")):
        return word[:-2]
    if len(word) > 3 and word.endswith("s") and not word.endswith("ss"):
        return word[:-1]
    return word


def _query_words(query: str) -> list[str]:
    """Significant words from a question, in order, capped.

    Punctuation is stripped, which is not cosmetic: "delivery?" never matches
    "delivery" in a LIKE, so a trailing question mark silently removed a real word
    from every question that ended in one, while still counting toward the
    relevance floor.

    Two-letter tokens are KEPT, and in this domain that is the difference between
    a question and a shrug. "HR LE scope" used to reduce to `['scope']`, throwing
    away both subjects and leaving the one generic word that produced most of the
    false positives in the PM-24 shakedown. `HR`, `EC`, `CM` and `LE` are all
    module names here. The two-letter function words that would otherwise leak in
    are carried by the stopword list instead, which is where that judgement
    belongs (D-70).
    """
    raw = (query or "").replace("^", " ").replace(",", " ")
    words = []
    for token in raw.lower().split():
        word = token.strip(".,?!:;\"'()[]")
        if len(word) > 1 and word not in _STOPWORDS:
            words.append(_singular(word))
    return words[:8]


def _text_clause(query: str) -> str:
    """Match ANY significant word across the fields that carry meaning.

    ORs rather than ANDs, and that is a correction. The first version required
    every word to appear, which is fine for a two word query and fatal for a real
    question: "Date validation on a record producer behaves differently for
    different users" ANDs six words, each of which matches a note, and no note
    matches all six. The baseline scored 0% on synthesis and facet questions
    because of it (D-47).

    Recall comes from the OR; precision comes from `_rank`, which counts how many
    query words each returned note actually matched. Fetching a wider set and
    ranking in Python is affordable at 200 to 600 records and is exactly the
    trade D-05 assumes: facets and cheap matching narrow, judgement happens after.
    """
    words = _query_words(query)
    if not words:
        return ""
    parts = [f"{field}LIKE{word}" for word in words for field in _TEXT_FIELDS]
    return "^OR".join(parts)


def _min_matches(word_count: int) -> int:
    """How many query words a note must match to count as relevant at all.

    Abstention needs a floor, not just an order. With a permissive OR clause
    "How do we configure major incident management?" matches any note containing
    "management", and returning it is the confident wrong answer that section 9
    says loses the practice permanently. Ranking alone cannot fix that: something
    is always top of the list.

    One or two word queries need every word, since there is nothing to spare.
    Longer questions require 60 percent.

    That number was chosen by measurement, not intuition. Sweeping it against the
    golden set showed a direct trade: 0.4 gave 60% recall and 20% abstention
    correctness, 0.6 gave 50% recall and 80%. Invariant 4 makes abstention the
    one thing that must be right, so recall gives way. See D-47.
    """
    if word_count <= 2:
        return word_count
    return max(2, round(word_count * 0.6))


# Document frequency for the whole corpus, keyed by instance. Computed once per
# process, like the choice labels above: the corpus grows by a note or two a
# week, so weights drift slowly and a stale count is harmless. A missing entry
# means the word appears in NO note, which is the single most useful fact IDF
# gives us.
_DOC_FREQ: dict[str, dict[str, int]] = {}


def _doc_frequency(cfg) -> dict[str, int]:
    """How many notes contain each word, across the whole published corpus.

    The whole corpus, deliberately. D-49 rejected IDF computed over the candidate
    set and was right to: document frequency measured on the rows a query already
    returned is circular, since every candidate matched by construction. Corpus
    wide is the standard formulation and was never tried.

    Fixture mode uses the fixtures, so both branches weight the same way. An
    instance that cannot be read yields an empty map, and `_idf` then treats every
    word as equally rare, which is exactly today's behaviour. Degrading to the old
    ranking is the right failure: a weighting layer must not be able to take
    retrieval down with it.
    """
    key = cfg.instance or "fixtures"
    if key in _DOC_FREQ:
        return _DOC_FREQ[key]

    if not cfg.is_live:
        corpus = [_haystack(n) for n in fixtures.FIELD_NOTES]
    else:
        try:
            rows = servicenow.get_records(
                instance=cfg.instance,
                user=cfg.user,
                password=cfg.password,
                table=TABLE,
                query="state=published",
                fields=["title", "symptom", "constraint", "resolution"],
                limit=_CANDIDATE_CEILING,
            )
        except (servicenow.ServiceNowError, OSError, ValueError) as exc:
            _log.warning("document frequency unavailable, ranking unweighted: %s", exc)
            return {}
        corpus = [
            " ".join(str(r.get(f) or "") for f in _TEXT_FIELDS_RAW).lower()
            for r in rows
        ]

    freq: dict[str, int] = {}
    for text in corpus:
        # Folded the same way as the query side. If only one side normalised, the
        # index and the lookup would disagree and the fix would be worse than the bug.
        for word in {_singular(w) for w in re.findall(r"[a-z0-9][a-z0-9-]+", text)}:
            freq[word] = freq.get(word, 0) + 1
    freq["__corpus_size__"] = len(corpus)
    _DOC_FREQ[key] = freq
    return freq


def _idf(word: str, freq: dict[str, int]) -> float:
    """How much this word narrows the corpus. Absent words score highest.

    Smoothed IDF with a floor of 1: `1 + log((N + 1) / (df + 1))`. Real weights on
    the 33 note corpus: `hr` in 6 notes scores 2.6, `le` in 1 note scores 3.8, and
    a word in no note scores 4.5. So `le` outweighs `hr` and an absent subject
    outweighs everything, which is the whole point.

    The `1 +` is not decoration. Without it a word appearing in every document
    scores exactly 0, and on a one-document corpus EVERY word does, so the total
    weight is zero and the floor rejects everything. Fixtures are one note, so the
    degenerate case is not hypothetical here. A matched word must always be worth
    something; only its size should vary.

    An empty map means document frequency could not be computed, and every word
    scores 1.0, reproducing the unweighted behaviour exactly.
    """
    if not freq:
        return 1.0
    size = freq.get("__corpus_size__", 0)
    return 1 + math.log((size + 1) / (freq.get(word, 0) + 1))


def _matches(word: str, haystack: str) -> bool:
    """Does this query word occur in the text, as a word rather than inside one?

    Anchored at the start of a word only, never at the end. That keeps the
    behaviour retrieval depends on, `scope` finding "scopes" and "scoped", while
    dropping the matches that made a question look answered when it was not:
    `pro` inside "approving" and `word` inside "wording" gave a Contract
    Management Pro question three matches against a note about clause libraries,
    which was enough to name a person (D-68).

    Plain containment is cheap and wrong in the specific way that inflates
    confidence, which is the worst direction for invariant 4.
    """
    return re.search(rf"\b{re.escape(word)}", haystack) is not None


def _haystack(note: dict) -> str:
    return " ".join(
        str(note.get(f if f != "resolution" else "resolution_summary", ""))
        for f in _TEXT_FIELDS
    ).lower()


def _rank(notes: list[dict], query: str, faceted: bool = False, cfg=None) -> list[dict]:
    """Order by how many query words a note matched, then by recurrence.

    The OR clause is deliberately permissive, so this is where precision comes
    back. A note matching four words of the question outranks one matching a
    single common word, and "this has bitten us four times" still breaks ties.

    **The floor counts only words that appear somewhere in the results.** Asking
    "what have we learned about HR scope boundaries" yields two significant words,
    and nobody has ever written "boundaries", so requiring both demanded a word
    that cannot exist. Every synthesis question failed this way: they are asked in
    the reader's vocabulary, not the corpus's. Scoring against matchable words
    asks how much of the *answerable* question a note covers.

    `faceted` drops the floor entirely. A facet has already asserted the topic, so
    filtering again on wording double-narrows. Deciding that none of the returned
    notes actually answer the question is the model's job under the answer
    contract, not retrieval's (D-48).
    """
    words = _query_words(query)
    if not words:
        return notes

    haystacks = {id(n): _haystack(n) for n in notes}
    freq = _doc_frequency(cfg) if cfg is not None else {}
    weights = {w: _idf(w, freq) for w in set(words)}
    total = sum(weights[w] for w in set(words))

    def score(note: dict) -> tuple[float, int]:
        hay = haystacks[id(note)]
        return (
            sum(weights[w] for w in set(words) if _matches(w, hay)),
            int(note.get("recurrence_count") or 0),
        )

    # The floor is a share of the question's total weight, not a count of words.
    #
    # This is what replaces D-49's matchable-words trick, and it fixes the trick's
    # cost. D-49 discounted a word that matched nothing, so "LIP integration" lost
    # `lip` and quietly became "integration". Under weighting an absent word
    # carries the HIGHEST weight, because a word in no note is the most
    # discriminating term a question can contain. It is not noise to discard, it is
    # the finding: the corpus does not cover this.
    #
    # Worked example on the live corpus. "LIP integration": lip is absent so scores
    # 3.5, integration is in 3 notes so scores 2.4, total 5.9. A note matching only
    # integration reaches 41 percent and is dropped. "HR LE scope": hr 1.6, le 2.8,
    # scope 1.9. A note matching all three reaches 100 percent; one matching only
    # hr reaches 25 percent and is dropped, which is what N14 needed.
    #
    # 0.6 is D-47's swept figure, kept deliberately so the number that ships is the
    # number that was measured. What changed is the unit, from words to weight.
    if total <= 0:
        return []

    # TWO decisions, not one. Conflating them is what produced every abstention
    # bug this week, and weighting alone made it worse rather than better.
    #
    # 1. COVERAGE. How much of the question's weight is even reachable, meaning
    #    carried by words that appear somewhere in the corpus? "LIP integration"
    #    reaches 41 percent, because `lip` is absent and absent words weigh most.
    #    Below the coverage bar the corpus does not hold the subject and no amount
    #    of ranking will change that, so decline outright.
    #
    # 2. RELEVANCE, judged only over the reachable part. A question is asked in the
    #    reader's vocabulary and will always contain words the author never wrote:
    #    "boundaries", "pitfalls", "root cause". Scoring notes against weight they
    #    cannot possibly earn is the mistake that took direct lookup from 100 to 62
    #    percent when the floor was applied to the raw total.
    reachable = sum(w for word, w in weights.items() if freq.get(word, 0) > 0)
    if not faceted and freq and reachable / total < _COVERAGE:
        return []

    denominator = reachable if reachable > 0 else total
    share = 0.0 if faceted else _SHARE
    relevant = [n for n in notes if score(n)[0] / denominator >= share]
    return sorted(relevant, key=score, reverse=True)


def _encoded_query(facets: dict[str, str], query: str = "") -> str:
    """Build a ServiceNow encoded query from the question and facet values.

    Only Published notes are ever served: a draft is somebody thinking out loud
    and the curator gate exists for a reason.

    **The text clause is omitted when a facet is present.** D-48 says a facet has
    already asserted the topic, so the relevance floor drops. That was implemented
    in `_rank` alone, while this function kept narrowing by wording at the
    instance, and a floor cannot drop for a note that was never fetched. Measured:
    `type=Roadmap Signal` returns exactly its 3 notes on the facet alone and 0 once
    the LIKE clause is appended, because none of them contains the words "platform
    gaps out of box answer" (D-74). Ranking still orders by the question text; it
    just no longer decides membership.
    """
    parts = ["state=published"]
    if not facets:
        text = _text_clause(query)
        if text:
            parts.append(text)
    for name, given in facets.items():
        if not given or name not in _FACETS:
            continue
        column, choice_column = _FACETS[name]
        value = _stored_value(choice_column, given)
        if isinstance(column, tuple):
            # Either column matching: made in Design OR found in Hypercare.
            origin, detected = column
            parts.append(f"{origin}={value}^OR{detected}={value}")
        else:
            parts.append(f"{column}={value}")
    return "^".join(parts) + "^ORDERBYDESCrecurrence_count"


def _fixture_text_matches(note: dict, query: str) -> bool:
    """Same subject matching as the live path, so fixtures score the same system.

    `_matches`, not `in`. This line said "same as the live path" while using plain
    containment, so D-68's word-boundary fix landed on the live branch only and the
    regression test kept passing against a path production never takes (D-70).
    """
    words = _query_words(query)
    if not words:
        return True
    # ANY word, matching the live path. _rank applies the relevance floor.
    return any(_matches(word, _haystack(note)) for word in words)


def _fixture_matches(note: dict, facets: dict[str, str]) -> bool:
    """Apply the same facets to fixtures, comparing on labels."""
    for name, given in facets.items():
        if not given:
            continue
        wanted = given.strip().lower()
        if name == "module":
            if wanted not in [m.lower() for m in note.get("module", [])]:
                return False
        elif name == "lifecycle_phase":
            phases = {note.get("origin_phase", ""), note.get("detected_phase", "")}
            if wanted not in {p.lower() for p in phases}:
                return False
        elif name == "release_family":
            if wanted not in [r.lower() for r in note.get("release_family", [])]:
                return False
        elif name in ("failure_category", "type", "integration_type", "client") and (
            wanted != str(note.get(name, "")).lower()
        ):
            return False
    return True


def search_field_notes(
    query: str,
    module: str | None = None,
    lifecycle_phase: str | None = None,
    failure_category: str | None = None,
    integration_type: str | None = None,
    release_family: str | None = None,
    type: str | None = None,
    client: str | None = None,
    limit: int = 8,
    cfg=None,
    log: bool = True,
) -> list[dict]:
    """Return compact field notes matching a question and optional facets.

    `log=False` exists for the eval harness (PM-15). Thirty golden questions
    replayed on every run would otherwise flood the question log with synthetic
    demand and corrupt the one metric that tells you what people actually ask.

    Facets do the narrowing, which is why no vector index is needed at this
    corpus size (D-05): module plus failure_category cuts 400 records to 8 in one
    step, and the result is debuggable in a way an embedding score is not.

    Ordered by recurrence_count so "this has bitten us four times" surfaces first.
    That sentence is one no single retro can produce, and it is usually the most
    useful thing in the answer.
    """
    cfg = cfg or config.load()
    facets = {
        "module": module,
        "lifecycle_phase": lifecycle_phase,
        "failure_category": failure_category,
        "integration_type": integration_type,
        "release_family": release_family,
        "type": type,
        "client": client,
    }
    facets = {k: _safe_facet(k, v) for k, v in facets.items() if v}

    # `limit` comes from the model, so clamp the top end before it reaches the
    # Table API. A limit below 1 is not a question, it is a caller mistake:
    # return nothing, and do NOT log it, because filing it as an unanswered
    # question puts a gap in the content backlog that nobody actually has (D-72).
    limit = min(int(limit), _MAX_RESULTS)
    if limit < 1:
        return []

    # A question that survives stopword removal with nothing left is not a browse.
    # "What have we learned?" reduced to zero words, so no floor applied and the
    # top of the corpus came back as an answer, logged as answered (D-70). Browse
    # is an EMPTY query, deliberately typed; this is a question we cannot serve.
    if (query or "").strip() and not _query_words(query):
        if log:
            _log_question(cfg, query, facets, 0)
        return []

    if not cfg.is_live:
        matched = [
            n
            for n in fixtures.FIELD_NOTES
            if _fixture_matches(n, facets) and _fixture_text_matches(n, query)
        ]
        # Through `_rank`, exactly like the live branch. It used to return
        # `matched[:limit]` raw, so the relevance floor, the match-count ordering
        # and the `matchable` gate were all absent from the mode the tests run in.
        # Every retrieval test asserted against a path production never takes.
        return _rank(matched, query, faceted=bool(facets), cfg=cfg)[:limit]

    rows = servicenow.get_records(
        instance=cfg.instance,
        user=cfg.user,
        password=cfg.password,
        table=TABLE,
        query=_encoded_query(facets, query),
        fields=_LIVE_FIELDS,
        # Everything that matches, not a page of it. See _CANDIDATE_CEILING.
        limit=_CANDIDATE_CEILING,
    )
    if len(rows) >= _CANDIDATE_CEILING:
        # Never silent. A truncated candidate set degrades ranking AND the
        # matchable-word calculation, and both failures look like ordinary poor
        # results rather than like a cap being hit.
        _log.warning(
            "candidate set hit the ceiling of %d rows for %r; ranking saw a "
            "truncated corpus and results may be wrong",
            _CANDIDATE_CEILING,
            query,
        )
    notes = _rank(
        [_to_compact(row, cfg.instance) for row in rows],
        query,
        faceted=bool(facets),
        cfg=cfg,
    )[:limit]
    if log:
        _log_question(cfg, query, facets, len(notes))
    return notes


# Everything a reader needs once they have chosen a note. Deliberately not the
# same list as _LIVE_FIELDS: search returns compact records so eight of them fit
# in a reply, and this returns the full thing for the one that matters.
_FULL_FIELDS = _LIVE_FIELDS + [
    "narrative",
    "do_differently",
    "what_we_tried",
    "reusable_asset_link",
    "source",
    "roadmap_signal",
    "client",
    "duplicate_of",
    "sys_created_on",
    # `state` is not fetched: it is always 'published' because that is the filter,
    # so returning it would be noise. `classification` is not fetched either, but
    # for a different reason: nothing enforces it. It is a marker for future
    # filtering, not a control, and no ACL references it (D-60). Do not read the
    # absence of a Restricted note here as the system having withheld one.
]


def get_field_note(number: str, cfg=None) -> dict | None:
    """Return the full record for one note, or None if it does not exist.

    None rather than an exception: "no note with that number" is an ordinary
    answer, and invariant 4 says abstention is a first class output. A stack trace
    is not an abstention.
    """
    cfg = cfg or config.load()
    number = (number or "").strip()
    if not number:
        return None

    if not cfg.is_live:
        for note in fixtures.FIELD_NOTES:
            if note["number"].lower() == number.lower():
                return dict(note)
        return None

    # Same reasoning as `_safe_facet`: a number carrying query syntax rewrites the
    # condition rather than filtering on it. `get_field_note("ZZZ^ORnumberISNOTEMPTY")`
    # returned an arbitrary published note where the docstring promises None (D-70).
    if not re.fullmatch(r"[A-Za-z]{2}\d{4,}", (number or "").strip()):
        return None
    rows = servicenow.get_records(
        instance=cfg.instance,
        user=cfg.user,
        password=cfg.password,
        table=TABLE,
        # Published only, exactly as search. A number is not a way around the
        # curator gate.
        query=f"number={number}^state=published",
        fields=_FULL_FIELDS,
        limit=1,
    )
    if not rows:
        return None

    row = rows[0]
    full = _to_compact(row, cfg.instance)
    full.update(
        {
            "narrative": row.get("narrative") or "",
            "do_differently": row.get("do_differently") or "",
            "what_we_tried": row.get("what_we_tried") or "",
            "reusable_asset_link": row.get("reusable_asset_link") or "",
            "duplicate_of": row.get("duplicate_of") or "",
            "source": taxonomy.CHOICES.get("source", {}).get(
                row.get("source", ""), row.get("source") or ""
            ),
            "roadmap_signal": str(row.get("roadmap_signal", "")).lower() == "true",
            "client": row.get("client") or "",
            "created": row.get("sys_created_on") or "",
        }
    )
    return full


def _corroborated(ranked: list[dict], notes: list[dict], topic: str) -> list[dict]:
    """Drop people the returned notes do not actually support.

    Naming a person is a stronger claim than returning a note. A note the reader
    dismisses in five seconds; a name costs a colleague's time and, when it is
    wrong twice, costs their trust in the routing. So this asks for more evidence
    than search does.

    A person is kept when either:
      * two or more returned notes name them, or
      * one supporting note matched at least two distinct words of the topic,
        or the whole topic where it is a single word.

    Why corroboration rather than a stricter word floor. `_rank` scores against
    *matchable* words (D-49), which is right for search: readers ask in their own
    vocabulary, not the corpus's, and "HR scope boundaries" must still find the
    scope notes even though nobody ever wrote "boundaries". The cost is that a
    topic whose subject is absent degrades to its one generic word. "LIP
    integration" kept every note containing "integration" and named three people,
    none of whom had touched LIP (D-67).

    Requiring the *original* words instead would fix that case and break the
    legitimate one, so the test moved off wording and onto support: a single note
    that matched one common word is not evidence about a person.
    """
    words = _query_words(topic)
    if not words:
        # Browse mode. No topic was asserted, so there is nothing to corroborate
        # against and the plain tally is the honest answer.
        return ranked

    # Proportional, not a flat two. Two matches out of a six word question is not
    # evidence: "Contract Management Pro Word add-in metadata" hit `contract` and
    # `word` (inside "wording") against a note on clause libraries, which was
    # enough under a fixed threshold. Reuses `_min_matches`, the 60 percent figure
    # already swept against the golden set in D-47, rather than inventing a second
    # formula that would drift from it.
    need = _min_matches(len(words))
    strong = set()
    supported: dict[str, set[str]] = {}
    for note in notes:
        hay = _haystack(note)
        hits = sum(1 for w in words if _matches(w, hay))
        # Dedupe per note. A note listing the same name twice used to count as two
        # notes, clearing the "two or more notes name them" bar from one (D-70).
        for person in set(note.get("ask_me_about", [])):
            supported.setdefault(person, set()).add(note["number"])
            if hits >= need:
                strong.add(person)

    # One rule, not two. D-67 originally allowed "named in two or more notes" as an
    # ALTERNATIVE to relevance, and that was the half that did not land: for "LIP
    # integration" any person appearing in two of the notes that matched only the
    # word "integration" was still named. Two weak notes are not evidence, they are
    # the same weak evidence twice.
    #
    # So relevance is now required, and the mention count is reported rather than
    # qualifying. The legitimate case D-67 was protecting still passes: "HR scope
    # boundaries" matches `hr` and `scope` once two-letter tokens survive
    # tokenisation (D-70), which clears the bar on its own merits.
    kept = []
    for r in ranked:
        if r["person"] in strong:
            r["mentions"] = len(supported.get(r["person"], ()))
            r["notes"] = sorted(supported.get(r["person"], ()))
            kept.append(r)
    return kept


def find_expert(
    topic: str = "",
    module: str | None = None,
    failure_category: str | None = None,
    limit: int = 5,
    cfg=None,
    log: bool = True,
) -> list[dict]:
    """Rank people by how often they are named as the person to ask.

    Ranks on `ask_me_about` only, deliberately. ADR-007 separates it from
    authorship because the author wrote it up and these people will take the call.
    There is also no author field to rank on: `sys_created_by` would credit
    `pmem.mcp` for every AI-drafted note once PM-16 lands, which is the same trap
    D-30 avoided for `asked_by`.

    Every person comes back with the note numbers that name them. A ranked list of
    names with no evidence is an assertion; with note numbers it is checkable, and
    the reader can go look before they interrupt someone.
    """
    notes = search_field_notes(
        topic,
        module=module,
        failure_category=failure_category,
        limit=100,
        cfg=cfg,
        # An expertise question IS a question, so this logs by default and
        # invariant 5 holds. The switch exists for the eval harness, which
        # otherwise files its own 45 questions as if someone had asked them
        # (D-62).
        log=log,
    )
    tally: dict[str, list[str]] = {}
    for note in notes:
        for person in note.get("ask_me_about", []):
            tally.setdefault(person, []).append(note["number"])

    ranked = [
        {
            "person": person,
            "mentions": len(numbers),
            "notes": sorted(numbers),
        }
        for person, numbers in tally.items()
    ]
    ranked = _corroborated(ranked, notes, topic)
    # Most-named first; alphabetical on ties so the order is stable across calls.
    ranked.sort(key=lambda r: (-r["mentions"], r["person"]))
    return ranked[:limit]


MODULE_TABLE = "x_snc_pmem_taxonomy_module"

# Without these a note is not usable by a stranger six months later, which is the
# only reason the corpus exists. The database enforces them too; validating here
# means the caller gets a specific question back instead of a 400.
REQUIRED = ("title", "narrative", "constraint", "module", "ask_me_about")

# One question per field (PM-17). The refusal is read by a model that relays it
# to a human, and "validation failed" gets abandoned where "what made the
# obvious fix unavailable?" gets answered. Only the missing fields are asked
# about: naming a field they already supplied teaches the reader to skim.
MISSING_FIELD_QUESTION = {
    "title": (
        "What is the symptom, phrased the way someone would search for it when stuck?"
    ),
    "narrative": "What happened, in their own three or four sentences?",
    "constraint": (
        "What made the obvious fix unavailable? Without it the next reader "
        "only learns that you did something unusual, not why."
    ),
    "module": "Which module does this belong to? Use a value from list_taxonomy.",
    "ask_me_about": (
        "Who takes the call about this in six months? A name, written "
        "first.last. Nobody can infer this one."
    ),
}


class DraftRejected(ValueError):
    """Input was refused before anything was written. Message is user-facing."""


def _module_sys_id(cfg, name: str) -> str | None:
    """Resolve a module name to its sys_id. Case-insensitive, exact match only.

    Fuzzy matching is deliberately absent: quietly filing a Legal SD lesson under LSD
    because the names look alike is worse than asking.
    """
    rows = servicenow.get_records(
        cfg.instance,
        cfg.user,
        cfg.password,
        MODULE_TABLE,
        query="ORDERBYname",
        fields=["name", "sys_id"],
        limit=100,
    )
    for row in rows:
        if row.get("name", "").strip().lower() == name.strip().lower():
            return row.get("sys_id")
    return None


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
    source: str = "ad_hoc",
    cfg=None,
) -> dict:
    """Create one field note in Draft state and return a receipt.

    Create only. The account holds create but not write on this table (PM-7,
    PM-16), so this physically cannot update or delete an existing note. That is a
    property of the ACLs rather than a promise in this function.

    Always Draft, never Published, whatever the caller asks for. The curator gate
    is the reason anyone can trust a returned note, and a write tool that could
    publish would quietly remove it.

    Validates everything before calling the instance, so a rejected note leaves
    nothing behind. Raises DraftRejected with a specific question rather than a
    generic error: "which module?" is actionable, "400 Bad Request" is not.
    """
    cfg = cfg or config.load()
    values = {
        "title": (title or "").strip(),
        "narrative": (narrative or "").strip(),
        "constraint": (constraint or "").strip(),
        "module": (module or "").strip(),
        "ask_me_about": (ask_me_about or "").strip(),
    }
    missing = [name for name in REQUIRED if not values[name]]
    if missing:
        raise DraftRejected(
            "Not saved, and nothing was written. Ask for each of these rather "
            "than inventing it. "
            + " ".join(f"{name}: {MISSING_FIELD_QUESTION[name]}" for name in missing)
        )

    if not cfg.is_live:
        raise DraftRejected(
            "Refusing to write in fixture mode. Set PM_MODE=live to create notes."
        )

    module_id = _module_sys_id(cfg, values["module"])
    if not module_id:
        raise DraftRejected(
            f"{values['module']!r} is not a known module. Call list_taxonomy and "
            "use one of the values it returns."
        )

    payload = {
        **values,
        "module": module_id,
        # Not negotiable, whatever the caller passed.
        "state": "draft",
        "symptom": symptom.strip(),
        "resolution": resolution.strip(),
        "do_differently": do_differently.strip(),
        "what_we_tried": what_we_tried.strip(),
        "client": client.strip(),
        "reusable_asset_link": reusable_asset_link.strip(),
    }
    for column, given in (
        ("type", type),
        ("origin_phase", origin_phase),
        ("detected_phase", detected_phase),
        ("failure_category", failure_category),
        ("integration_type", integration_type),
        ("release_family", release_family),
        ("impact_band", impact_band),
        ("source", source),
    ):
        if given:
            payload[column] = _stored_value(column, given)

    created = servicenow.create_record(
        cfg.instance, cfg.user, cfg.password, TABLE, payload
    )
    sys_id = (created or {}).get("sys_id", "")

    # Read back rather than trust the response. A 201 is not a write: a column
    # without a field-level ACL is dropped silently (D-39), and a receipt naming a
    # record that is actually blank is worse than an error.
    rows = servicenow.get_records(
        cfg.instance,
        cfg.user,
        cfg.password,
        TABLE,
        query=f"sys_id={sys_id}",
        fields=["number", "title", "state"],
        limit=1,
    )
    stored = rows[0] if rows else {}
    if not stored.get("title"):
        raise DraftRejected(
            "The record was created but came back empty, which means field-level "
            "write access is missing. See D-39."
        )

    return {
        "number": stored.get("number", ""),
        "state": stored.get("state", "draft"),
        "url": f"https://{cfg.instance}/{TABLE}.do?sys_id={sys_id}",
        "message": (
            f"Saved as {stored.get('number', 'a new note')} in Draft. "
            "A curator publishes it before anyone can find it in a search."
        ),
    }
