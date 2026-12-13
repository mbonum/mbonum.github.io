import test from "node:test";
import assert from "node:assert/strict";
import {
	extractBlogMetadata,
	parseFrontmatter,
	renderBlogIndex,
	slugify,
} from "./content-sync-lib.mjs";

test("slugify converts filenames to stable URL slugs", () => {
	assert.equal(slugify("About My Work.md"), "about-my-work");
	assert.equal(slugify("AI & QA: Notes!"), "ai-qa-notes");
});

test("parseFrontmatter returns metadata and body", () => {
	const parsed = parseFrontmatter(`---
title: Custom Title
description: Custom description
date: 2026-05-16
---

# Body Title

Body text.`);

	assert.deepEqual(parsed.data, {
		title: "Custom Title",
		description: "Custom description",
		date: "2026-05-16",
	});
	assert.match(parsed.body, /# Body Title/);
});

test("extractBlogMetadata uses frontmatter first and inferred fallbacks second", () => {
	const withFrontmatter = extractBlogMetadata({
		filename: "About My Work.md",
		content: `---
title: Public Work
description: Notes on work
date: 2026-05-16
---

# Ignored Heading

First paragraph.`,
		mtime: new Date("2026-01-02T00:00:00Z"),
	});

	assert.equal(withFrontmatter.title, "Public Work");
	assert.equal(withFrontmatter.description, "Notes on work");
	assert.equal(withFrontmatter.slug, "about-my-work");
	assert.equal(withFrontmatter.date, "2026-05-16");

	const inferred = extractBlogMetadata({
		filename: "About My Work.md",
		content: `# About My Work

Orient the reader in 30-60 seconds.`,
		mtime: new Date("2026-01-02T00:00:00Z"),
	});

	assert.equal(inferred.title, "About My Work");
	assert.equal(inferred.description, "Orient the reader in 30-60 seconds.");
	assert.equal(inferred.slug, "about-my-work");
	assert.equal(inferred.date, "2026-01-02");
});

test("renderBlogIndex emits a typed post list in input order", () => {
	const rendered = renderBlogIndex([
		{
			title: "Newer Post",
			description: "Second",
			slug: "newer-post",
			date: "2026-11-02",
			body: "",
		},
		{
			title: "Older Post",
			description: "First",
			slug: "older-post",
			date: "2026-10-31",
			body: "",
		},
	]);

	assert.match(
		rendered,
		/export const BLOG_POSTS: readonly BlogPost\[] =/,
	);
	assert.match(rendered, /"link": "\/blog\/newer-post"/);
	assert.ok(
		rendered.indexOf("newer-post") < rendered.indexOf("older-post"),
		"posts keep their (newest-first) input order",
	);
});