# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

`geolinks` is a small, dependency-free TypeScript library (published to npm as `geolinks`) that turns a coordinate (`{lat, lng, zoom?, title?, language?}`) into links to map and geo services (Google Maps, OSM, Bing, Yandex, Mapillary, …), and parses coordinates back out of some URLs.

## Commands

```bash
npm ci                 # install; the `prepare` script also runs the build (tsc → lib/)
npm run build          # tsc, outputs lib/*.js + lib/*.d.ts
npm test               # jest (ts-jest), tests in src/__tests__/
npm test -- -t 'getLink osm'                    # single test by name
npm test -- src/__tests__/Resources.test.ts     # single file (plain `npx jest` misses jestconfig.json and finds nothing)
npm run lint           # tslint (tslint:recommended + prettier config)
npm run format         # prettier: 120 cols, single quotes, trailing commas
```

## Architecture

Two source files in `src/`:

- `Resources.ts` — the data: `resources`, an ordered array of `{id, template, tags?}`, plus `resourcesHash` (id → resource). Adding a service means adding an entry here. Templates are URLs with `{placeholder}` fields.
- `Geolinks.ts` — the public API (`getLink`, `getResourceList`, `parseUrl`):
  - `getLink(resourceId, data)` looks up the template and replaces each `{...}` field via the `converters` map (decimal degrees, DMS parts, N/S/E/W, OSM zoom, URL-encoded title, language, bounding box). A placeholder without a converter is left in the URL as-is (e.g. `{span}` in the Yandex template).
  - `getLink` does **not** apply `defaultData`; a missing `zoom` renders as `undefined` in the URL, and an existing test asserts exactly that.
  - `parseUrl(url)` tries the regexes in `parsers` in order (geohack, Google Maps `@lat,lng,zoomz`, plain `lat,lng`) and fills gaps from `defaultData`.
  - `getResourceList()` returns `{id, tags}` in array order; a test asserts the first entry is `bing`, so reordering `resources` affects it.

`resourcesHash` is built with a reduce, so a duplicate `id` silently overrides the earlier one (`geolocator` currently appears twice).

## Legacy files

`dist/` (browser bundle) and `Tests/` (QUnit + jQuery runner) are from the 2015 JavaScript version. They are not built or run by any script, and `dist/` is in `.gitignore` even though old copies are tracked. `.travis.yml` is likewise obsolete. Current code and tests live only in `src/`.

## CI

`.github/workflows/ci.yml` runs build, tests and lint on Node.js 24 and 26 for every pull request and push to `master`.

## Releasing

The npm package ships only `lib/` (`files` in package.json). Releases go through `.github/workflows/publish.yml`, which runs on a pushed version tag (`v1.2.3` or `1.2.3`), checks the tag matches `package.json`, then builds, tests, lints and runs `npm publish`. The usual flow is `npm version patch|minor|major`: its `preversion` lints, `version` formats `src/`, and `postversion` pushes the commit and tag. `master` is branch-protected (PR required, admin bypass allowed, no force pushes).
