# Portable Knowledge Profile MVP Summary

## Product Motivation

Current AI assistants often do not know what background knowledge a user already has. As a result, explanations can be too basic, too advanced, or use unfamiliar concepts without noticing. The proposed system is a portable knowledge profile that helps an LLM understand what concepts a user probably knows, does not know, has forgotten, or may misunderstand.

The system should not behave like a traditional course tracker. Its primary purpose is to help an LLM answer off-the-cuff user questions at the right level, while still introducing new vocabulary and concepts when useful.

## Core Concept

The product should act like a dynamic, searchable skill tree or knowledge graph. Users accumulate evidence for atomic units of knowledge over time. Each node represents an explainable concept or skill, and the system tracks how confidently the user can currently use that concept.

The most important design distinction is that the system should track usable understanding, not just exposure or course completion.

For each concept, the system should estimate something like:

```text
P(user can independently apply this concept to a new problem without help)
```

This probability should change based on observed evidence, elapsed time, related concepts, and signs of misunderstanding.

## Important Decisions So Far

### Primary Use Case

The first use case is adaptive explanation, not credentialing or formal course learning.

The system should help an LLM decide:

- Which concepts the user likely understands.
- Which terms can be used safely without explanation.
- Which concepts are slightly outside the user's current knowledge and can be bridged inline.
- Which concepts are fundamental but too far outside the user's knowledge and need a deeper explanation before proceeding.

### Portability

The knowledge profile should be portable across AI systems and applications. An MCP server is a reasonable interface for this because it can expose user-specific knowledge context through standard tools/resources without tying the profile to a single assistant.

The MCP server should be the access layer, not the entire product. A likely architecture is:

```text
LLM client
  -> MCP server
    -> knowledge profile API
      -> user concept graph
      -> evidence/event log
      -> mastery and forgetting model
      -> source/curriculum graph
```

### Privacy Boundary

The MCP server should not expose the full user profile by default. It should return scoped summaries relevant to the current prompt.

Default MCP responses should include things like:

- Relevant known concepts.
- Relevant uncertain concepts.
- Relevant missing or low-confidence prerequisites.
- Suggested explanation depth.
- Optional conversational micro-check opportunities.

Detailed evidence history should remain private to the backend/profile UI unless explicitly requested and authorized.

### Source of Truth

The source of truth should be an append-only evidence/event log, not mutable mastery scores.

User concept confidence should be a derived or materialized state calculated from evidence events, elapsed time, negative evidence, misconception markers, and graph context. This keeps the system flexible: if the mastery model changes later, historical evidence can be replayed or recalculated without losing information.

The system should avoid treating a current confidence value as permanent fact. Confidence is a current estimate of whether the user can independently apply a concept to a new problem without help right now.

### Initial Storage Recommendation

The recommended MVP storage stack is Postgres with pgvector.

Postgres should store:

- Concept nodes.
- Graph edges.
- Evidence events.
- User concept state/materialized confidence.
- Node lifecycle status.
- Source references.

pgvector should support semantic retrieval over concept descriptions, aliases, source excerpts, and embedding text. Relational tables should handle graph edges for the MVP rather than introducing a separate graph database immediately.

This choice keeps the MVP relatively simple while leaving room to add specialized graph infrastructure later if traversal needs become too complex.

### MVP Domain

The first limited implementation should focus on probability/statistics rather than all math.

The target user is a motivated non-traditional learner: someone who genuinely wants to understand concepts, but is not necessarily taking a class or following a fixed curriculum.

### MVP Goal

The MVP should prove one end-to-end interaction:

```text
Given a user question, the system retrieves relevant probability/statistics concepts,
checks the user's profile, and helps the LLM produce an explanation at the right level.
```

The first success criterion is better adaptive explanation, not perfect assessment accuracy.

### Concept Granularity

Nodes should be "explainable atoms." A node should usually be small enough to explain or check in roughly 1-3 minutes, but not so tiny that the graph becomes unmanageable.

Avoid both extremes:

- Textbook chapters are too coarse.
- Every tiny procedural step is too fine.

### Graph Growth

The initial probability/statistics graph should start with a curated seed set, likely around 75 concepts, but the graph should be designed to grow.

The graph can grow by adding:

- New concept nodes.
- Subnodes when a concept is too broad.
- Aliases and natural-language descriptions.
- Misconception nodes.
- New prerequisite, sibling, related, and confusion edges.

LLM-generated additions should start as provisional and later be promoted, revised, or removed based on recurrence, trusted sources, or review.

Example:

```json
{
  "id": "concept:provisional:base_rate_neglect",
  "status": "provisional",
  "source": "llm_generated_from_interaction",
  "needs_review": true
}
```

