# 0002. Plain JavaScript with no build step

- Status: Accepted (written later, records a 2015 decision)
- Date: 2015-03 (recorded 2026-12-02)

## Context
A small student team built the game in a short time. They wanted to open the HTML file and play.

## Decision
Use plain ES5 JavaScript files that `<script>` tags load in a fixed order. Use no npm, no bundler, no transpiler and no framework.

## Consequences
- 🟢 Zero setup. Easy to host on GitHub Pages.
- 🔴 No modules, so everything is global and the script order matters.
- 🔴 No linter, no tests, no minification.
- Revisit if we add tests or tooling. ES modules (`<script type="module">`) need no build step and keep this decision mostly intact.
