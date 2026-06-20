# Browser Learning Graph MVP

## Product Motivation

This project is a smaller, non-LLM version of the portable knowledge graph idea. Instead of tracking what a user knows or helping an AI assistant adapt explanations, it gives learners a lightweight way to explore prerequisite concepts from any website.

The core use case is simple:

```text
User searches for a concept
  -> the concept appears as the central node
  -> prerequisite concepts appear nearby
  -> adjacent related concepts appear separately
```

The product should feel like a searchable learning map, not a course tracker, chatbot, or assessment system.

## Scope

The MVP is a browser extension that can be opened on arbitrary websites as a side panel or overlay. It does not depend on the content of the current page. The user can search for a concept manually, inspect the concept's prerequisites and adjacent concepts, and recenter the graph by selecting another node.

The MVP intentionally excludes:

- LLM chat or adaptive explanations.
- MCP servers, tools, resources, or prompts.
- User mastery probabilities.
- Evidence events.
- Forgetting or decay models.
- Micro-checks or quizzes.
- Misconception detection.
- User profile portability.
- Backend services as a requirement.

The graph itself remains useful without those systems. It should show what a learner likely needs to understand first and what topics sit nearby.

## Core Product Behavior

### Extension Entry Point

The user opens the browser extension on any website. The extension shows a compact concept search field and an interactive graph view.

The extension should not need to read, scrape, or modify the current page for the MVP. It is portable because the user can open it while browsing anywhere, not because it adapts to page content.

### Search Flow

Search is the primary interaction.

1. The user enters a concept name, alias, phrase, or keyword.
2. The extension searches the bundled concept graph.
3. The best matching concept becomes the central node.
4. The graph shows concepts needed to understand the central node.
5. The graph also shows adjacent concepts that are related but not required.

Example:

```text
Search: Bayesian inference

Central node:
  Bayesian inference

Needed to understand this:
  Conditional probability
  Prior probability
  Likelihood

Related but not required:
  Bayes' theorem
  Posterior probability
  Bayesian statistics
```

### Graph Interaction

Selecting any visible node recenters the graph around that node. The selected node becomes the new central concept, and the prerequisite and related groups update accordingly.

Each node should expose:

- Canonical name.
- Short description.
- Aliases.
- Domain or subdomain.
- Edge labels explaining why the node is shown.

The graph should make the relationship type obvious. Prerequisites must not be visually confused with merely related concepts.

## Concept Graph Model

### Concept Nodes

Nodes are explainable atoms: small enough to explain in a few minutes, but not so tiny that the graph becomes cluttered.

A node should usually represent one concept, skill, term, or procedure that a learner can meaningfully search for and understand.

Example node:

```json
{
  "id": "concept:bayesian_inference",
  "name": "Bayesian inference",
  "aliases": ["Bayesian updating", "belief updating", "posterior inference"],
  "description": "Updating probabilities or beliefs as new evidence is observed.",
  "domain": "statistics",
  "prerequisites": [
    "concept:conditional_probability",
    "concept:prior_probability",
    "concept:likelihood"
  ],
  "related": [
    "concept:bayes_theorem",
    "concept:posterior_probability",
    "concept:bayesian_statistics"
  ]
}
```

### Minimal Schema

The MVP concept data should support:

```ts
type ConceptNode = {
  id: string;
  name: string;
  aliases: string[];
  description: string;
  domain: string;
  prerequisites: string[];
  related: string[];
};
```

The graph can initially be stored as bundled static JSON. A backend, sync layer, or cloud graph can be added later, but it is not required for the MVP.

### Edge Types

The MVP needs two edge types.

```text
prerequisite
```

A prerequisite is a concept the learner likely needs before the central concept will make sense. These should appear in a clearly marked group such as "Needed to understand this."

```text
related
```

A related concept is adjacent, useful, or commonly encountered nearby, but not required before learning the central concept. These should appear in a separate group such as "Related but not required."

The distinction is the core value of the product. The graph should help users tell the difference between "learn this first" and "this is nearby."

## Search Requirements

Search must work without knowing exact ontology names.

The MVP should support:

- Exact canonical name match.
- Alias match.
- Simple keyword match against descriptions.
- Graceful "not found" behavior when no useful result exists.

Future versions may add semantic search, embeddings, page-context suggestions, or graph-aware reranking. Those are explicitly out of scope for the MVP.

