# Fortnite event countdown

Two compact countdown banners for the December 5, 2026 Treasure Hours and Out of Time events. Built with the Next.js App Router, React, JavaScript and Tailwind CSS. The static export serves all fonts, artwork and scripts from the same host.

## December 5 schedule

All four times were verified against Epic's announcements. Georgia Time (GET) is UTC+4. Eastern Time on December 5 is UTC−5. Edit the four ISO 8601 strings in [the central event configuration](lib/events.mjs) to change the deadlines.

| Milestone | Eastern | UTC | Georgia Time, ISO 8601 |
| --- | --- | --- | --- |
| Final Treasure Hours begins | 11:20 AM | 16:20 | `2026-12-05T20:20:00+04:00` |
| Final Treasure Hours ends | 1:20 PM | 18:20 | `2026-12-05T22:20:00+04:00` |
| Out of Time doors open | 1:20 PM | 18:20 | `2026-12-05T22:20:00+04:00` |
| Out of Time starts | 2:00 PM | 19:00 | `2026-12-05T23:00:00+04:00` |

The “10× Pirate Tokens” banner refers to Epic's tenfold increase in the **chance of obtaining Pirate Shop Access**. At the start, the timer switches to the time left in Treasure Hours. The live banner shows “DOORS OPEN” for the final 40 minutes before switching to “EVENT IS LIVE.” [Official Treasure Hours announcement](https://x.com/Fortnite/status/2127961681892708470) · [Official Out of Time announcement](https://www.fortnite.com/news/out-of-time-chapter-finale-event-or-december-5)

Each refresh compares the absolute deadline to `Date.now()`. A single timer schedules the next second boundary, pauses while the page is hidden and stops when every displayed countdown reaches its final state. The device's clock determines the displayed time.

## Overlay settings

Append these query parameters to the page URL. Combine them with `&`. The default is a vertical stack of both illustrated banners.

| Parameter | Values | Default |
| --- | --- | --- |
| `event` | `all`, `tokens`, `live` | `all` |
| `layout` | `vertical` (stacked), `horizontal` (side by side) | `vertical` |
| `background` | `artwork`, `transparent`, `black` | `artwork` |
| `scale` | Positive number, e.g. `0.75` or `1` | `1` |
| `animations` | `true`, `false` | `true` |
| `rounded` | `true`, `false` | `true` |

Use a URL directly as a browser source for a video composition. [Stacked artwork](https://ggaming5005.github.io/fortnite-event-countdown/) · [Landscape pair](https://ggaming5005.github.io/fortnite-event-countdown/?layout=horizontal) · [Transparent live countdown with motion off](https://ggaming5005.github.io/fortnite-event-countdown/?event=live&background=transparent&animations=false&rounded=false)

## Local development

Use Node.js 24 and pnpm 11.25.0. From the repository root, run the following and open [localhost:3000](http://localhost:3000/).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

For a production preview at [localhost:8080](http://localhost:8080/), build the export and serve the generated directory. The preview command uses Python 3.

```sh
pnpm build
python -m http.server 8080 --directory out
```

## Deployment

**GitHub Pages.** Set **Settings → Pages → Source** to **GitHub Actions**. Every push to `main` triggers the [Pages workflow](.github/workflows/deploy.yml), which installs the locked dependencies, builds `out/` and publishes it. The workflow obtains the base path from GitHub and passes it to Next.js at build time, including for public artwork URLs. The project-site path for this repository is `/fortnite-event-countdown`.

To redeploy the current `main` and inspect recent runs from the repository root with an authenticated GitHub CLI:

```sh
gh workflow run deploy.yml --ref main
gh run list --workflow deploy.yml --limit 3
```

Use `gh run watch RUN_ID --exit-status` with the ID from the list. The deploy job exposes the published URL. [Deployment history](https://github.com/Ggaming5005/fortnite-event-countdown/actions/workflows/deploy.yml)

**Vercel or another Next.js host.** Import the repository, select the **Next.js** framework preset, choose Node.js 24 and leave `NEXT_PUBLIC_BASE_PATH` unset for a root-domain deployment. Use `pnpm install --frozen-lockfile` and `pnpm build`. With a generic static host, publish the contents of `out/`. For a subdirectory host, set `NEXT_PUBLIC_BASE_PATH` to its leading-slash path without a trailing slash before building. [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs) · [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)

## Artwork and credits

Use the information button on the countdown page to view the artwork credits.

- [Treasure Hours banner asset](public/art/treasure-hours.webp) and the [chart texture](public/art/chart.webp) are cropped from Epic's Treasure Hours promotion. The chart has been graded to warm umber around the original gold token and encoded as WebP. [Official post](https://x.com/Fortnite/status/2127961681892708470/photo/1) · [Original image](https://pbs.twimg.com/media/HYgJVZtbgAAGRxm.jpg?format=jpg&name=orig)
- [Out of Time banner asset](public/art/out-of-time.webp) uses Epic's widescreen Out of Time promotional image from the Fortnite homepage carousel on December 5, resized and compressed locally. [Official Fortnite homepage](https://www.fortnite.com/) · [Original image](https://cms-assets.unrealengine.com/cm6l5gfpm05kr07my04cqgy2x/output=format:webp/cmx0uv4s3q4r407og95q56gdc)
- Barlow Condensed is bundled locally under the SIL Open Font License 1.1. [Barlow project](https://github.com/jpt/barlow) · [Bundled license](app/fonts/OFL.txt)

This free, noncommercial fan project uses Fortnite artwork under [Epic's Fan Content Policy](https://legal.epicgames.com/epicgames/fan-art-policy).

Portions of the materials used are trademarks and/or copyrighted works of Epic Games, Inc. All rights reserved by Epic. This material is not official and is not endorsed by Epic.
