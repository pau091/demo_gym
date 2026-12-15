import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { DISCIPLINES } from '../../data/disciplines';
import { SectionTag } from '../../components/SectionTag/SectionTag';
import { gsap, MQ } from '../../animations/gsap';
import { revealLines, revealUp } from '../../animations/reveal';
import { useGsap } from '../../hooks/useGsap';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import styles from './Disciplines.module.css';

export function Disciplines() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 900px)');

  useGsap(
    () => {
      const q = gsap.utils.selector(ref);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        revealLines(q(`.${styles.title} .st-lm__in`), { scrollTrigger: { trigger: q(`.${styles.title}`)[0], start: 'top 80%', once: true } });
        revealUp(q(`[data-reveal], .${styles.aside} > *`), q(`.${styles.head}`)[0]);
        gsap.fromTo(
          q(`.${styles.panel}`),
          { clipPath: 'inset(100% 0% 0% 0%)', yPercent: 12 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            yPercent: 0,
            duration: 1.3,
            ease: 'expo.inOut',
            stagger: 0.1,
            clearProps: 'clipPath',
            scrollTrigger: { trigger: q(`.${styles.panels}`)[0], start: 'top 82%', once: true },
          },
        );
      });
    },
    ref,
    [],
  );

  return (
    <section id="entrenamientos" ref={ref} className={styles.section} aria-labelledby="disciplinas-title">
      <div className="st-container">
        <div className={styles.head}>
          <div>
            <SectionTag index="III" label="Entrenamientos · Los ritos" />
            <h2 id="disciplinas-title" className={styles.title}>
              <span className="st-lm"><span className="st-lm__in">Tu cuerpo.</span></span>
              <span className="st-lm"><span className="st-lm__in"><span className="st-gothic st-chrome">Tus reglas.</span></span></span>
            </h2>
          </div>
          <div className={styles.aside}>
            <p>
              Cuatro disciplinas, un mismo estándar: técnica impecable, cargas progresivas y entrenadores que corrigen cada repetición.
            </p>
            <p className={styles.hint}>
              <span aria-hidden="true" /> {canHover ? 'Pasa el cursor para explorar' : 'Toca una disciplina para explorarla'}
            </p>
          </div>
        </div>

        <ul className={styles.panels}>
          {DISCIPLINES.map((d, i) => {
            const isActive = i === active;
            return (
              <li
                key={d.id}
                className={`${styles.panel} ${isActive ? styles.active : ''}`}
                onPointerEnter={canHover ? () => setActive(i) : undefined}
              >
                <div className={styles.media} aria-hidden="true">
                  <img
                    src={d.image}
                    alt=""
                    width={1100}
                    height={733}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: d.focus }}
                  />
                </div>
                <span className={styles.edge} aria-hidden="true" />
                <span className={styles.num} aria-hidden="true">{d.number}</span>
                <span className={styles.vertical} aria-hidden="true">{d.title}</span>

                <h3 className={styles.name}>
                  <button
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isActive}
                    aria-controls={`disc-${d.id}`}
                    onClick={() => setActive(i)}
                    onFocus={canHover ? () => setActive(i) : undefined}
                  >
                    <span className={styles.nameText}>{d.title}</span>
                    <Plus className={styles.plus} size={22} aria-hidden="true" />
                  </button>
                </h3>

                <div id={`disc-${d.id}`} className={styles.body}>
                  <p className={styles.motto}>{d.motto}</p>
                  <p className={styles.desc}>{d.description}</p>
                  <ul className={styles.tags}>
                    {d.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
