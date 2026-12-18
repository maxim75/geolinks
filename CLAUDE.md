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

`src/` is split into small modules:

- `Geolinks.ts` — the package entry point (`main`). It exports `getLink`, `getResourceList` and `parseUrl` (backed by `defaultGeolinks.ts`), plus everything needed to extend the library. `Resources.ts` re-exports `resources` and `resourcesHash` for code importing `geolinks/lib/Resources`. Keep both files thin.
- `catalog/` — the built-in resources (`{id, template, tags?}`), one file per category (`maps`, `imagery`, `osm`, `wikimedia`, `photos`, `transport`, `realEstate`, `weather`, `tools`, `geoformats`, `regional`). `catalog/index.ts` lists them in `defaultResources`, and that order is what `getResourceList()` returns. A test asserts `bing` is first. **Adding a service:** define it in its category file, add it to the list in `catalog/index.ts`, and add a row to its group's table under "Services" in `README.md` (`Readme.test.ts` checks every id has one).
- `createGeolinks.ts` — `createGeolinks({resources?, converters?, parsers?})` builds an independent instance. Each option replaces its default, so callers spread the exported defaults (`[...defaultResources, mine]`). `getLink` looks ids up with `hasOwnProperty`, and `resourcesHash` keeps the last entry for a repeated id; a test asserts that ids are unique.
- `template.ts` — `fillTemplate` replaces each `{name}` using the converter of that name. A placeholder without a converter is left in the URL as-is (e.g. `{span}` in the Yandex template).
- `converters.ts` — the built-in placeholders, keyed **without** braces: decimal degrees, DMS parts (also decimal minutes and packed `272930N`), N/S/E/W, zoom, map scale and camera altitude (both derived from zoom), title, language, bounding box, and national grid coordinates (UTM, British National Grid, Swiss LV95, Lithuanian LKS-94, all in whole metres). The DMS, scale, grid and bounding-box maths lives in `geo/`; `geo/transverseMercator.ts` is tested against Ordnance Survey's worked example.
- `parsers/` — one file per URL parser, with `defaultParsers` tried in order (geohack, Google Maps `@lat,lng,zoomz`, plain `lat,lng`). `parseUrl` fills gaps from `defaultLocation`.
- `types.ts` — the shared interfaces.

`getLink` does **not** apply `defaultLocation`: a missing `zoom` renders as `undefined` in the URL, and a test asserts exactly that.

`src/__tests__/Golden.test.ts` snapshots every resource's link at three points, plus `getResourceList()` and `parseUrl` results. A refactor must leave the snapshot unchanged. A deliberate change to a resource updates it with `npm test -- -u`; review the snapshot diff before committing it.

macOS checkouts are case-insensitive, so a folder can't be named `resources/` next to `Resources.ts`; that is why the folder is `catalog/`.

## Legacy files

`dist/` (browser bundle) and `Tests/` (QUnit + jQuery runner) are from the 2015 JavaScript version. They are not built or run by any script, and `dist/` is in `.gitignore` even though old copies are tracked. `.travis.yml` is likewise obsolete. Current code and tests live only in `src/`.

## CI

`.github/workflows/ci.yml` runs build, tests and lint on Node.js 24 and 26 for every pull request and push to `master`.

## Releasing

The npm package ships only `lib/` (`files` in package.json). Releases go through `.github/workflows/publish.yml`, which runs on a pushed version tag (`v1.2.3` or `1.2.3`), checks the tag matches `package.json`, then builds, tests, lints and runs `npm publish`. The usual flow is `npm version patch|minor|major`: its `preversion` lints, `version` formats `src/`, and `postversion` pushes the commit and tag. `master` is branch-protected (PR required, admin bypass allowed, no force pushes).
