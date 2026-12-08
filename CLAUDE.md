# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page animated three.js presentation of Gitar (AI code review that pushes fixes to the PR) for a tech/manager audience. No build step, package manager, linter or tests: `index.html` is the whole app. Open it directly (`open index.html`); it needs internet for three.js (jsDelivr import map, pinned 0.160.0) and Google Fonts. It also needs `design/gitar/` beside it (it links `tokens.css` and the logo SVG by relative path).

Do not use the `create-3d-website` skill here: it is Sonar-branded and the user explicitly declined it. Gitar's own design system is the brand.

## Design system (`design/gitar/`)

Exported from Claude Desktop (not editable from this session; Artifacts are unavailable behind the Portkey gateway). Read `design/gitar/README.md` before styling anything. Non-obvious rules:
- Take colours, type and spacing from `tokens.css` CSS variables (`--ink`, `--purple`, `--green`, `--attention`, ...), never hard-coded hex. In JS, read them with `getComputedStyle` as `index.html` does.
- Light theme (warm paper, purple-black `--ink`, never neutral black) by default; dark is `data-theme="dark"`.
- No drop shadows. One pulse mark per view. `--green` is fill/blip only (fails as text on light; use `--resolved` for green text). `--attention` orange = unresolved, at most once per view.
- Four fonts, fixed roles: DM Serif Display (titles, one purple-italic phrase), Newsreader (lead/caption), Geist (body), Geist Mono (kickers, code).
- Write "Gitar" in running text; lowercase wordmark only in the logo. No figures or claims that aren't sourced.

## How `index.html` works

- **Chapters = slides.** Each `<section class="chapter" id data-beat>` is one full-viewport scroll-snapped slide. An `IntersectionObserver` sets the active chapter; `.active` triggers the `.reveal` fade/rise and the pulse draw-on. Arrow/PageUp/PageDown/Space navigate, `F` toggles fullscreen, deep links are `#id`.
- **Beats drive the scene.** `BEATS[<data-beat>]` holds numeric targets (`speed`, `inflow`, `auto`, `assist`, `camX`, `camZ`, `drift`). On a beat change, `jumpTo` snaps `live` to the beat and re-runs the sim from empty (`warm(15)`), so every dot is already where that mode puts it; the sim/scene read only `live`. `speed` scales sim time against wall-clock time per view (Today 0.85, Gitar 0.5). Every beat must define every key (a missing key eases to `NaN`). Add a slide by adding a chapter plus a matching `BEATS` entry.
- **One scene that morphs, not one per slide:** a pipe. Coding agents pour PRs in on the left (`inflow`), human review is the narrow throat in the middle (a 1D queue, each PR waits `SERVE` seconds, four reviewer rings), shipped PRs leave on the right. `assist` shortens review of critical PRs (larger dots, purple ring); `auto` is the share of routine PRs that take Gitar's purple bypass channel straight to merge. Throughput emerges from the sim, no hard-coded numbers.
- **Review lens.** In the Gitar view the Gitar reviewer icon at the throat is a `<button>` (lens badge) that opens `<dialog id="lens">`; the purple "See what Gitar checks" CTA (`[data-lens]`) opens the same dialog and, on hover, swells the lens in the pipe so the two read as one control. The dialog is an SVG schema built by `buildSchema()` from `LENS_NODES` (wide: In the PR left, Beyond the PR right, a Jira-logo Functional Validation tile, a CI Failures tile and a Knowledge tile side by side under the PR card, lit last; ≤760px: stacked, no side wires). The Jira mark uses Jira's own blue (`--jira`, scoped to `#lens`), the one allowed non-token colour, since it is a third-party logo. `openLens()` lights each node in turn (`.on` then `.done`) on a 1.5s timer. Categories come from docs.gitar.ai (Code Review, Cross-PR, Cross-Repo, Agentic Security, CI Failure Analysis, Knowledge pages); keydown ignores slide keys while the dialog is open.
- **Text never goes in WebGL.** Pipe labels are DOM elements repositioned each frame by projecting 3D points to screen space.
- Keep: `scene.background` (not `setClearColor`), pixel ratio capped at 2, seeded RNG instead of `Math.random`, loop paused when the tab is hidden, `prefers-reduced-motion` respected, WebGL-failure fallback, `<html data-scene="ready">` set after the first frame.
- Wide layout shifts the 3D pipe right (`world.position.x`) so the copy column on the left stays clear; below 760px the copy moves to the bottom. If you change pipe width or camera distance, re-check the right edge against the slide dots.

## Previewing / verifying

Headless Chrome works for screenshots, but it only captures the first viewport and the `IntersectionObserver` always resets to the first slide. To screenshot a specific slide, render a temp copy of `index.html` that hard-codes the active slide and hides the others (replace the `setActive(location.hash...)` call and the `io.observe` line, set `live` to `BEATS['<id>']`, add `.chapter:not(#<id>){display:none}`), then:

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --use-angle=swiftshader --enable-unsafe-swiftshader --allow-file-access-from-files --window-size=1440,810 --virtual-time-budget=6000 --screenshot=out.png file:///.../tmp.html
```

Delete the temp copy afterwards. Real scrolling, phone widths and fullscreen are not covered by this.

## Open items

The CTA button links to `https://gitar.ai` (a guess), and the manager/developer benefit lines and the auth-header code example are illustrative copy, not sourced claims. Confirm with the user before treating them as final.
