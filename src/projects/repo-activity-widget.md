---
title: Repository Activity Widget
date: 2026-12-05
summary: A Web Component that shows a project's latest commits so visitors can tell at a glance whether it is maintained.
role: Front-End Developer
stack: Web Components, Fetch API, localStorage
topics: [widget, web-component, api, state]
showActivity: true
scripts:
  - /assets/js/repo-activity.js
---
## What it does

`<repo-activity>` fetches recent commits for a GitHub repository and lists them with dates and authors. It is the "Is this project still active?" panel on the project pages.

- **Observed attribute:** `compact` switches between a short list of titles and a longer list with dates and authors. The page button controls it and the choice is saved in `localStorage`.
- **Safe rendering:** all data is inserted with `textContent`, never `innerHTML`.
- **Failure handling:** HTTP errors and network failures show a message and a Retry button that works without a reload.
- **Fallback:** without JavaScript, a link to the commit history on GitHub remains.
