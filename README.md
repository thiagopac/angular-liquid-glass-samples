# Angular Liquid Glass Samples

Sample Angular application with one focused demo page for each component exported by `angular-liquid-glass`.

Included demos:

- `Card`
- `Button`
- `Dropdown`
- `Accordion`
- `Icons`
- `Nav`
- `Spinner`
- `Toggle`

## Run with npm package

Use the published package from npm:

```bash
npm install
npm start
```

## Run against the local library build

Use the sibling library at `../../angular-liquid-glass`:

```bash
npm install
npm run start:local
```

This script builds the local library first and then serves the samples app with path aliases from `tsconfig.app.local.json`.

## Scripts

```bash
npm start
npm run start:local
npm run build
npm run build:local
npm test
```

## Notes

- `npm test` is passing locally.
- On this macOS environment, `ng build` may hit the same native Angular builder crash seen in the docs app. If that happens, validate the production build in CI/Linux.
