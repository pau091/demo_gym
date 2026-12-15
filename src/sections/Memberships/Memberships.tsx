import { useRef } from 'react';
import { Check } from 'lucide-react';
import { PLANS, formatCOP } from '../../data/plans';
import { SectionTag } from '../../components/SectionTag/SectionTag';
import { Button } from '../../components/Button/Button';
import { Lightning } from '../../components/Lightning/Lightning';
import { gsap, MQ } from '../../animations/gsap';
import { revealLines, revealUp } from '../../animations/reveal';
import { strike } from '../../animations/electric';
import { useGsap } from '../../hooks/useGsap';
import { useDemoActions } from '../../context/DemoActions';
import styles from './Memberships.module.css';

const INCLUDED = ['Lockers y duchas', 'App de seguimiento', 'Parqueadero', 'Wi-Fi'];

export function Memberships() {
  const ref = useRef<HTMLElement>(null);
  const bolt = useRef<SVGSVGElement>(null);
  const { openJoin } = useDemoActions();

  useGsap(
    () => {
      const q = gsap.utils.selector(ref);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        revealLines(q(`.${styles.title} .st-lm__in`), { scrollTrigger: { trigger: q(`.${styles.title}`)[0], start: 'top 80%', once: true } });
        revealUp(q(`[data-reveal], .${styles.aside}`), q(`.${styles.head}`)[0]);
        const grid = q(`.${styles.grid}`)[0];
        gsap
          .timeline({ scrollTrigger: { trigger: grid, start: 'top 78%', once: true } })
          .from(q(`.${styles.plan}:not(.${styles.featured})`), { y: 70, autoAlpha: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out', clearProps: 'transform' })
          .from(q(`.${styles.featured}`), { y: 110, autoAlpha: 0, duration: 1.3, ease: 'expo.out', clearProps: 'transform' }, 0.18)
          .add(() => strike(bolt.current), 0.9)
          .from(q(`.${styles.featured} .${styles.glowLine}`), { scaleX: 0, duration: 1, ease: 'expo.inOut' }, 0.95);
        revealUp(q(`.${styles.included}`), q(`.${styles.included}`)[0]);
      });
    },
    ref,
    [],
  );

  return (
    <section id="membresias" ref={ref} className={styles.section} aria-labelledby="membresias-title">
      <div className={styles.beams} aria-hidden="true" />
      <div className="st-container">
        <div className={styles.head}>
          <div>
            <SectionTag index="V" label="Membresías · El pacto" />
            <h2 id="membresias-title" className={styles.title}>
              <span className="st-lm"><span className="st-lm__in">Invierte en tu</span></span>
              <span className="st-lm"><span className="st-lm__in"><span className="st-gothic st-chrome">mejor versión.</span></span></span>
            </h2>
          </div>
          <p className={styles.aside}>
            Sin matrícula, sin letra pequeña. Elige tu nivel de compromiso y empieza esta semana con una valoración física inicial.
          </p>
        </div>

        <div className={styles.grid}>
          {PLANS.map((plan, i) => (
            <article
              key={plan.id}
              className={`${styles.plan} ${plan.featured ? styles.featured : ''}`}
              aria-labelledby={`plan-${plan.id}`}
              onPointerEnter={plan.featured ? () => strike(bolt.current, { intensity: 0.6 }) : undefined}
            >
              {plan.featured && (
                <>
                  <span className={styles.glowLine} aria-hidden="true" />
                  <Lightning ref={bolt} className={styles.bolt} width={220} height={140} from={[215, 5]} to={[40, 135]} seed={5} branches={2} />
                  <p className={styles.badge}>El más elegido</p>
                </>
              )}
              <header className={styles.planHead}>
                <span className={styles.planIndex}>0{i + 1}</span>
                <h3 id={`plan-${plan.id}`} className={styles.planName}>
                  {plan.name}
                </h3>
              </header>
              <p className={styles.tagline}>{plan.tagline}</p>

              <p className={styles.price}>
                <span className={styles.amount}>{formatCOP(plan.price)}</span>
                <span className={styles.per}>COP / mes</span>
              </p>

              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f}>
                    <Check size={17} strokeWidth={2.6} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                className={styles.cta}
                variant={plan.featured ? 'primary' : 'steel'}
                size="lg"
                onClick={() => openJoin(plan.id)}
                ariaLabel={`Elegir el plan ${plan.name}`}
              >
                Elegir {plan.name}
              </Button>
            </article>
          ))}
        </div>

        <div className={styles.included}>
          <p>Todos los planes incluyen</p>
          <ul>
            {INCLUDED.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className={styles.disclaimer}>Precios ficticios de demostración.</p>
        </div>
      </div>
    </section>
  );
}
