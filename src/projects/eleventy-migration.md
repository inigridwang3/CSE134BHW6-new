---
title: Portfolio Eleventy Migration
date: 2026-11-10
summary: Moved the whole portfolio into Eleventy with a shared layout, shared navigation, and one build.
role: Developer
stack: Eleventy, Nunjucks, Markdown
topics: [eleventy, ssg, layouts, migration]
showActivity: true
scripts:
  - /assets/js/repo-activity.js
---
## What changed

The hand-written HTML pages each repeated the header, navigation, and footer. They now share `src/_includes/base.njk`, `nav.njk`, and `footer.njk`, and navigation items live in one data file, `src/_data/site.js`.

Project entries are Markdown files in `src/projects/`. Eleventy builds the project index and one detail page per entry from the same front matter.
