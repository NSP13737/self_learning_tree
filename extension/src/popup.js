import { buildConceptView, findConcepts } from "./graph.js";

const defaultConceptId = "pearsons-r";

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#concept-search");
const resultsContainer = document.querySelector("#results");
const pathTrail = document.querySelector("#path-trail");
const centerNode = document.querySelector("#center-node");
const prerequisiteNodes = document.querySelector("#prerequisite-nodes");
const relatedNodes = document.querySelector("#related-nodes");
const dependentNodes = document.querySelector("#dependent-nodes");
let navigationPath = [];

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderSearchResults(searchInput.value);
});

navigateToConcept(defaultConceptId, { resetPath: true });

function renderSearchResults(query) {
  const results = findConcepts(query);
  resultsContainer.replaceChildren();

  if (!query.trim()) {
    return;
  }

  if (results.length === 0) {
    const empty = document.createElement("p");
    empty.className = "results__empty";
    empty.textContent = "No matching concept found.";
    resultsContainer.append(empty);
    return;
  }

  for (const concept of results) {
    const button = document.createElement("button");
    button.className = "result-button";
    button.type = "button";
    button.append(
      createTextElement("span", "result-button__name", concept.name),
      createTextElement("span", "result-button__domain", concept.domain),
    );
    button.addEventListener("click", () => {
      navigateToConcept(concept.id, { resetPath: true });
      resultsContainer.replaceChildren();
      searchInput.value = concept.name;
    });
    resultsContainer.append(button);
  }
}

function navigateToConcept(id, { resetPath = false } = {}) {
  const view = buildConceptView(id);

  if (!view) {
    return;
  }

  if (resetPath) {
    navigationPath = [view.center];
  } else {
    const existingIndex = navigationPath.findIndex(
      (concept) => concept.id === view.center.id,
    );

    if (existingIndex >= 0) {
      navigationPath = navigationPath.slice(0, existingIndex + 1);
    } else {
      navigationPath = [...navigationPath, view.center];
    }
  }

  renderConceptView(view);
  renderPathTrail();
}

function renderConceptView(view) {
  centerNode.replaceChildren(createNodeContent(view.center, "center"));
  renderNodeList(prerequisiteNodes, view.prerequisites, "prerequisite");
  renderNodeList(relatedNodes, view.related, "related");
  renderNodeList(dependentNodes, view.dependents, "dependent");
}

function renderPathTrail() {
  pathTrail.replaceChildren();

  for (const [index, concept] of navigationPath.entries()) {
    const item = document.createElement("li");
    item.className = "path-trail__item";

    const button = document.createElement("button");
    button.className = "path-trail__button";
    button.type = "button";
    button.textContent = concept.name;
    button.disabled = index === navigationPath.length - 1;
    button.addEventListener("click", () => {
      navigateToConcept(concept.id);
      searchInput.value = concept.name;
      resultsContainer.replaceChildren();
    });

    item.append(button);
    pathTrail.append(item);
  }
}

function renderNodeList(container, concepts, type) {
  container.replaceChildren();

  if (concepts.length === 0) {
    const empty = document.createElement("p");
    empty.className = "node-list__empty";
    empty.textContent = "No concepts in this group.";
    container.append(empty);
    return;
  }

  for (const concept of concepts) {
    const button = document.createElement("button");
    button.className = `node-button node-button--${type}`;
    button.type = "button";
    button.append(createNodeContent(concept, type));
    button.addEventListener("click", () => {
      navigateToConcept(concept.id);
      searchInput.value = concept.name;
      resultsContainer.replaceChildren();
    });
    container.append(button);
  }
}

function createNodeContent(concept, type) {
  const fragment = document.createDocumentFragment();
  fragment.append(
    createTextElement("span", `node__tag node__tag--${type}`, labelFor(type)),
    createTextElement("span", "node__name", concept.name),
    createTextElement("span", "node__domain", concept.domain),
    createTextElement("p", "node__description", concept.description),
  );

  if (concept.aliases.length > 0) {
    fragment.append(
      createTextElement(
        "p",
        "node__aliases",
        `Aliases: ${concept.aliases.join(", ")}`,
      ),
    );
  }

  return fragment;
}

function createTextElement(tagName, className, textContent) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = textContent;
  return element;
}

function labelFor(type) {
  if (type === "center") {
    return "Focus";
  }

  if (type === "prerequisite") {
    return "Needed";
  }

  if (type === "dependent") {
    return "Builds";
  }

  return "Related";
}
