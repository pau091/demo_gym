import { useRef } from 'react';
import { gsap, MQ } from '../../animations/gsap';
import { useGsap } from '../../hooks/useGsap';
import styles from './PowerBand.module.css';

const WORDS = ['Sin excusas', 'Sangre y hierro', 'Forged by discipline', 'El dolor es progreso', 'Nacidos para levantar'];

function Row({ outline = false }: { outline?: boolean }) {
  const items = [...WORDS, ...WORDS];
  return (
    <div className={`${styles.row} ${outline ? styles.outline : ''}`}>
      {items.map((w, i) => (
        <span key={i} className={styles.item}>
          {w}
          <span className={styles.sep} aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

/** Banda tipográfica inclinada que avanza con el scroll (no en bucle constante). */
export function PowerBand() {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const q = gsap.utils.selector(ref);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const st = { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 };
        gsap.fromTo(q(`.${styles.row}`)[0], { xPercent: 0 }, { xPercent: -22, ease: 'none', scrollTrigger: st });
        gsap.fromTo(q(`.${styles.row}`)[1], { xPercent: -24 }, { xPercent: -2, ease: 'none', scrollTrigger: st });
      });
    },
    ref,
    [],
  );

  return (
    <div ref={ref} className={styles.band} aria-hidden="true">
      <div className={styles.strip}>
        <Row />
        <Row outline />
      </div>
    </div>
  );
}