## User Interface Requirements

The browser extension should use a compact panel that can sit beside or above any website.

The first screen should be the usable graph experience, not a landing page or onboarding flow. The user should immediately see search and, after searching, the concept graph.

The UI should distinguish:

- The central concept.
- Prerequisite concepts needed first.
- Related concepts that are adjacent but optional.
- Empty or not-found states.

Visual distinction can use layout, labels, color, grouping, icons, or edge styles. The exact visual design can be decided during implementation, but the relationship types must be unmistakable.

## Seed Graph

The first graph should be curated rather than generated. A statistics graph for user studies and empirical analysis is a strong starting domain because many learners need to interpret papers, plan studies, analyze results, and choose appropriate statistical methods.

A useful MVP seed graph can start with 75-100 concepts covering common probability, introductory statistics, study design, and analysis methods used in user research. The graph should prioritize concept relationships over exhaustive coverage.

The seed graph should include concept families such as:

- Correlation: Pearson's r, Spearman correlation, covariance, scatterplots, positive correlation, negative correlation.
- Effect sizes: Cohen's d, standardized mean difference, odds ratio, practical significance.
- Regression: simple linear regression, multiple linear regression, logistic regression, predictors, outcome variables, residuals.
- Inference: p-values, confidence intervals, t-tests, ANOVA, statistical power, null hypotheses.
- Study assumptions: independence, normality, linearity, homoscedasticity, multicollinearity, measurement level, sample size, outliers.

Assumptions should be first-class graph nodes when they are concepts a user needs before applying a method. For example, "linearity" should not only appear as a caveat in the Pearson's r description. It should be a searchable node that can appear as a prerequisite for Pearson's r, simple linear regression, and multiple linear regression.

Example method-centered graph slices:

```text
Central node:
  Pearson's r

Needed to understand this:
  Covariance
  Variance
  Scatterplots
  Linear relationship
  Interval or ratio variables

Related but not required:
  Spearman correlation
  Correlation does not imply causation
  Effect size
```

```text
Central node:
  Cohen's d

Needed to understand this:
  Mean
  Standard deviation
  Group comparison
  Pooled standard deviation

Related but not required:
  Standardized mean difference
  Practical significance
  Statistical power
```

```text
Central node:
  Multiple linear regression

Needed to understand this:
  Simple linear regression
  Predictor variables
  Outcome variables
  Residuals
  Linearity
  Homoscedasticity
  Multicollinearity

Related but not required:
  Logistic regression
  ANOVA
  Model fit
```

Good seed sources include:

- OpenStax Introductory Statistics.
- Khan Academy probability and statistics.
- NIST Engineering Statistics Handbook.
- LibreTexts statistics.
- Applied statistics and research-methods materials used in human-computer interaction, psychology, education, and user research.

No single source should be treated as final. The seed graph should use sources to identify concepts and relationships, then normalize them into explainable atoms.

## Future Expansion

Later versions may add:

- Larger curated domain graphs.
- User-created private notes on concepts.
- Optional imports from a cloud concept graph.
- Semantic search over concept descriptions.
- Page-context suggestions from selected text.
- Multiple graph layouts or learning path views.
- Node lifecycle statuses such as candidate, provisional, stable, merged, and deprecated.

These should not be part of the first implementation unless they are needed to make the simple search-and-graph loop work.

## Acceptance Criteria

The MVP documentation and implementation should support these scenarios:

- Searching for a concept centers the correct node.
- Searching by alias resolves to the canonical concept.
- Prerequisites appear in a clearly labeled "needed to understand this" group.
- Related concepts appear in a clearly labeled "related but not required" group.
- Clicking a prerequisite or related concept recenters the graph.
- Each visible node can show a short description and aliases.
- Missing searches show a graceful not-found state.
- The extension works on arbitrary websites without relying on page content.

## Current Recommended MVP Shape

Build a browser extension with:

- A side panel or overlay available on any website.
- A bundled static concept graph.
- Search over concept names, aliases, and descriptions.
- A central concept node for the selected search result.
- Distinct prerequisite and related concept groups.
- Click-to-recenter graph navigation.
- No LLM, no MCP, no learning model, and no backend requirement.

The MVP should be judged by whether a learner can quickly answer: "What do I need to understand this concept, and what topics are nearby but optional?"