### User-Requested Graph Expansion

Users should be able to request new concept nodes, but node creation should be system-mediated rather than purely manual.

The intended flow is:

```text
User asks about a topic not in graph
  -> system searches local graph
  -> system searches cloud/master graph when available
  -> if found, imports the relevant node and surrounding context
  -> if not found, creates a provisional local node
  -> system attaches aliases, descriptions, sources, prerequisites, and related edges
  -> later the node can be reviewed, promoted, merged, deprecated, or synced
```

The long-term goal is a cloud-synced master graph. When a user explores a topic outside their current local graph, the system should eventually be able to pull that topic and nearby nodes from the cloud master graph rather than recreating them from scratch.

This implies a hybrid graph model:

- A global curated/provisional concept graph.
- User-specific concept state and evidence.
- User-requested local additions that may later sync with, merge into, or be replaced by cloud/master nodes.

### Node Lifecycle and Governance

New or LLM-generated nodes should have an explicit lifecycle to prevent graph drift and duplicate concepts.

Suggested statuses:

```text
candidate
provisional
stable
merged
deprecated
```

Status meanings:

- `candidate`: detected or requested topic, not yet usable as a normal graph node.
- `provisional`: usable locally, but not trusted as a stable global concept.
- `stable`: reviewed, sourced, reused, or otherwise considered safe for normal retrieval.
- `merged`: duplicate or near-duplicate that has been merged into another node.
- `deprecated`: outdated, misleading, too broad, too narrow, or no longer useful.

Promotion from provisional to stable should require at least:

- A clear canonical name.
- Useful aliases.
- A short description.
- Source references or trusted source support.
- Domain/subdomain placement.
- Relevant prerequisite and related edges.
- No obvious duplicate stable node.

Signals that may support promotion include trusted source alignment, repeated user demand, reuse across users, successful retrieval performance, or human/curator review.

### Source Graph

The first probability/statistics graph should use OpenStax as a likely curriculum spine, then decompose that structure into explainable atoms.

Other sources to compare during literature/source review:

- Khan Academy statistics/probability.
- NIST Engineering Statistics Handbook.
- LibreTexts statistics.
- Wikidata for broad concept identity and aliases.
- Other open educational resource taxonomies.

No single source should be treated as the final graph.

### Search

Search must be a first-class subsystem. With many nodes, exact concept names will not be enough.

The system should support hybrid retrieval:

- Lexical search for exact names, formulas, acronyms, and aliases.
- Semantic/vector search for vague descriptions.
- Graph-aware expansion to include prerequisites, related nodes, siblings, and common confusions.
- Reranking to choose the best concept matches for the current prompt.

The LLM should be able to ask the MCP server to resolve a user prompt into relevant concepts without knowing the ontology's exact vocabulary.

Potential MCP tool:

```ts
resolve_concepts_for_prompt({
  user_id: string,
  prompt: string,
  goal: "explain" | "answer" | "teach" | "assess",
  max_concepts: number
})
```

### MCP/API Shape

The MVP MCP interface should start with a small set of tools that support the adaptive explanation loop without exposing the full user profile by default.

Likely v1 tools:

```ts
resolve_concepts_for_prompt({
  user_id: string,
  prompt: string,
  goal: "explain" | "answer" | "teach" | "assess",
  max_concepts?: number
})
```

This tool resolves a natural-language user prompt into relevant concept nodes using lexical search, aliases, embeddings, graph expansion, and reranking.

```ts
get_scoped_knowledge_context({
  user_id: string,
  concept_ids: string[],
  prompt?: string,
  include_evidence?: false
})
```

This tool returns prompt-relevant knowledge context only, such as likely known concepts, uncertain concepts, stale concepts, likely missing prerequisites, misconception markers, and suggested explanation depth.

```ts
record_evidence({
  user_id: string,
  concept_id: string,
  evidence_type: string,
  direction: "positive" | "negative" | "ambiguous",
  strength: "weak" | "medium" | "strong",
  source: "chat" | "micro_check" | "review" | "self_report" | "user_edit",
  rationale?: string
})
```

This tool appends an evidence event. It should not directly mutate the source of truth beyond adding the event.

```ts
request_or_create_concept_node({
  user_id: string,
  topic: string,
  context?: string,
  target_domain?: string
})
```

This tool supports user-requested graph expansion. It should search the local graph and future cloud/master graph first, then create a provisional node only when an appropriate existing node cannot be found.

### Adaptation Policy

The explanation policy should consider at least two dimensions:

```text
knowledge_gap_size x answer_importance
```

