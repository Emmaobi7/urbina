import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
const html = readFileSync("dist/index.html", "utf8");
test("static business content and contact methods", () => {
  for (const name of [
    "Residential Cleaning",
    "Commercial Cleaning &amp; Floor Care",
    "Equipment Rentals",
    "Janitorial Supply Sales",
    "Licensed, Bonded, Insured &amp; Trained Staff",
    "tel:+17807126477",
    "mailto:Info@urbina.ca",
    "4924 1st Avenue Unit 202",
  ])
    assert.ok(html.includes(name), name);
  assert.equal(html.match(/<h1>/g)?.length, 1);
});
test("all internal anchors and local assets resolve", () => {
  for (const [, path] of html.matchAll(/(?:src|href)="([/#][^"]*)"/g)) {
    if (path.startsWith("#"))
      assert.ok(html.includes('id="' + path.slice(1) + '"'), path);
    else assert.ok(existsSync("dist" + path), path);
  }
  for (const file of [
    "robots.txt",
    "share.jpg",
    "entrance.webp",
    "courtyard.webp",
  ])
    assert.ok(existsSync("dist/" + file), file);
});
test("indexing and sharing metadata agree", () => {
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(existsSync("dist/sitemap.xml"), !!canonical);
  if (canonical) {
    assert.ok(html.includes('content="' + canonical + 'share.jpg"'));
    assert.ok(
      readFileSync("dist/robots.txt", "utf8").includes(
        canonical + "sitemap.xml",
      ),
    );
  } else assert.ok(html.includes("noindex,nofollow"));
});
