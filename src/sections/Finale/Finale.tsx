import { useRef } from 'react';
import figure from '../../assets/athletes/st-gym-athlete.webp';
import figureSm from '../../assets/athletes/st-gym-athlete-sm.webp';
import { Button } from '../../components/Button/Button';
import { Lightning } from '../../components/Lightning/Lightning';
import { gsap, MQ } from '../../animations/gsap';
import { strike } from '../../animations/electric';
import { useGsap } from '../../hooks/useGsap';
import { useDemoActions } from '../../context/DemoActions';
import styles from './Finale.module.css';

export function Finale() {
  const ref = useRef<HTMLElement>(null);
  const bolt = useRef<SVGSVGElement>(null);
  const { openJoin } = useDemoActions();

  useGsap(
    () => {
      const q = gsap.utils.selector(ref);
      const root = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // La foto se acerca y el titular se "compacta" mientras bajas
        gsap.fromTo(q(`.${styles.figure}`), { scale: 1.12, yPercent: 6 }, { scale: 1, yPercent: -4, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.fromTo(q(`.${styles.big}`), { letterSpacing: '0.22em', opacity: 0.2 }, { letterSpacing: '0em', opacity: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top 85%', end: 'center 55%', scrub: true } });
        gsap.from(q(`.${styles.small} .st-lm__in`), { yPercent: 110, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: root, start: 'top 55%', once: true } });
        gsap.from(q(`.${styles.sub}, .${styles.cta}`), { y: 30, autoAlpha: 0, stagger: 0.1, duration: 1, scrollTrigger: { trigger: q(`.${styles.sub}`)[0], start: 'top 90%', once: true } });

        // Momento eléctrico: un único destello cuando el titular queda centrado
        gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 35%', once: true } })
          .add(() => strike(bolt.current))
          .fromTo(q(`.${styles.flash}`), { opacity: 0 }, { keyframes: [{ opacity: 0.55, duration: 0.05 }, { opacity: 0.1, duration: 0.07 }, { opacity: 0.35, duration: 0.05 }, { opacity: 0, duration: 0.6 }] }, 0.08)
          .fromTo(q(`.${styles.rim}`), { opacity: 0.55 }, { opacity: 1, duration: 0.25, yoyo: true, repeat: 1 }, 0.08);
      });
    },
    ref,
    [],
  );

  return (
    <section id="cierre" ref={ref} className={styles.finale} aria-labelledby="cierre-title">
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.rays} />
        <div className={styles.rim} />
        <div className={styles.shade} />
        <div className={styles.flash} />
      </div>
      <Lightning ref={bolt} className={styles.bolt} width={500} height={420} from={[470, 0]} to={[300, 400]} seed={42} branches={4} roughness={0.32} />

      <div className={styles.figureWrap} aria-hidden="true">
        <div className={`st-halo ${styles.halo}`} aria-hidden="true">
          <span className="st-halo__rays" />
          <span className="st-halo__ring st-halo__ring--dash" />
        </div>
        <img
          className={styles.figure}
          src={figure}
          srcSet={`${figureSm} 540w, ${figure} 894w`}
          sizes="(max-width: 960px) 90vw, 46vw"
          width={894}
          height={900}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className={`st-container ${styles.content}`}>
        <p className={styles.kicker}>
          <span className="st-star" aria-hidden="true" /> El templo está abierto <span className="st-star" aria-hidden="true" />
        </p>
        <h2 id="cierre-title" className={styles.title}>
          <span className={`st-lm ${styles.small}`}><span className="st-lm__in">Become the</span></span>
          <span className={`st-gothic st-chrome ${styles.big}`}>Strongest.</span>
        </h2>
        <div className={styles.bottom}>
          <p className={styles.sub}>Tu única competencia es la persona que ves en el espejo.</p>
          <Button className={styles.cta} size="lg" magnetic onClick={() => openJoin('pro')}>
            Supera tus límites
          </Button>
        </div>
      </div>

      <div className={styles.edge} aria-hidden="true">
        <svg viewBox="0 0 100 10" preserveAspectRatio="none">
          <defs>
            <linearGradient id="finale-edge" x1="0" x2="1">
              <stop offset="0" stopColor="#65D9FF" stopOpacity="0" />
              <stop offset="0.6" stopColor="#65D9FF" />
              <stop offset="1" stopColor="#244CFF" />
            </linearGradient>
          </defs>
          <line x1="0" y1="10" x2="100" y2="0" stroke="url(#finale-edge)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </section>
  );
}
