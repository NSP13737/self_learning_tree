import { concepts } from "./concepts.js";

const conceptById = new Map(concepts.map((concept) => [concept.id, concept]));

export function getConceptById(id) {
  return conceptById.get(id) ?? null;
}

export function findConcepts(query, limit = 6) {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return [];
  }

  return concepts
    .map((concept) => ({
      concept,
      score: scoreConcept(concept, normalizedQuery),
    }))
    .filter((result) => result.score > 0)
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }

      return left.concept.name.localeCompare(right.concept.name);
    })
    .slice(0, limit)
    .map((result) => result.concept);
}

export function buildConceptView(id) {
  const center = getConceptById(id);

  if (!center) {
    return null;
  }

  return {
    center,
    prerequisites: resolveConceptList(center.prerequisites),
    related: resolveConceptList(center.related),
    dependents: concepts.filter((concept) => concept.prerequisites.includes(id)),
  };
}

function resolveConceptList(ids) {
  return ids.map(getConceptById).filter(Boolean);
}

function scoreConcept(concept, normalizedQuery) {
  const normalizedName = normalize(concept.name);
  const normalizedAliases = concept.aliases.map(normalize);
  const normalizedDescription = normalize(concept.description);
  const normalizedDomain = normalize(concept.domain);
  const queryTokens = normalizedQuery.split(" ").filter(Boolean);

  if (normalizedName === normalizedQuery) {
    return 100;
  }

  if (normalizedAliases.includes(normalizedQuery)) {
    return 95;
  }

  if (normalizedName.includes(normalizedQuery)) {
    return 80;
  }

  if (normalizedAliases.some((alias) => alias.includes(normalizedQuery))) {
    return 75;
  }

  const searchableText = [
    normalizedName,
    ...normalizedAliases,
    normalizedDescription,
    normalizedDomain,
  ].join(" ");

  const matchedTokens = queryTokens.filter((token) =>
    searchableText.includes(token),
  );

  if (matchedTokens.length === 0) {
    return 0;
  }

  return matchedTokens.length / queryTokens.length;
}

function normalize(value) {
  return value
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
