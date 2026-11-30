# AlphaHebe website

Docusaurus 3.9.2 / React 19. Reuses the Apollo/Diana identity template with the original green H vector logo. This is a review candidate, not a deployed site.

## Development

Node 20 or newer. Run `npm ci`, `npm run start`; validate with `npm run typecheck` and `npm run build`. Serve `build/` with `npm run serve`. Set `SITE_URL` to the approved production origin before deployment. No hosting workflow or domain is provisioned here.

## Content and review

Public content source: https://github.com/tmlr-group/AlphaHebe/tree/646291b12e143434a5e47195e2353e2c0e50d2e1

Update `src/data/hebe.ts` from the public release README and copy original figures into `static/img/hebe/`. Preserve experiment qualifiers (Apollo's November 28 snapshot includes unfinished runs), commands and license links. No private draft, invented paper/citation or experimental claims are included. The lifecycle, features, results and examples are separate data fields; future reviewed GUI media can use the optional showcase component.

The repository was empty and had no existing contribution policy, framework, PR template or deployment requirements. The initial main commit only establishes a review base; the complete site is proposed in a feature PR. Browser visual checks were performed on the identical local template before migration; the standalone package requires reviewer visual acceptance before publishing.
