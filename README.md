# Gitar presentation

A single-page, animated three.js presentation of Gitar, the AI code reviewer that pushes fixes to the PR. It is written for a tech and manager audience.

## Run it

No build, no install. Open the page in a browser:

```
open index.html
```

You need an internet connection, because three.js (0.160.0, from jsDelivr) and Google Fonts load from their CDNs. Keep `design/gitar/` next to `index.html`: the page links its `tokens.css` and logo by relative path.

## Present it

| Key | Action |
|---|---|
| Arrow keys, Page Up/Down, Space | Previous or next slide |
| `F` | Toggle fullscreen |
| `#today`, `#gitar` | Deep link to a slide |

## The slides

1. **Today** (`#today`): "Agents write more. Humans review the same." Coding agents pour PRs into a pipe, and human review is the narrow throat where they queue.
2. **With Gitar** (`#gitar`): "More PRs shipped." Gitar reviews every PR. Routine PRs take a purple bypass straight to merge, and critical PRs get a faster, Gitar-assisted human review.

The 3D scene is one pipe that morphs between slides. Throughput comes from a small simulation; no numbers are hard-coded.

## Repository layout

```
index.html       the whole app: markup, styles, scene and simulation
design/gitar/    Gitar design system (tokens, components, logo); read its README before styling
CLAUDE.md        notes for working on the code with Claude Code
```

## Before sharing

The CTA link (`https://gitar.ai`), the manager and developer benefit lines and the auth-header code example are placeholder copy. Confirm them before presenting the deck as final.

## License

Copyright (C) SonarSource Sàrl. All rights reserved. See [LICENSE](LICENSE).
