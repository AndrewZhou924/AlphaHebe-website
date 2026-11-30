import React from 'react';
import type {ShowcaseModule} from '../../data/celestial';
import styles from './styles.module.css';

/** Reviewed screenshots and recordings, shared by both project identities. */
export default function Showcase({module: item}: {module: ShowcaseModule}) {
  return <section id={`showcase-${item.id}`} className={`${styles.section} ${styles.showcase}`} aria-labelledby={`showcase-${item.id}-title`}>
    <div className={styles.sectionHeading}><h2 id={`showcase-${item.id}-title`}>{item.title}</h2></div>
    {item.description && <p>{item.description}</p>}
    {item.media.kind === 'image'
      ? <img src={item.media.src} alt={item.media.alt} loading="lazy"/>
      : <><video controls playsInline preload="none" poster={item.media.poster} aria-label={item.title}>
          <source src={item.media.src}/>
          <track kind="captions" src={item.media.captionTrack} srcLang="en" label="English" default/>
          <a href={item.media.src}>Download recording</a>
        </video><details><summary>Recording transcript</summary><p>{item.media.transcript}</p></details></>}
    {item.link && <a className={styles.textLink} href={item.link.href}>{item.link.label}</a>}
  </section>;
}
