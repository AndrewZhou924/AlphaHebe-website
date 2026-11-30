import React, {useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import CodeBlock from '@theme/CodeBlock';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import type {ProjectContent} from '../../data/celestial';
import styles from './styles.module.css';
import Showcase from './Showcase';
import PreviewCode from './PreviewCode';
import InteractiveHero from './InteractiveHero';
import useInteractivePage from './useInteractivePage';

// Display the original artwork through a viewport; do not redraw the marks.
function BrandMark({project, className}: {project: ProjectContent['id']; className?: string}) {
  const diana = project === 'diana';
  const hebe = project === 'hebe';
  return <svg className={className} viewBox={hebe ? '260 175 745 890' : diana ? '198 168 905 890' : '50 148 1155 930'} aria-hidden="true" focusable="false">
    <image href={hebe ? '/img/brand/green-h-logo.svg' : diana ? '/img/brand/blue-arrow-logo.svg' : '/img/brand/red-a-logo.svg'} width="1254" height="1254"/>
  </svg>;
}

function CopyButton({text, label = 'Copy'}: {text: string; label?: string}) {
  const [status, setStatus] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(text); setStatus('Copied'); }
    catch { setStatus('Copy unavailable — select the text below.'); }
  }
  return <div className={styles.copyControl}><button type="button" onClick={copy}>{label}</button><span role="status">{status}</span></div>;
}

