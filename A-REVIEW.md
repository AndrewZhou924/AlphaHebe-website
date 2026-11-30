# Optimized homepage integration

## Native result figures — latest revision

Both optimized result figures now use server-rendered inline SVG. Following the user's instruction to trace the existing figures without changing their data, all 36 printed mean labels, original method order and colors, three-panel layouts, truncated axes, best-value emphasis and sample-SD whisker shapes are retained. `results-figure-data.json` records the source PNG hashes and measured bar/axis/whisker geometry. Whisker endpoints are geometric approximations within about half a pixel in the 1800×538 viewBox; numerical SDs and seed values were not recovered or invented. The snapshot qualifiers and captions remain intact.

Both charts share the complete-chart enlargement dialog, with a named keyboard-scrollable region. Typecheck, production build, all 36-label and geometry checks, desktop/mobile screenshots, keyboard enlargement, page interactions, copy success/failure, fragment links, overflow and SPA remount checks passed. Original image assets and `/p-preview/` remain historical evidence. No experiment, merge or production deployment is included. The initial raster-integration notes below describe the earlier state.

The local `hebe` homepage integrates the user-supplied `alphahebe-website.html` from `alpha-three-websites.zip`, on PR head `45730abf0c50dfd42ae0f622a0d3f5b134bc3333`. Layout, diagrams, examples and compressed figures follow that file. Input and image hashes are recorded in `src/components/OptimizedHome/provenance.json`.

The page remains part of the existing Docusaurus app. Markup is server-rendered from `markup.ts`; styles are scoped to the homepage, and interaction listeners/observers are removed when leaving it. No new runtime dependency is introduced. `/p-preview/` retains the original P implementation and content; it is a historical comparison, not a synchronized copy of the optimized homepage.

Corrects the protocol-link description to match task assets, scorer prerequisites and validation boundaries. The supplied compressed figures and experimental qualifiers are preserved. Clipboard controls report success only after copying succeeds and give an explicit failure message otherwise. No model experiments or deployment configuration changes are included.

Local validation (2026-11-30): `npm run typecheck`, `npm run build`, and `git diff --check` passed. Chrome checks cover 390/760/1024/1440 px, all interactive diagram nodes and code tabs, copy success/failure, figure dialogs where present, fragment links, duplicate IDs, and two SPA round trips through `/p-preview/`. No browser runtime errors or viewport overflow were observed. Desktop and phone screenshots were compared with the supplied HTML; the hero geometry and typography match. P remains noindex and its source is unchanged. Other browser engines and model execution were not tested. Validation preceded submission to the existing review PR. No merge or production deployment is included.

## Language, logic, results and navigation consistency review

Clarified diagnosis, artifact-version selection and setup order; retained all result qualifiers and values. Project navigation consistently uses the three website origins, while explicit GitHub links keep repository targets. Wrapped code-tab indicators follow the active tab geometry; the Apollo/Hebe mobile flow arrows retain their downward direction after selection. The current local typecheck, production build and browser regression checks passed. The initial input comparison above describes the original integration; later label/content changes are intentional and recorded in the consistency review. AlphaHebe HTTPS availability and the external Diana memory-documentation conflict remain external follow-ups. No remote publication was performed.

## Interface copy polish

Removed forced uppercase from the current homepage labels, headings, table headers and diagram controls. Labels now use sentence case with tighter letter spacing; project names, technical acronyms, literal commands and formal citation titles retain their spelling. Introductory copy and interactive descriptions use shorter, more natural sentences. Result datasets, figure structure, links, anchors, code blocks and copied citations are unchanged. Typecheck, production build, desktop/mobile screenshots and the existing interaction checks passed; no uppercase text-transform remains in the current homepage. The historical comparison page is retained. This revision is intended for the existing review PR; no merge or production deployment is included.
