import { useEffect, useRef, useState } from 'react';
import isotipo from '../../assets/logos/strongest-isotipo.webp';
import { gsap, prefersReducedMotion } from '../../animations/gsap';
import { useGsap } from '../../hooks/useGsap';
import styles from './Intro.module.css';

const SESSION_KEY = 'strongest:intro-seen';

function shouldPlay() {
  try {
    return !sessionStorage.getItem(SESSION_KEY) && !prefersReducedMotion();
  } catch {
    return false;
  }
}

interface IntroProps {
  /** Se llama cuando el hero debe empezar su entrada. */
  onReveal: () => void;
}

/**
 * Introducción de marca (≤ 2 s, una vez por sesión). No bloquea: se puede
 * saltar con clic, toque o cualquier tecla, y se omite con reduced-motion.
 */
export function Intro({ onReveal }: IntroProps) {
  const [play] = useState(shouldPlay);
  const [done, setDone] = useState(!play);
  const ref = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!play) onReveal();
  }, []);

  useGsap(
    () => {
      if (!play) return;
      const q = gsap.utils.selector(ref);
      const finish = () => {
        try {
          sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          /* almacenamiento no disponible: se ignora */
        }
        setDone(true);
      };

      const tl = gsap.timeline({ onComplete: finish });
      tlRef.current = tl;
      tl.set(q(`.${styles.mark}`), { clipPath: 'inset(100% 0% 0% 0%)', scale: 0.9, filter: 'brightness(0.35)' })
        .to(q(`.${styles.mark}`), { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.75, ease: 'expo.out' }, 0.05)
        .to(q(`.${styles.mark}`), { filter: 'brightness(1)', duration: 0.6, ease: 'power2.out' }, 0.3)
        .fromTo(q(`.${styles.edge}`), { '--angle': '-40deg' }, { '--angle': '340deg', duration: 0.8, ease: 'power2.inOut' }, 0.4)
        .to(q(`.${styles.edgeWrap}`), { keyframes: [{ opacity: 1, duration: 0.12 }, { opacity: 1, duration: 0.5 }, { opacity: 0, duration: 0.2 }] }, 0.4)
        .fromTo(q(`.${styles.band}`), { xPercent: -120, skewX: -16 }, { xPercent: 260, duration: 0.6, ease: 'power2.inOut' }, 0.75)
        .to(q(`.${styles.flash}`), { keyframes: [{ opacity: 0.5, duration: 0.06 }, { opacity: 0.12, duration: 0.06 }, { opacity: 0.3, duration: 0.05 }, { opacity: 0, duration: 0.3 }] }, 1.02)
        .to(ref.current, { '--seam': 0.8, duration: 0.15 }, 1.1)
        .call(onReveal, [], 1.3)
        .to(q(`.${styles.mark}`), { scale: 1.18, autoAlpha: 0, duration: 0.5, ease: 'power3.in' }, 1.25)
        .to(q(`.${styles.top}`), { yPercent: -102, duration: 0.65, ease: 'expo.inOut' }, 1.25)
        .to(q(`.${styles.bottom}`), { yPercent: 102, duration: 0.65, ease: 'expo.inOut' }, 1.25);

      const skip = () => tl.progress(1);
      window.addEventListener('keydown', skip, { once: true });
      return () => window.removeEventListener('keydown', skip);
    },
    ref,
    [],
  );

  if (done) return null;

  return (
    <div className={styles.intro} ref={ref} aria-hidden="true" onClick={() => tlRef.current?.progress(1)}>
      <div className={`${styles.half} ${styles.top}`} />
      <div className={`${styles.half} ${styles.bottom}`} />
      <div className={styles.flash} />
      <div className={styles.mark}>
        <img src={isotipo} alt="" width={715} height={897} decoding="async" fetchPriority="high" />
        <span className={styles.shine}>
          <span className={styles.band} />
        </span>
        <span className={styles.edgeWrap}>
          <span className={styles.edge} />
        </span>
      </div>
    </div>
  );
}
