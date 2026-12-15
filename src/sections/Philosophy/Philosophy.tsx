import { useRef } from 'react';
import photo from '../../assets/athletes/philosophy-athlete.webp';
import { SectionTag } from '../../components/SectionTag/SectionTag';
import { Counter } from '../../components/Counter/Counter';
import { STATS } from '../../data/stats';
import { gsap, MQ } from '../../animations/gsap';
import { revealLines, revealMask, revealUp } from '../../animations/reveal';
import { useGsap } from '../../hooks/useGsap';
import styles from './Philosophy.module.css';

const PILLARS = [
  { n: 'I', title: 'Disciplina', text: 'Aparecer incluso los días en que no hay ganas.' },
  { n: 'II', title: 'Sacrificio', text: 'Cada gota de sudor es una deuda que el cuerpo paga en fuerza.' },
  { n: 'III', title: 'Dominio', text: 'Tu marca de ayer es tu único rival de hoy.' },
];

export function Philosophy() {
  const ref = useRef<HTMLElement>(null);

  useGsap(
    () => {
      const q = gsap.utils.selector(ref);
      const root = ref.current!;
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        // Palabra de fondo que se desplaza con el scroll (tipografía cinética)
        gsap.fromTo(
          q(`.${styles.bgWord}`),
          { xPercent: 8 },
          { xPercent: -28, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } },
        );

        const fig = q(`.${styles.figure}`)[0];
        revealMask(q(`.${styles.frame}`), 'bottom', { scrollTrigger: { trigger: fig, start: 'top 80%', once: true } });
        gsap.fromTo(q(`.${styles.photo}`), { scale: 1.3 }, { scale: 1.08, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: fig, start: 'top 80%', once: true } });
        gsap.fromTo(q(`.${styles.photoInner}`), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.from(q(`.${styles.detail}`), { scaleY: 0, transformOrigin: 'bottom', duration: 1.4, ease: 'expo.inOut', delay: 0.5, scrollTrigger: { trigger: fig, start: 'top 80%', once: true } });

        revealLines(q(`.${styles.title} .st-lm__in`), { scrollTrigger: { trigger: q(`.${styles.title}`)[0], start: 'top 80%', once: true } });
        revealUp(q('[data-reveal]'), root);
        revealUp(q(`.${styles.copy} > *, .${styles.pillar}`), q(`.${styles.copy}`)[0]);

        const statsEl = q(`.${styles.stats}`)[0];
        gsap.from(q(`.${styles.stat}`), { y: 40, autoAlpha: 0, stagger: 0.12, duration: 1, scrollTrigger: { trigger: statsEl, start: 'top 85%', once: true } });
        gsap.from(q(`.${styles.statRule}`), { scaleX: 0, transformOrigin: 'left', stagger: 0.12, duration: 1.2, ease: 'expo.inOut', scrollTrigger: { trigger: statsEl, start: 'top 85%', once: true } });
      });
    },
    ref,
    [],
  );

  return (
    <section id="nosotros" ref={ref} className={styles.section} aria-labelledby="filosofia-title">
      <p className={styles.bgWord} aria-hidden="true">Disciplina</p>

      <div className={`st-container ${styles.grid}`}>
        <SectionTag index="II" label="Nosotros · El credo" className={styles.tag} />

        <figure className={styles.figure}>
          <div className={styles.frame}>
            <div className={styles.photoInner}>
              <img
                className={styles.photo}
                src={photo}
                width={1300}
                height={1950}
                alt="Atleta concentrada antes de un levantamiento, en blanco y negro"
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className={styles.tint} aria-hidden="true" />
          </div>
          <span className={styles.detail} aria-hidden="true" />
          <span className={`${styles.corner} ${styles.cornerTl}`} aria-hidden="true" />
          <span className={`${styles.corner} ${styles.cornerBr}`} aria-hidden="true" />
          <figcaption className={styles.caption}>
            <span>Fig. II</span> Devoción al hierro
          </figcaption>
        </figure>

        <div className={styles.text}>
          <h2 id="filosofia-title" className={styles.title}>
            <span className="st-lm"><span className="st-lm__in">La fuerza</span></span>
            <span className="st-lm"><span className="st-lm__in">no se hereda.</span></span>
            <span className="st-lm"><span className="st-lm__in"><span className="st-gothic st-chrome">Se construye.</span></span></span>
          </h2>

          <div className={styles.copy}>
            <p className={styles.intro}>
              STRONGEST nació en una antigua bodega industrial con una idea simple: la fuerza real no aparece de un día para otro.
            </p>
            <p>
              Se forja repetición tras repetición, con método, paciencia y la decisión de volver mañana. Aquí no venimos a
              impresionar a nadie: venimos a sufrir con método, entrenar con disciplina, medir el progreso y celebrar cada kilo que antes parecía imposible.
            </p>
          </div>

          <ul className={styles.pillars}>
            {PILLARS.map((p) => (
              <li key={p.n} className={styles.pillar}>
                <span className={styles.pillarN}>{p.n}</span>
                <strong>{p.title}</strong>
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <dl className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statRule} aria-hidden="true" />
              <dt className={styles.statLabel}>{s.label}</dt>
              <dd className={styles.statValue}>
                {s.prefix}
                <Counter value={s.value} />
                {s.suffix && <span className={styles.statSuffix}>{s.suffix}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
