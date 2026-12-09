# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page animated three.js presentation of Gitar (AI code review that pushes fixes to the PR) for a tech/manager audience. No build step, package manager, linter or tests: `index.html` is the whole app. Open it directly (`open index.html`); it needs internet for three.js and its addons (jsDelivr import map, `three` and `three/addons/`, pinned 0.160.0) and Google Fonts. It also needs `design/gitar/` beside it (it links `tokens.css` and the logo SVG by relative path).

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
- **Beats drive the scene.** `BEATS[<data-beat>]` holds numeric targets (`speed`, `inflow`, `auto`, `autoMid`, `assist`, `neck`, `bore`, `tube`, `pr`). On a beat change, `jumpTo` snaps `live` to the beat and re-runs the sim from empty (`warm(15)`), so every dot is already where that mode puts it; the sim/scene read only `live`. `speed` scales sim time against wall-clock time per view (Today 0.85, Gitar 0.5). Every beat must define every key (a missing key eases to `NaN`). Add a slide by adding a chapter plus a matching `BEATS` entry.
- **One 3D scene that morphs, not one per slide:** a glass pipe (a `LatheGeometry` turned onto the x axis, a fresnel-rim `ShaderMaterial` so it reads as glass on paper; the bypass is a robotised `TubeGeometry`: a few wide metallic open joint collars skinned with the Gitar mark (drawn from the SVG path data into a canvas texture, since a file:// page cannot upload an image to WebGL; the canvas takes the band's circumference:width ratio so texels stay square and the mark keeps its ratio), each with a thin green status ring that chases in the flow direction, and a conveyor rail on its floor; it is built by `buildRobot()` directly at `x * SX` (not scaled like `pipe`, which would flatten it on the bends) and rebuilt when `SX` changes). The main pipe is kept light (faint rim, ribs half-way between ink and paper) so the purple Gitar zone and bypass stand out; do not darken it back to ink. Coding agents pour PRs in on the left (`inflow`), human review is the narrow throat in the middle (a 1D queue, each PR waits `SERVE` seconds, four reviewer rings), shipped PRs leave on the right. `assist` shortens review of critical PRs (larger dots, purple ring); `auto` is the share of routine PRs that take Gitar's purple bypass channel straight to merge. Throughput emerges from the sim, no hard-coded numbers.
- **Review lens.** In the Gitar view the Gitar reviewer icon at the throat is a `<button>` (lens badge) that opens `<dialog id="lens">`; the purple "See what Gitar checks" CTA (`[data-lens]`) opens the same dialog and, on hover, swells the lens in the pipe so the two read as one control. The dialog is an SVG schema built by `buildSchema()` from `LENS_NODES` (wide: In the PR left, Beyond the PR right, a Jira-logo Functional Validation tile, a CI Failures tile and a Knowledge tile side by side under the PR card, lit last; ≤760px: stacked, no side wires). The Jira mark uses Jira's own blue (`--jira`, scoped to `#lens`), the one allowed non-token colour, since it is a third-party logo. `openLens()` lights each node in turn (`.on` then `.done`) on a 1.5s timer. Categories come from docs.gitar.ai (Code Review, Cross-PR, Cross-Repo, Agentic Security, CI Failure Analysis, Knowledge pages); keydown ignores slide keys while the dialog is open.
- **The sim is 1D, the render is 3D.** The sim only knows `x` and a lane `off`; the render spreads lanes over the pipe's round cross-section (`prZ`). PRs are lit spheres with a camera-facing border ring; bug/lock/skull glyphs, ripples and rings face the camera (`camera.quaternion`), so keep `world` unrotated.
- **Camera.** `OrbitControls` (drag orbit, right/shift-drag pan, wheel zoom to cursor). While `userView` is false the camera eases to `frameGoal()`: a fixed 3/4 angle (`CAM_DIR`), a distance that fits `fitLo..fitHi` into the free screen area, and `setViewOffset` to centre the scene in that area (under the copy when wide, above it on phones). Any drag/wheel sets `userView` (body class `moved` shows the Reset view button); Reset view, `R` and a slide change clear it. Wide screens stretch x by `SX`: only the `pipe` group is scaled, round things are placed at `x * SX`, so they stay round. No drop shadows (design system), so depth comes from lighting, fog and a faint floor grid.
- **Text never goes in WebGL.** Pipe labels are DOM elements repositioned each frame by projecting 3D points to screen space (hidden when behind the camera).
- Keep: `scene.background` (not `setClearColor`), pixel ratio capped at 2, seeded RNG instead of `Math.random`, loop paused when the tab is hidden, `prefers-reduced-motion` respected, WebGL-failure fallback, `<html data-scene="ready">` set after the first frame.
- Below 760px the copy moves to the bottom and the scene frames above it. On phones the bottom labels already overlap (pre-existing).

## Previewing / verifying

`node tools/shoot.mjs "file://$PWD/index.html#gitar" /tmp/out` drives headless Chrome over CDP in real time at 1440x810 and writes `-default`, `-orbit`, `-zoom`, `-pan`, `-reset` PNGs, printing whether the scene loaded and whether the orbit and reset toggled `userView`. `W=390 H=844 MOBILE=1` for phone width (its drags assume a wide viewport). Deep links (`#today`, `#gitar`) pick the slide. Do not use Chrome's `--screenshot --virtual-time-budget`: the endless render loop keeps virtual time from finishing, and the window starts at ~756px wide, so you get the phone layout or a hang. Swiftshader renders ~16-24 fps, so the numbers it prints are not real-GPU performance.

## Open items

The CTA button links to `https://gitar.ai` (a guess), and the manager/developer benefit lines and the auth-header code example are illustrative copy, not sourced claims. Confirm with the user before treating them as final.