If a concept is only slightly outside the user's knowledge and not central, the LLM can use a brief inline bridge.

If a concept is fundamental to the answer, even a small gap may require a more explicit explanation.

If a concept is far outside the user's knowledge and central to the answer, the assistant should pause and teach that prerequisite before relying on it.

### Evidence Collection

Evidence should be collected whenever convenient, not only in formal review sessions.

The system should support multiple evidence strengths:

- Weak passive signals from normal chat.
- Stronger evidence when the user explains or applies a concept.
- Targeted conversational micro-checks when they fit naturally.
- Dedicated review sessions when higher confidence is needed.

Strong positive evidence should usually require the user to explain or apply a concept, not merely recognize a term.

### Micro-Checks

Micro-checks during normal chat should be conversational and lightweight. They should not make every interaction feel like a quiz.

Example behavior:

```text
"Before I use Bayes' theorem here: do you already think of it as
updating a prior belief after seeing evidence, or should I unpack that?"
```

### Forgetting and Decay

The system should include a model of forgetting. A concept should not remain permanently "known" just because the user once demonstrated it.

Important idea:

```text
confidence decays over time unless refreshed by evidence
```

The system should estimate whether the user likely still understands a concept and occasionally verify stale but important knowledge.

### Misunderstandings

When the user shows misunderstanding, the system should downgrade gently.

It should:

- Lower confidence in the concept.
- Record a likely misconception.
- Adapt future explanations.
- Avoid shaming or making the user feel tested.

Misconceptions may deserve their own explicit nodes or annotations, such as:

```text
confuses independence with mutual exclusivity
```

### User Control

The user profile should be inspectable and editable.

Users should be able to:

- See what the system thinks they know.
- See confidence levels.
- Inspect some evidence or rationale.
- Correct wrong assumptions.
- Possibly mark concepts as known, unknown, rusty, or not relevant.
- Add private local notes to individual concept nodes.

Direct user edits should probably be treated as self-reported evidence, not unquestionable truth.

Local notes are a non-MVP design requirement for personal graph use. They should belong to the individual user, not the global concept node, and should not affect global graph governance, node promotion, or another user's view of the same concept. Later, the product may choose whether a user's own notes can be included in scoped context for that user only.

### MVP Surface

The first implementation should include:

- MCP server interface.
- Backend concept/profile service.
- Small demo chat that uses the MCP server to produce adaptive explanations.

This is better than backend-only because the core value is visible only when an LLM actually adapts its response.

## Likely Data Model Concepts

### Concept Node

A concept node should probably include:

- Stable ID.
- Canonical name.
- Aliases.
- Short description.
- Domain/subdomain.
- Source references.
- Status: stable, provisional, deprecated, merged.
- Embedding text for semantic search.
- Prerequisite edges.
- Related/sibling/confusion edges.

Example:

```json
{
  "id": "concept:bayesian_inference",
  "name": "Bayesian inference",
  "aliases": ["Bayesian updating", "belief updating", "posterior inference"],
  "description": "Updating probabilities as new evidence is observed.",
  "domains": ["statistics", "probability"],
  "prerequisites": ["conditional_probability", "prior_probability"],
  "related": ["bayes_theorem", "likelihood", "posterior_probability"],
  "embedding_text": "Bayesian inference means updating beliefs or probabilities when evidence is observed..."
}
```

### User Concept State

A user-specific concept state should probably include:

- User ID.
- Concept ID.
- Current confidence/mastery probability, exposed as a literal percentage where useful.
- Last evidence timestamp.
- Last successful use timestamp.
- Forgetting/decay parameters.
- Evidence count by strength.
- Misconception markers.
- User override/self-report state.

The percentage should be treated as an estimate, not a precise truth. Product surfaces may still group percentages into bands such as `known`, `probably known`, `uncertain`, `probably missing`, and `missing`, but the underlying and inspectable state should preserve the literal confidence value.

### Evidence Event

Evidence should be event-sourced so the profile can be recalculated later as the model improves.

An evidence event might include:

- User ID.
- Concept ID or candidate concept IDs.
- Interaction ID.
- Evidence type.
- Evidence strength.
- Positive/negative/ambiguous direction.
- LLM evaluator confidence.
- Optional rubric result.
- Timestamp.
- Source: passive chat, micro-check, review, user edit, imported result.

## Literature Review Needed

We need deeper review before implementation, especially around mastery estimation and assessment.

Topics to investigate:

- Bayesian Knowledge Tracing.
- Deep Knowledge Tracing and interpretability concerns.
- Item Response Theory.
- Knowledge components in cognitive tutors.
- Spaced repetition and forgetting curves.
- FSRS/Anki-style retention models.
- ACT-R declarative memory/base-level activation.
- Diagnostic question design.
- Concept inventory design in math/statistics education.
- Rubric-based LLM evaluation reliability.
- Misconception detection in tutoring systems.

