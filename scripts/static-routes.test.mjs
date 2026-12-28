import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pageHtml, routePages } from "./static-routes.mjs";

test("each published page uses its own single metadata set", () => {
  const template = readFileSync("index.html", "utf8");
  for (const [route, page] of Object.entries(routePages)) {
    const source = readFileSync(`src/pages/${page}.tsx`, "utf8");
    const html = pageHtml(template, source);
    const url = source.match(/rel="canonical" href="([^"]+)"/)[1];
    for (const key of ["description", "og:title", "og:description", "og:url", "twitter:title", "twitter:description"]) {
      const values = [...html.matchAll(new RegExp(`(?:name|property)="${key}" content="([^"]*)"`, "g"))];
      assert.equal(values.length, 1, `${route}: ${key} must be unique`);
      const expected = source.match(new RegExp(`(?:name|property)="${key}" content="([^"]*)"`))[1];
      assert.equal(values[0][1], expected, `${route}: ${key} must match page`);
    }
    assert.equal([...html.matchAll(/<title>/g)].length, 1);
    assert.equal([...html.matchAll(/rel="canonical"/g)].length, 1);
    assert.ok(html.includes(`property="og:url" content="${url}"`));
    assert.ok(html.includes('name="google-site-verification"'));
  }
});