import {useEffect, type RefObject} from 'react';

/** Optional presentation behavior; the baseline route attaches no listeners. */
export default function useInteractivePage(enabled: boolean, root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!enabled || !root.current) return;
    const page = root.current;
    const sections = page.querySelectorAll<HTMLElement>('section[id]');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-entered', 'true');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: .08});
    sections.forEach(section => observer.observe(section));
    let frame = 0;
    const update = () => {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      page.style.setProperty('--read-progress', `${range > 0 ? Math.min(100, Math.max(0, window.scrollY / range * 100)) : 0}%`);
    };
    const scroll = () => {if (!frame) frame = requestAnimationFrame(update);};
    update(); window.addEventListener('scroll', scroll, {passive: true});
    window.addEventListener('resize', scroll);
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scroll); window.removeEventListener('resize', scroll);
    };
  }, [enabled, root]);
}
