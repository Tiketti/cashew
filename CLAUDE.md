# PähkinÄiä / cashew

One-page static site for PähkinÄiä, a smoked-nuts hobby brand. Canonical domain: casheweverythingaroundme.com. casheweverything.com and both www hosts 301-redirect to it (Cloudflare redirect rule, not code). The name is a pun on "C.R.E.A.M.".

## Stack and rules

- React + TypeScript + Vite + plain CSS. pnpm (version pinned in `packageManager`). Node 24 (`.nvmrc`).
- Biome for lint and format (`pnpm check`). No tests.
- Hosting: Cloudflare Pages via GitHub integration. Build `pnpm build`, output `dist`.
- No AI-generated art. Visuals come from the owner's own photos, CSS/SVG and free fonts.
- Still a raw proof of concept: don't polish unless asked.

## Look: black-and-white xerox poster wall + 90s mixtape

- Only colour: highlighter yellow `--hi` (#f2ff26), used translucent (`--hi-ink`) and multiplied into the paper. Exception: track photos show in full colour.
- Fonts (Fontsource): Anton (headings), Courier Prime (mono/body), Stardos Stencil 700 (the POST NO BILLS stencils), Permanent Marker (hand-written track names).
- Wall: grey concrete with grain. "POST NO BILLS" is stencilled at the top, and again below the last poster. It must never overlap posters.
- Hero poster: h1 "Cashew Everything Around Me" (with "Cashew" highlighted), an ASCII cashew (`src/assets/ascii/hero.txt`, regenerate with `pnpm ascii <photo>`), and a PMRC-style label: WARNING on black, CONTAINS NUTS on a white band, roughly 2:1. The brand name is NOT on the hero.
- Tracklist poster: Side A "Cashew", "Pitmaster P"; Side B "Hickory Heat", "Cold Smokin'". Click a track to show its photo (`public/photos/`, resized to 1280px long edge and metadata stripped with ImageMagick).
- Liner notes poster.
- Tear-off flyer: 8 strips that all read "DEEZ" with a 🥜 on top. Strips 1 and 7 start torn off. Clicking a strip makes it tug, wobble and fall off the bottom of the page, leaving a ragged stub.
- Firefox gotcha: keep the emoji out of vertical text (`writing-mode`); only the word is vertical.

## Where things live

- Copy and content: `src/content.ts`. Markup: `src/App.tsx`. All styling: `src/styles.css`.
- Share card: `og.html` + `src/og.tsx` + `src/og.css`, rendered by `pnpm og` (Playwright) to `public/og.jpg`. Regenerate it when the hero changes.
