import { useRef, type MouseEvent } from 'react';
import heroImg from '../../assets/athletes/hero-athlete.webp';
import heroImgSm from '../../assets/athletes/hero-athlete-sm.webp';
import { Wordmark } from '../../components/Logo/Logo';
import { Button } from '../../components/Button/Button';
import { Lightning } from '../../components/Lightning/Lightning';
import { Particles } from '../../components/Particles/Particles';
import { gsap, MQ } from '../../animations/gsap';
import { strike } from '../../animations/electric';
import { useGsap } from '../../hooks/useGsap';
import { useDemoActions } from '../../context/DemoActions';
import { scrollToSection } from '../../animations/scroll';
import styles from './Hero.module.css';

interface HeroProps {
  /** true cuando la intro termina: arranca la entrada cinematográfica. */
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const boltA = useRef<SVGSVGElement>(null);
  const boltB = useRef<SVGSVGElement>(null);
  const { openJoin } = useDemoActions();

  useGsap(
    () => {
      if (!ready) return;
      const q = gsap.utils.selector(ref);
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        // Entrada
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.fromTo(q(`.${styles.photo}`), { scale: 1.28, filter: 'brightness(0.2)' }, { scale: 1.06, filter: 'brightness(1)', duration: 2.4, ease: 'power3.out' }, 0)
          .from(q(`.${styles.light}`), { opacity: 0, xPercent: 12, duration: 2 }, 0.2)
          .from(q(`.${styles.eyebrow}`), { x: -24, autoAlpha: 0, duration: 1 }, 0.25)
          .fromTo(q(`.${styles.logo}`), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35, ease: 'expo.inOut' }, 0.15)
          .from(q(`.${styles.logo}`), { filter: 'brightness(2.2) saturate(0.4)', duration: 1.2, ease: 'power2.out' }, 0.9)
          .from(q(`.${styles.logoGlow}`), { opacity: 0, scale: 0.6, duration: 1.4 }, 0.8)
          .add(() => {
            strike(boltA.current);
            strike(boltB.current, { delay: 0.12, intensity: 0.8 });
          }, 1.15)
          .from(q(`.${styles.title} .st-lm__in`), { yPercent: 115, rotate: 3, duration: 1.2, stagger: 0.1 }, 0.55)
          .from(q(`.${styles.lead}`), { y: 24, autoAlpha: 0, duration: 1 }, 0.85)
          .from(q(`.${styles.actions} > *`), { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.95)
          .from(q(`.${styles.meta} > *`), { y: 16, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 1.1)
          .from(q(`.${styles.side}`), { autoAlpha: 0, duration: 1 }, 1.2);

        // Parallax al hacer scroll: la foto se queda atrás, el contenido se adelanta
        const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to(q(`.${styles.bg}`), { yPercent: 18, ease: 'none', scrollTrigger: st });
        gsap.fromTo(q(`.${styles.content}`), { y: 0, opacity: 1 }, { y: -90, opacity: 0.15, ease: 'none', scrollTrigger: st });
        gsap.fromTo(q(`.${styles.meta}`), { y: 0, opacity: 1 }, { y: -40, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '40% top' } });
      });

      // Profundidad con el cursor (solo escritorio)
      mm.add(`${MQ.motion} and ${MQ.fine}`, () => {
        const el = ref.current!;
        const bgX = gsap.quickTo(q(`.${styles.photoWrap}`), 'x', { duration: 1.2, ease: 'power3.out' });
        const bgY = gsap.quickTo(q(`.${styles.photoWrap}`), 'y', { duration: 1.2, ease: 'power3.out' });
        const lgX = gsap.quickTo(q(`.${styles.logoWrap}`), 'x', { duration: 1, ease: 'power3.out' });
        const lgY = gsap.quickTo(q(`.${styles.logoWrap}`), 'y', { duration: 1, ease: 'power3.out' });
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          bgX(nx * -22);
          bgY(ny * -14);
          lgX(nx * 10);
          lgY(ny * 8);
        };
        el.addEventListener('pointermove', move);
        return () => el.removeEventListener('pointermove', move);
      });

      mm.add(MQ.reduced, () => {
        gsap.fromTo(q(`.${styles.content}, .${styles.meta}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
      });
    },
    ref,
    [ready],
  );

  const explore = (e: MouseEvent) => {
    e.preventDefault();
    scrollToSection('nosotros');
  };

  return (
    <section id="inicio" ref={ref} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.photoWrap}>
          <img
            className={styles.photo}
            src={heroImg}
            srcSet={`${heroImgSm} 1200w, ${heroImg} 2400w`}
            sizes="100vw"
            width={2400}
            height={1600}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className={`st-halo ${styles.halo}`} aria-hidden="true">
          <span className="st-halo__rays" />
          <span className="st-halo__ring" />
          <span className="st-halo__ring st-halo__ring--thin" />
          <span className="st-halo__ring st-halo__ring--dash" />
        </div>
        <div className={styles.light} />
        <div className={styles.shade} />
      </div>
      <div className={styles.texture} aria-hidden="true" />
      <Particles className={styles.particles} />

      <div className={`st-container ${styles.content}`}>
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" /> Templo de hierro · Alto rendimiento
        </p>

        <div
          className={styles.logoWrap}
          onPointerEnter={() => strike(boltA.current, { intensity: 0.7 })}
        >
          <span className={styles.logoGlow} aria-hidden="true" />
          <Wordmark className={styles.logo} priority />
          <Lightning ref={boltA} className={styles.boltA} width={300} height={160} from={[290, 10]} to={[20, 150]} seed={11} branches={3} />
          <Lightning ref={boltB} className={styles.boltB} width={260} height={140} from={[10, 130]} to={[250, 20]} seed={29} branches={2} />
        </div>

        <h1 id="hero-title" className={styles.title}>
          <span className="st-lm"><span className="st-lm__in">Forged by</span></span>
          <span className="st-lm"><span className="st-lm__in"><span className="st-gothic st-chrome">Discipline.</span></span></span>
        </h1>

        <p className={styles.lead}>
          Aquí nadie viene a intentarlo. Se viene a ganárselo: hierro, sudor y disciplina hasta que el cuerpo obedezca. <strong>Tu único rival es quien eras ayer.</strong>
        </p>

        <div className={styles.actions}>
          <Button size="lg" magnetic onClick={() => openJoin('pro')}>
            Comienza ahora
          </Button>
          <Button size="lg" variant="ghost" href="#nosotros" onClick={explore}>
            Explora STRONGEST
          </Button>
        </div>
      </div>

      <p className={styles.side} aria-hidden="true">
        Sine dolore nihil <span>—</span> Est. 2026 <span>—</span> Medellín
      </p>

      <div className={`st-container ${styles.meta}`}>
        <a href="#nosotros" className={styles.scroll} onClick={explore}>
          <span className={styles.scrollLine} aria-hidden="true" />
          Desliza
        </a>
        <dl className={styles.facts}>
          <div>
            <dt>Horario</dt>
            <dd>05:00 — 23:00</dd>
          </div>
          <div>
            <dt>Área</dt>
            <dd>1.200 m²</dd>
          </div>
          <div>
            <dt>Coaches</dt>
            <dd>15</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
