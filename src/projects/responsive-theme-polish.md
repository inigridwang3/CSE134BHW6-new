---
title: Responsive Layout and Theme Polish
date: 2026-11-28
summary: Responsive styles, light/dark theme tokens, and visible keyboard focus across every page.
role: Front-End Developer
stack: CSS custom properties, JavaScript
topics: [css, theme, keyboard, accessibility, responsive]
showActivity: true
scripts:
  - /assets/js/repo-activity.js
---
## What changed

The site uses CSS custom properties for color, spacing, and type so that a single `data-theme` attribute switches between light and dark. The theme choice is saved in `localStorage` and applied before first paint to avoid a flash.

Layouts were checked at narrow widths, and every link, button, and form control has a visible focus outline so the site can be used by keyboard alone.
