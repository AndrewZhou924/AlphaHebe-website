// Content snapshots for review-only twin routes. See CELESTIAL-PREVIEW.md for provenance.
export interface ProjectContent {
  id: 'apollo' | 'diana' | 'hebe'; name: string; subtitle: string;
  paper: string; paperNote: string; code: string; docs: string;
  frameworkTitle: string; intro: string; demos?: {label: string; text: string; gif: string}[]; overview: string; overviewCaption: string; exploreTitle: string;
  stages: {short: string; title: string; description: string; image: string; caption: string; link: string}[];
  startTitle: string; startDescription?: string; startDocs: string;
  setup: {title: string; code: string}[]; examples: {title: string; language: string; code: string}[];
  authors: string; citation: string;
  // Local editorial preview; the reviewed content snapshot remains available.
  overviewSummary?: string;
  showcases?: ShowcaseModule[];
  features?: {category: string; capabilities: string; link?: string}[];
  results?: {title: string; images: {src: string; caption: string}[]}[];
  resultNote?: string;
  exampleNote?: string;
  resourceLinks?: {label: string; href: string}[];
}

export interface ShowcaseModule {
  // Unique, stable anchor; reserved page anchors must not be reused.
  id: string;
  title: string;
  description?: string;
  media: {kind: 'image'; src: string; alt: string} | {
    kind: 'video'; src: string; poster: string;
    captionTrack: string; transcript: string;
  };
  link?: {label: string; href: string};
}

