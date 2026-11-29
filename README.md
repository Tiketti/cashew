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

## Where things live

- `src/content.ts`: all copy, the tracklist and the Instagram handle
- `src/assets/ascii/hero.txt`: the hero ASCII art (generated, but committed)
- `public/photos/`: track photos. Reference them as `/photos/name.jpg` in `content.ts`
- `src/styles.css`: everything visual

## Photos and art

No AI art. The look comes from your own material:

- **ASCII hero:** shoot a nut on white paper, then run `pnpm ascii photo.jpg`.
- **Track photos:** drop them into `public/photos/` and show in full colour. Shrink them for the web first, which also strips location data:

  ```bash
  magick in.jpg -auto-orient -resize '1280x1280>' -strip -interlace JPEG -quality 78 out.jpg
  ```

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

Setup, all in Cloudflare:

1. Add both domains as zones (point the registrar's nameservers at Cloudflare if they were bought elsewhere).
2. In the Pages project, add `casheweverythingaroundme.com` under **Custom domains**.
3. In each zone, add proxied DNS records for the hosts that only redirect: `AAAA` with content `100::` for `@` and `www` in `casheweverything.com`, and for `www` in `casheweverythingaroundme.com`.
4. In each zone, add a **Redirect Rule**: when the hostname is one of the redirecting hosts, do a dynamic 301 to `concat("https://casheweverythingaroundme.com", http.request.uri.path)` with "Preserve query string" on.

`index.html` carries `<link rel="canonical">` for the apex.