Core question:

```text
What is the simplest reliable model for estimating whether a user can still use an atomic concept?
```

## Pre-Implementation TODOs

### Product and UX Decisions

- Define the exact MVP demo flow from user question to adaptive answer.
- Decide how the assistant should phrase inline bridges, pauses, and micro-checks.
- Define how users inspect and edit their profile.
- Define future UX for private per-user notes on concept nodes.
- Decide how visible profile updates should be during normal chat.
- Define what "convenient" means for a conversational micro-check.

### Concept Graph Work

- Review OpenStax Introductory Statistics as the initial source spine.
- Compare OpenStax with Khan Academy, NIST, LibreTexts, and other open sources.
- Draft the first probability/statistics seed graph.
- Decide initial concept count, likely around 75 explainable atoms.
- Define node statuses: stable, provisional, deprecated, merged.
- Define edge types: prerequisite, parent, child, related, sibling, confusion, example-of.
- Define rules for promoting provisional nodes.

### Mastery and Evidence Model

- Choose an initial interpretable mastery model.
- Define evidence tiers and how much each tier changes confidence.
- Define forgetting/decay behavior.
- Define how negative evidence and misconceptions affect confidence.
- Decide whether self-reported knowledge changes confidence directly or creates an evidence event.
- Define how often stale but important concepts should be checked.
- Use a literal confidence percentage where useful, while making clear that the percentage is an estimate of current usable understanding.
- Design the model around the question: "Can the user independently apply this concept to a new problem without help right now?"

### Search and Retrieval

- Design hybrid search combining full-text, aliases, embeddings, and graph expansion.
- Define concept resolution behavior for vague user prompts.
- Define reranking inputs and outputs.
- Decide how many concepts should be returned to the LLM for a prompt.
- Decide how to avoid leaking irrelevant private profile data into MCP responses.

### MCP/API Design

- Define MCP tools/resources/prompts for the MVP.
- Define the shape of a scoped knowledge summary.
- Define `resolve_concepts_for_prompt`.
- Define `get_scoped_knowledge_context`.
- Define `record_evidence`.
- Define `request_or_create_concept_node`.
- Define `get_user_concept_profile` for profile UI/admin use.
- Define authentication and consent assumptions.

### Demo Chat

- Build a tiny chat interface or harness that calls the MCP server.
- Create test prompts that require different levels of adaptation.
- Compare answers with and without the knowledge profile.
- Add examples where the user knows some prerequisites but not others.

### Evaluation

- Define success criteria for adaptive explanation quality.
- Create a small hand-authored evaluation set.
- Test whether retrieved concepts are relevant.
- Test whether explanation depth matches the simulated user profile.
- Test whether evidence updates move confidence in reasonable directions.
- Test privacy behavior: MCP should return only prompt-relevant context.

This evaluation work is essential before the MVP is considered ready, but it can be organized as a pre-MVP TODO rather than blocking architecture discussion. A likely starting point is 10 prompts across 3 simulated user profiles, comparing answers with and without scoped knowledge context.

## Open Questions

- What exact probability/statistics topics should be included in the first seed graph?
- Should initial onboarding use a short diagnostic, self-rating, or both?
- How should the system decide when a micro-check is convenient?
- How much should an LLM be trusted to grade free-form answers?
- What rubric format makes LLM-based evidence assessment auditable?
- Should misconceptions be separate nodes, annotations on nodes, or both?
- How should user edits interact with inferred evidence?
- What is the exact MVP mastery/confidence formula?
- How should literal confidence percentages be explained so users do not overinterpret them?
- How should local user-requested nodes sync with a future cloud/master graph?
- What governance process is enough to promote provisional nodes to stable nodes?

## Current Recommended MVP Shape

Build a portable MCP-backed probability/statistics knowledge profile with:

- An OpenStax-seeded graph of roughly 75 explainable concept nodes.
- Hybrid concept search.
- User-specific concept confidence with decay.
- Evidence events from normal chat, micro-checks, reviews, and user edits.
- Scoped MCP summaries for adaptive explanation.
- A demo chat that shows explanations changing based on the user's profile.
- Event-sourced evidence as the source of truth.
- Postgres plus pgvector as the initial storage stack.
- User-requested, system-mediated graph expansion.
- Explicit node lifecycle states for candidate, provisional, stable, merged, and deprecated nodes.

The MVP should be judged by whether it helps an LLM produce explanations that are meaningfully better matched to the user's current background knowledge.
