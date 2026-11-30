# AlphaHebe website

Public website for [AlphaHebe](https://alphahebe.org/), built with Docusaurus 3.9.2 and React 19. The homepage presents the optimization lifecycle, capabilities, benchmark results and runnable examples.

## Local development

Use Node.js 20 or newer:

```bash
npm ci
npm run start
```

Validate and preview the production build:

```bash
npm run typecheck
npm run build
npm run serve
```

The production build is written to `build/`.

## Content and sources

Scientific content and source figures follow [AlphaHebe at `646291b`](https://github.com/tmlr-group/AlphaHebe/tree/646291b12e143434a5e47195e2353e2c0e50d2e1).

- `src/components/OptimizedHome/` contains the homepage, interactive guides and native result charts.
- `src/data/hebe.ts` supplies the historical comparison at `/p-preview/`.
- `static/img/hebe/` retains the source figures.
- `src/components/OptimizedHome/provenance.json` records homepage sources; `src/components/OptimizedHome/results-figure-data.json` records chart geometry.

Preserve reported scores, snapshot dates, aggregation rules, commands, source attribution and license links when updating content. Validation records are in [VALIDATION.md](VALIDATION.md) and [A-REVIEW.md](A-REVIEW.md).

## Deployment

Cloudflare Pages builds the `main` branch for [alphahebe.org](https://alphahebe.org/). The Pages project is `alphahebe-website`.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `build` |
| Root directory | `/` |
| Production environment variable | `SITE_URL=https://alphahebe.org` |

`SITE_URL` sets the production origin used in generated site metadata.
