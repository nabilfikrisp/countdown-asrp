# Promotion countdown

A single-page React, TypeScript, and Vite countdown. It uses the device clock to count toward one configured moment, then reveals a congratulations card.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local address. Run `npm run typecheck` to check TypeScript and `npm test` for countdown behavior checks. Build the static site with `npm run build`; the deployable files are written to `dist/`. Preview that build with `npm run preview`.

## Deploy to GitHub Pages

Run `pnpm run deploy` to build the site and publish `dist/` to the `gh-pages` branch on `origin`. In the GitHub repository's Pages settings, select **Deploy from a branch** with `gh-pages` and `/(root)`. Use `pnpm run redeploy` to build and publish subsequent updates.

## Code layout

`src/main.tsx` only starts React and loads global styles. `src/app` composes the page, `src/config` owns typed runtime loading and validation, `src/features/countdown` separates pure time math, the clock hook, and timer UI, and `src/features/reveal` owns the greeting and reveal effects. The reusable mascot is in `src/components`; shared tokens and base styles are in `src/styles`, with countdown and reveal styles beside their features.

Local modules, CSS, images, and the HTML entry use relative paths (`./` or `../`). npm packages and Node built-ins use their normal bare imports; this project has no local path aliases.

## Rebuild the mascot

Run `pnpm run build:mascot` to export both mascot PNGs. See [the mascot source guide](scripts/mascot/README.md) for the editable head layer and portrait crop instructions.

## Edit the visitor copy

Change `public/copy.json` and reload the page. Set the `name` and `jobTitle` values once. Use `{name}` and `{jobTitle}` in any sentence that should use them. Keep the keys in English. Visitor-facing sample wording is casual Indonesian. `timeUnits` controls the four labels beneath the timer.

## Set the promotion time

Change `targetAt` in `public/countdown.json` to an ISO 8601 timestamp with an explicit UTC offset, for example `2030-01-01T12:00:00+07:00`. That timestamp is a sample placeholder, not a real promotion date. `timeZone` controls how the moment is displayed and defaults to `Asia/Jakarta`. Countdown math always uses the device clock and the absolute timestamp, so people in other time zones still count down to the same instant.

If `countdown.json` is missing, the page explains where to add it. An invalid timestamp displays a correction hint; an invalid display zone falls back to Jakarta. If `copy.json` is missing or unreadable, the sample copy is used.
