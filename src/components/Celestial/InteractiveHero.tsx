import React, {useEffect, useRef, useState, type ReactNode} from 'react';
import type {ProjectContent} from '../../data/celestial';
import styles from './interactive.module.css';

export default function InteractiveHero({content, logo, onSelect, onEnlarge}: {
  content: ProjectContent; logo: ReactNode; onSelect: (index: number) => void;
  onEnlarge: (src: string, caption: string) => void;
}) {
  const [selected, setSelected] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(true);
  const board = useRef<HTMLDivElement>(null);
  const stage = selected < 0 ? null : content.stages[selected];
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(preference.matches);
    update(); preference.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (board.current) observer.observe(board.current);
    return () => {preference.removeEventListener('change', update); observer.disconnect();};
  }, []);
  const motion = !paused && !reduced && visible;
  function resetTilt() {
    board.current?.style.setProperty('--tilt-x', '0deg');
    board.current?.style.setProperty('--tilt-y', '0deg');
  }
  return <section className={styles.hero} id="overview">
    <div className={styles.copy}>
      <h1>{content.name}</h1>
      <h2>{content.subtitle}</h2>
      <div className={styles.links}>
        <a className={styles.primary} href={content.paper}>Paper</a>
        <a href={content.code}>GitHub</a><a href={content.docs}>Documentation</a>
      </div>
    </div>
    <div className={styles.console}>
      <div ref={board} className={styles.board} data-motion={motion ? 'on' : 'off'}
        onPointerLeave={resetTilt} onPointerMove={event => {
          if (!motion || selected >= 0 || event.pointerType !== 'mouse') return;
          const box = event.currentTarget.getBoundingClientRect();
          board.current?.style.setProperty('--tilt-x', `${(event.clientX - box.left - box.width / 2) / box.width * 9}deg`);
          board.current?.style.setProperty('--tilt-y', `${-(event.clientY - box.top - box.height / 2) / box.height * 9}deg`);
        }}>
        {stage ? <div key={stage.short} className={styles.figurePanel}>
          <button className={styles.figure} onClick={() => onEnlarge(stage.image, stage.caption)} aria-label={`Enlarge ${stage.short} preview`}>
            <img src={stage.image} alt={stage.caption}/>
          </button>
          <p>{stage.description}</p>
        </div> : <div className={styles.emblem}>
          <div className={styles.orbits} aria-hidden="true"><i/><i/><i/></div>
          <div className={styles.logo}>{logo}</div>
          <div className={styles.crosshair} aria-hidden="true"/>
        </div>}
        {!stage && <button className={styles.motionControl} disabled={reduced} onClick={() => {setPaused(!paused); resetTilt();}}>
          {reduced ? 'Motion reduced' : paused ? 'Play motion' : 'Pause motion'}
        </button>}
      </div>
      <div className={styles.switches} role="group" aria-label="Preview system components">
        <button aria-pressed={selected === -1} onClick={() => {setSelected(-1); resetTilt();}}>Overview</button>
        {content.stages.map((item, index) => <button key={item.short} aria-pressed={selected === index} onClick={() => {setSelected(index); onSelect(index); resetTilt();}}>{item.short}</button>)}
      </div>
    </div>
  </section>;
}
