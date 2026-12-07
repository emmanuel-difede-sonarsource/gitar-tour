# Gitar

AI code review that fixes your code. Gitar goes past comments: it pushes the fix for broken builds, failing tests and review feedback straight to the pull request.

This system recovers the Gitar brand as it shipped before the Sonar acquisition. Values come from the live docs site (docs.gitar.ai, whose config sets primary `#6d2a78` and accent `#f19ffe`) and from the Gitar presentation DESIGN.md, whose colours were lifted from the product's own `gitar-web/app/globals.css`. Logos are the original vector files from the Gitar brand folder.

## Voice and content

- **Lead with the outcome.** "Gitar pushed fix → CI passing", not "Gitar can help you analyze failures".
- **Fixes, not comments.** The core contrast in every message: other tools stop at a comment; Gitar ships the change.
- **Plain, developer-literal language.** Name the real thing: the failing test, the missing auth header, the PR. Show before/after code rather than adjectives.
- **Short.** Headlines run 3 to 7 words; keep line length 16 to 34 characters on titles.
- Lower-case wordmark ("gitar") in the logo only; in running text write **Gitar**.

## Visual foundations

The house style in one line: **editorial, calm and typographic**: warm paper, purple-black ink, a dramatic serif title with one purple-italic emphasis phrase, and mono rails framing the page like a dossier.

### Colour

- `purple` is the structural brand colour. `green` (resolved, automated, alive) and `pink` are emphasis only: a stat, a highlight, one word. If everything is accented, nothing is.
- Text is `ink`, a purple-black (`#2c0f31`), never neutral black. That one detail keeps the warm paper from reading as a generic cream essay.
- Meaning colours: `resolved` (green) = passing / fixed; `attention` (orange) = unresolved / risk. Neither more than once per view.
- Two themes: **Light (Warm Ink)** on `bg` paper, and **Dark (Product)**, a near-black with a tonal purple-grey text ladder where `accent` brightens to violet `#a855f7`.
- Charts use `chart-1` … `chart-5` in order (PRs, Review, CI, Comments) so a chart anywhere matches a chart in the app. Need another hue? It's a chart series, not a new colour.
- A Sonar co-brand variant exists for joint decks (navy `#10131f`, Sonar blue `#126ed3`); it is not a theme here, and its hexes need confirming against the Sonar brand kit.

### Type

Four faces, each with a meaning. Don't collapse the roles.

| Role | Face | Use |
|---|---|---|
| Hero display | DM Serif Display | `stat`, `title`, `quote`. Only ever huge. |
| Editorial | Newsreader | `heading`, `lead`, italic `caption`: the human voice |
| Sans | Geist | `body`: narration and UI (the product font, deliberately not Inter) |
| Mono | Geist Mono | `kicker`: rails, code, data, numbers |

Serif is intent, mono is the code, sans is the story between them. Tighten display tracking to about -0.02em; keep body near 0. All four load from Google Fonts.

### Shape, space, depth

- Radius: `radius-base` 8px for controls, `radius-card` 12px for cards, `radius-pill` for badges.
- Spacing: the Tailwind scale (`space-1` 4px … `space-16` 64px). Generous; let layouts breathe.
- **No drop shadows.** Depth is a `rule` hairline plus the `surface` tint.

### The signature: the pulse

Gitar's mark lives on as **the pulse**: a thin EKG-style line that draws on under a title and ends in a live `green` blip; on a closing moment it resolves to a flat line and a merge dot. One pulse per view, max. It replaces any generic accent bar, so everything around it stays quiet.

### Motion

Fast and tasteful. Entrances fade with a 14px rise in 300 to 500ms on `cubic-bezier(0.22, 1, 0.36, 1)`; never ease-in. Stagger groups 40 to 70ms apart. Animate transform and opacity only. The pulse draw (~1.1s) is the only ambient motion. Under reduced motion keep the fades, drop the rise and render the pulse drawn and still.

### Diagrams

Line-art, not clip-art: 1.6px strokes in `ink`, no fill. Colour means something: one `attention` dot marks the risk; the one emphasised card is inverted (`ink` fill). Everything else stays monochrome.

## Iconography and logos

- **Logos** group: the lockup (wave icon + "gitar" wordmark) in ink for light grounds and cream for dark grounds, and the icon alone in purple or cream. Never recolour, outline or stretch them; give the lockup clear space of at least the icon's stem width.
- **Pulse** group: the animated pulse mark, ink and cream.
- No icon set was part of the source. For UI icons use a thin-stroke line set at 1.5 to 1.6px in `ink` or `muted`.

## What the consumer provides

Load the four Google Fonts (DM Serif Display, Newsreader, Geist, Geist Mono). This system has tokens, type styles and logos; it ships no components yet.
