import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { caseStudies, getCaseStudy } from "../lib/projects.ts";

test("case studies have distinct, routable slugs and complete core content", () => {
  assert.equal(new Set(caseStudies.map(({ slug }) => slug)).size, caseStudies.length);
  assert.ok(caseStudies.length >= 3);
  for (const project of caseStudies) {
    assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(getCaseStudy(project.slug), project);
    for (const field of ["title", "subtitle", "description", "role", "problem"]) assert.ok(project[field].trim());
    assert.ok(project.tags.length);
    for (const field of ["contributions", "approach", "results", "limitations", "sources", "highlights", "figures"]) assert.ok(Array.isArray(project[field]));
  }
  assert.equal(getCaseStudy("does-not-exist"), undefined);
});

test("figures exist locally and include accessible descriptions", () => {
  for (const project of caseStudies) {
    for (const figure of project.figures) {
      assert.match(figure.src, /^\/projects\/[a-z0-9-]+\.webp$/);
      assert.ok(existsSync(new URL(`../public${figure.src}`, import.meta.url)), figure.src);
      assert.ok(figure.width > 0 && figure.height > 0);
      assert.ok(figure.alt.trim() && figure.caption.trim());
    }
  }
});

test("all three existing public projects have dedicated pages", () => {
  for (const slug of ["power-distribution-planning", "dam-temperature-monitoring", "product-benchmarking-tool"]) {
    assert.ok(getCaseStudy(slug));
  }
});

test("the two report-based case studies include evidence and qualifications", () => {
  for (const [slug, figureCount] of [
    ["power-distribution-planning", 2],
    ["dam-temperature-monitoring", 3],
  ]) {
    const project = getCaseStudy(slug);
    assert.ok(project);
    for (const field of ["highlights", "contributions", "approach", "results", "limitations", "sources"]) {
      assert.ok(project[field].length, `${slug}: ${field}`);
    }
    assert.equal(project.figures.length, figureCount);
    assert.equal(new Set(project.figures.map(({ src }) => src)).size, figureCount);
  }
  assert.match(getCaseStudy("power-distribution-planning").limitations.join(" "), /assum/);
  assert.match(getCaseStudy("dam-temperature-monitoring").limitations.join(" "), /calibration/);
});

test("original project summary remains accessible without invented evidence", () => {
  const benchmarking = getCaseStudy("product-benchmarking-tool");
  assert.ok(benchmarking);
  assert.ok(benchmarking.description.includes("comparison tool"));
  assert.equal(benchmarking.figures.length, 0);
});
