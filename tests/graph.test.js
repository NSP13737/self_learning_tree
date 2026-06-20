import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  buildConceptView,
  findConcepts,
  getConceptById,
} from "../extension/src/graph.js";

describe("concept search", () => {
  it("finds a concept by canonical name and alias", () => {
    assert.equal(findConcepts("pearson correlation")[0].id, "pearsons-r");
    assert.equal(findConcepts("mlr")[0].id, "multiple-linear-regression");
  });

  it("finds a concept by description keywords", () => {
    assert.equal(findConcepts("standardized group difference")[0].id, "cohens-d");
  });

  it("returns an empty list when no concept matches", () => {
    assert.deepEqual(findConcepts("quantum field theory"), []);
  });
});

describe("concept graph view model", () => {
  it("separates prerequisite concepts from related concepts", () => {
    const view = buildConceptView("multiple-linear-regression");

    assert.equal(view.center.name, "Multiple linear regression");
    assert.deepEqual(
      view.prerequisites.map((concept) => concept.id),
      [
        "simple-linear-regression",
        "predictor-variable",
        "outcome-variable",
        "residuals",
        "linearity",
        "homoscedasticity",
        "multicollinearity",
      ],
    );
    assert.deepEqual(
      view.related.map((concept) => concept.id),
      ["logistic-regression", "anova", "model-fit"],
    );
  });

  it("includes concepts that depend on the central concept", () => {
    const view = buildConceptView("simple-linear-regression");

    assert.deepEqual(
      view.dependents.map((concept) => concept.id),
      ["multiple-linear-regression"],
    );
  });

  it("returns null when building a view for an unknown concept", () => {
    assert.equal(buildConceptView("not-real"), null);
  });

  it("exposes concept details needed by the popup", () => {
    const concept = getConceptById("pearsons-r");

    assert.equal(concept.name, "Pearson's r");
    assert.ok(concept.aliases.includes("Pearson correlation"));
    assert.ok(concept.description.includes("linear relationship"));
  });
});
