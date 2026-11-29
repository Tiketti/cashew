# PähkinÄiä — Cashew Everything Around Me

One-page static site for PähkinÄiä smoked nuts. React + TypeScript + Vite + plain CSS, linted and formatted with Biome, hosted on Cloudflare Pages.

## Day-to-day

Requires Node 24 (`.nvmrc`) and pnpm. The pnpm version is pinned in `package.json` (`packageManager`), and Corepack picks it up automatically. To bump it: `corepack use pnpm@latest`.

| Command                          | What it does                                        |
| -------------------------------- | --------------------------------------------------- |
| `pnpm install`                   | Install dependencies                                |
| `pnpm dev`                       | Dev server with hot reload (http://localhost:5173)  |
| `pnpm build`                     | Type-check, then build to `dist/`                   |
| `pnpm preview`                   | Serve the built `dist/` locally                     |
| `pnpm typecheck`                 | TypeScript only, no build                           |
| `pnpm lint`                      | Biome lint                                          |
| `pnpm format`                    | Biome format (writes files)                         |
| `pnpm check`                     | Biome lint + format + import sorting (writes files) |
| `pnpm ascii <photo> [--cols 64]` | Regenerate the hero ASCII art from a photo          |
| `pnpm og`                        | Render the share card to `public/og.jpg`            |

## Where things live

- `src/content.ts`: all copy, the tracklist and the Instagram handle
- `src/assets/ascii/hero.txt`: the hero ASCII art (generated, but committed)
- `public/photos/`: track photos. Reference them as `/photos/name.jpg` in `content.ts`
- `src/styles.css`: everything visual
- `og.html`, `src/og.tsx`, `src/og.css`: the OpenGraph share card (not part of the site build)

## Photos and art

No AI art. The look comes from your own material:

- **ASCII hero:** shoot a nut on white paper, then run `pnpm ascii photo.jpg`.
- **Track photos:** drop them into `public/photos/` and show in full colour. Shrink them for the web first, which also strips location data:

  ```bash
  magick in.jpg -auto-orient -resize '1280x1280>' -strip -interlace JPEG -quality 78 out.jpg
  ```

## Share card

`public/og.jpg` is the 1200×630 image link previews use. It's the hero poster laid out wide, rendered from `og.html` with the site's real fonts and CSS. After changing the hero, run `pnpm og` and commit the new image. The first time, install the browser it uses with `pnpm exec playwright install chromium`.

## Deploying (Cloudflare Pages + GitHub)

1. Push this repo to GitHub.
2. In the Cloudflare dashboard, go to Workers & Pages, create a Pages project and connect it to the GitHub repo.
3. Build command: `pnpm build`. Output directory: `dist`. Node version comes from `.nvmrc`. Cloudflare detects pnpm from `pnpm-lock.yaml` and uses the version in `packageManager`, so commit the lockfile.
4. Every push to `main` deploys to production. Other branches get preview URLs.

### Domains

Canonical: **casheweverythingaroundme.com**. Everything else 301-redirects to it, keeping the path and query:

| Host                               | Goes to                        |
| ---------------------------------- | ------------------------------ |
| `casheweverythingaroundme.com`     | the Pages project              |
| `www.casheweverythingaroundme.com` | redirect to the apex           |
| `casheweverything.com`             | redirect to the canonical apex |
| `www.casheweverything.com`         | redirect to the canonical apex |

How it's set up (all in Cloudflare; both domains are registered at Porkbun with their nameservers pointed at Cloudflare):

1. Both domains are zones on the Free plan.
2. The Pages project `cashew` has `casheweverythingaroundme.com` as its custom domain, which added a proxied `CNAME` to `cashew-bcd.pages.dev`.
3. The hosts that only redirect have proxied `A` records to `192.0.2.1`, a placeholder that is never reached: `@` and `www` in `casheweverything.com`, and `www` in `casheweverythingaroundme.com`.
4. Redirect rules (Rules → Redirect Rules), 301 with "Preserve query string" on:
   - `casheweverythingaroundme.com`: `https://www.casheweverythingaroundme.com/*` to `https://casheweverythingaroundme.com/${1}`
   - `casheweverything.com`: `https://*casheweverything.com/*` to `https://casheweverythingaroundme.com/${2}`
5. **Always Use HTTPS** is on in both zones, so `http://` requests become `https://` before the rules run.

`index.html` carries `<link rel="canonical">` for the apex.