export default function Celestial({content: c, layout = 'research'}: {content: ProjectContent; layout?: 'research' | 'paired' | 'identity' | 'interactive'}) {
  const [active, setActive] = useState(0);
  const [example, setExample] = useState(0);
  const [demo, setDemo] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [figure, setFigure] = useState({src: c.overview, caption: c.overviewCaption});
  const dialog = useRef<HTMLDialogElement>(null);
  const moon = c.id === 'diana';
  const hebe = c.id === 'hebe';
  const interactive = layout === 'interactive';
  const identity = layout === 'identity' || interactive;
  const page = useRef<HTMLElement>(null);
  useInteractivePage(interactive, page);
  const paired = layout === 'paired' || identity;
  const apolloRouteUnused = interactive ? '/interactive-apollo-preview' : identity ? '/identity-apollo-preview' : paired ? '/paired-apollo-preview' : '/solar-preview';
  const dianaRouteUnused = interactive ? '/interactive-diana-preview' : identity ? '/identity-diana-preview' : paired ? '/paired-diana-preview' : '/lunar-preview';
  const apolloRoute = 'https://alphaapollo.org/';
  const dianaRoute = 'https://alphadiana.org/';
  // Reuse the reviewed examples rather than maintain a second set of commands.
  const heroExample = c.examples.find(e => e.title === 'Python API') ?? c.examples[0];
  const heroCode = moon ? heroExample.code : heroExample.code.split('# tool-integrated reasoning\n')[1]?.split('\n\n')[0] ?? heroExample.code;
  const stage = c.stages[active];
  function enlarge(src: string, caption: string) {
    setFigure({src, caption}); dialog.current?.showModal();
  }
  return <Layout title={c.subtitle} description={c.subtitle} noFooter>
    <Head><body className="celestial-preview"/></Head>
    <main ref={page} className={`${styles.site} ${paired ? styles.paired : ''} ${identity ? styles.identity : ''} ${interactive ? styles.interactive : ''}`} data-project={c.id}>
      {interactive && <div className={styles.readProgress} aria-hidden="true"/>}
      <a className={styles.skip} href="#overview">Skip to content</a>
      <header className={styles.header}>
        <a href={hebe ? '/' : moon ? dianaRoute : apolloRoute} className={styles.wordmark} aria-label={`${c.name} home`}>{paired && <BrandMark project={c.id} className={styles.navLogo}/>}<span>{identity ? '' : c.name}</span></a>
        <nav aria-label="Page sections">{hebe ? <><a href="#features">Features</a><a href="#framework">Lifecycle</a><a href="#results">Results</a></> : <><a href="#framework">Overview</a><a href="#explore">Framework</a></>}{c.demos && <a href="#demos">Demos</a>}<a href="#start">Quick Start</a><a href={c.docs}>Docs</a></nav>
        <a className={styles.headerPaper} href={c.paper || c.code}>{c.paper ? 'Paper' : 'GitHub'}</a>
      </header>

      {interactive ? <InteractiveHero content={c} logo={<BrandMark project={c.id}/>} onSelect={setActive} onEnlarge={enlarge}/> : <section className={styles.hero} id="overview">
        <div className={styles.heroCopy}>
          {identity && <div className={styles.brandLockup}><BrandMark project={c.id} className={styles.identityLogo}/><h1>{c.name}</h1></div>}
          {paired && !identity && <BrandMark project={c.id} className={styles.heroLogo}/>}
          {paired ? <>{identity ? <h2 className={styles.identitySubtitle}>{c.subtitle}</h2> : <><h1>{c.subtitle}</h1><p className={styles.heroLead}>{c.intro.split('. ')[0]}.</p></>}</> : <><h1>{c.name}</h1><h2>{c.subtitle}</h2></>}
          <div className={styles.actions}>{c.paper && <a className={styles.primary} href={c.paper}>Paper</a>}<a className={!c.paper ? styles.primary : undefined} href={c.code}>GitHub</a><a href={c.docs}>Documentation</a></div>
        </div>
        {paired && !identity && <div className={styles.heroTerminal}><div className={styles.terminalTitle}>{heroExample.title}</div><CodeBlock language={heroExample.language}>{heroCode}</CodeBlock><a href="#start">Installation and full example</a></div>}
      </section>}

      {paired && !interactive && c.stages.length > 0 && <nav className={styles.componentCards} aria-label="System components">{c.stages.map(s => <a key={s.short} href="#explore" onClick={() => setActive(c.stages.indexOf(s))}><h2>{s.short}</h2><p>{s.description}</p></a>)}</nav>}

      {c.features && <section className={`${styles.section} ${styles.featureSection}`} id="features">
        <div className={styles.sectionHeading}><h2>Features</h2></div>
        <dl className={styles.featureGrid}>{c.features.map(item => <div key={item.category}><dt>{item.category}</dt><dd>{item.link ? <a href={item.link}>{item.capabilities}</a> : item.capabilities}</dd></div>)}</dl>
      </section>}

      <section className={styles.section} id="framework">
        <div className={styles.sectionHeading}><h2>{c.frameworkTitle}</h2></div>
        <figure className={styles.overviewFigure}><button type="button" onClick={() => enlarge(c.overview, c.overviewCaption)} aria-label="Enlarge framework figure"><img src={c.overview} alt={c.overviewCaption} loading="lazy"/><span className={styles.expand}>Enlarge figure</span></button><figcaption>{c.overviewCaption}</figcaption></figure>
        <p className={styles.intro}>{identity ? c.overviewSummary ?? c.intro : c.intro}</p>
      </section>

      {c.stages.length > 0 && <section className={`${styles.section} ${styles.explore}`} id="explore">
        <div className={styles.sectionHeading}><h2>{c.exploreTitle}</h2></div>
        <div className={styles.explorer}>
          <div className={styles.stageList} role="group" aria-label="Choose a system component">{c.stages.map((s, i) => <button type="button" key={s.title} aria-pressed={i === active} onClick={() => setActive(i)}><span>0{i + 1}</span><strong>{s.short}</strong><b aria-hidden="true">{i === active ? '−' : '+'}</b></button>)}</div>
          <div className={styles.stagePanel} aria-live="polite"><h3>{stage.title}</h3><p>{stage.description}</p><button className={styles.stageFigure} type="button" onClick={() => enlarge(stage.image, stage.caption)} aria-label={`Enlarge ${stage.short} figure`}><img src={stage.image} alt={stage.caption} loading="lazy"/><span className={styles.expand}>Enlarge figure</span></button><p className={styles.caption}>{stage.caption}</p><a className={styles.textLink} href={stage.link}>Component documentation</a></div>
        </div>
      </section>}

      {c.results && <section className={`${styles.section} ${styles.resultSection}`} id="results">
        <div className={styles.sectionHeading}><h2>Results</h2></div>
        <p>{c.resultNote}</p>
        {c.results.map(result => <article key={result.title}><h3>{result.title}</h3>{result.images.map(img => <figure className={styles.overviewFigure} key={img.src}><button type="button" onClick={() => enlarge(img.src, img.caption)} aria-label={`Enlarge ${result.title} figure`}><img src={img.src} alt={img.caption} loading="lazy"/><span className={styles.expand}>Enlarge figure</span></button><figcaption>{img.caption}</figcaption></figure>)}</article>)}
      </section>}

      {/* Optional GUI/product walkthroughs belong between architecture and examples.
          No placeholder is rendered until reviewed media is supplied. */}
      {identity && c.showcases?.map(module => <Showcase key={module.id} module={module}/>)}

      {c.demos && <section className={`${styles.section} ${styles.demos}`} id="demos">
        <div className={styles.sectionHeading}><h2>Demo</h2></div>
        <div className={styles.demoChoices} role="group" aria-label="Choose a recorded demo">{c.demos.map((item, i) => <button key={item.label} type="button" aria-pressed={demo === i} onClick={() => {setDemo(i); setPlaying(false);}}>{item.label}</button>)}</div>
        <article className={styles.demoPanel}>
          <h3>{c.demos[demo].label}</h3>
          <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{c.demos[demo].text}</ReactMarkdown>
          <button className={styles.playButton} type="button" onClick={() => setPlaying(!playing)}>{playing ? 'Stop recording' : 'Play recording'}</button>
          {playing && <figure className={styles.demoRecording}><img src={c.demos[demo].gif} alt={`${c.demos[demo].label} — original AlphaApollo recording`}/><figcaption>Recorded demonstration</figcaption></figure>}
        </article>
      </section>}

      <section className={`${styles.section} ${styles.start}`} id="start">
        <div className={styles.sectionHeading}><h2>{c.startTitle}</h2></div>
        <div className={styles.startGrid}><div>{c.startDescription && <p>{c.startDescription}</p>}<a className={styles.textLink} href={c.startDocs}>Installation guide</a><details className={styles.setup}><summary>Installation & prerequisites</summary>{c.setup.map(item => <div key={item.title}><h3>{item.title}</h3><>{identity ? <PreviewCode code={item.code} language="bash"/> : <><pre><code>{item.code}</code></pre><CopyButton text={item.code} label={`Copy ${item.title.toLowerCase()}`}/></>}</></div>)}</details></div>
          <div className={styles.codePanel}><div className={styles.codeChoices} role="group" aria-label="Choose a code example">{c.examples.map((e, i) => <button type="button" key={e.title} aria-pressed={i === example} onClick={() => setExample(i)}>{e.title}</button>)}</div>{identity ? <PreviewCode key={example} code={c.examples[example].code} language={c.examples[example].language}/> : <><div className={styles.codeMeta}><span>{c.examples[example].language}</span><CopyButton key={example} text={c.examples[example].code} label="Copy code"/></div><pre><code>{c.examples[example].code}</code></pre></>}</div></div>
      </section>

      {c.exampleNote && <div className={`${styles.section} ${styles.exampleNote}`}><p>{c.exampleNote}</p><nav className={styles.resourceLinks} aria-label="Hebe resources">{c.resourceLinks?.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</nav></div>}

      {c.paper && <section className={`${styles.section} ${styles.reading}`} id="paper">
        <div><h2>Paper and citation</h2><a className={styles.primary} href={c.paper}>Paper</a></div>
        <div className={styles.paperCard}><span className={styles.smallLabel}>{c.paperNote}</span><h3>{c.name}: {c.subtitle}</h3><details><summary>Authors</summary><p>{c.authors}</p></details><details><summary>Cite this work</summary>{identity ? <PreviewCode code={c.citation} language="bibtex"/> : <><CopyButton text={c.citation} label="Copy BibTeX"/><pre><code>{c.citation}</code></pre></>}</details></div>
      </section>}

      <footer className={styles.footer}><div className={styles.footerPair}>{hebe && <a href={apolloRoute}>AlphaApollo</a>}{!identity && <strong>{c.name}</strong>}<a href={moon ? apolloRoute : dianaRoute}>{moon ? 'AlphaApollo' : 'AlphaDiana'}</a></div><div className={styles.footerLinks}><a href={c.code}>GitHub</a><a href={c.docs}>Documentation</a>{c.paper && <a href={c.paper}>Paper</a>}<a href="#overview">Back to top</a></div>{c.id === 'apollo' && <p className={styles.contact}>For technical issues, please submit an issue on <a href="https://github.com/tmlr-group/AlphaApollo/issues">GitHub</a>. For questions and discussions, please contact Prof. Bo Han (<a href="mailto:bhanml@comp.hkbu.edu.hk">bhanml@comp.hkbu.edu.hk</a>) or Zhanke Zhou (<a href="mailto:cszkzhou@comp.hkbu.edu.hk">cszkzhou@comp.hkbu.edu.hk</a>).</p>}{c.id === 'apollo' && <small>Copyright © {new Date().getFullYear()} AlphaApollo. Built with Docusaurus. All rights reserved.</small>}</footer>

      <dialog ref={dialog} className={styles.dialog} aria-label="Expanded research figure" onClick={e => {if (e.target === e.currentTarget) dialog.current?.close();}}><button type="button" className={styles.close} onClick={() => dialog.current?.close()}>Close ×</button><img src={figure.src} alt={figure.caption}/><p>{figure.caption}</p></dialog>
    </main>
  </Layout>;
}
