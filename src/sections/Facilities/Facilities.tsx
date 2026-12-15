import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FACILITIES } from '../../data/facilities';
import { SectionTag } from '../../components/SectionTag/SectionTag';
import { gsap, ScrollTrigger, MQ } from '../../animations/gsap';
import { revealLines } from '../../animations/reveal';
import { useGsap } from '../../hooks/useGsap';
import styles from './Facilities.module.css';

const TOTAL = FACILITIES.length;
const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Recorrido por las instalaciones.
 * Escritorio: sección fijada y galería horizontal guiada por el scroll.
 * Móvil / reduced-motion: carrusel nativo con scroll-snap.
 */
export function Facilities() {
  const ref = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const goTo = useRef<(i: number) => void>(() => {});

  useGsap(
    () => {
      const q = gsap.utils.selector(ref);
      const section = ref.current!;
      const viewport = viewportRef.current!;
      const track = q(`.${styles.track}`)[0] as HTMLElement;
      const slides = q(`.${styles.slide}`) as HTMLElement[];
      const bar = q(`.${styles.progressBar}`)[0];
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        revealLines(q(`.${styles.title} .st-lm__in`), { scrollTrigger: { trigger: section, start: 'top 75%', once: true } });
        gsap.from(q(`.${styles.hud}, [data-reveal]`), { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.08, scrollTrigger: { trigger: section, start: 'top 75%', once: true } });
      });

      // ---- Modo fijado (escritorio con movimiento) ----
      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        section.dataset.mode = 'pin';
        const distance = () => track.scrollWidth - viewport.clientWidth;

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: q(`.${styles.pin}`)[0],
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: { snapTo: 1 / (TOTAL - 1), directional: false, duration: { min: 0.25, max: 0.7 }, delay: 0.12, ease: 'power2.inOut' },
            onUpdate: (self) => {
              setIndex(Math.round(self.progress * (TOTAL - 1)));
              gsap.set(bar, { scaleX: self.progress });
            },
          },
        });

        slides.forEach((slide) => {
          const img = slide.querySelector('img');
          gsap.fromTo(img, { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: slide, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
          gsap.from(slide.querySelectorAll('[data-cap]'), {
            y: 26,
            autoAlpha: 0,
            stagger: 0.07,
            duration: 0.8,
            scrollTrigger: { trigger: slide, containerAnimation: tween, start: 'left 70%', toggleActions: 'play none none reverse' },
          });
          gsap.fromTo(
            slide.querySelector(`.${styles.frame}`),
            { clipPath: 'inset(0% 0% 0% 30%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: slide, containerAnimation: tween, start: 'left right', end: 'left 45%', scrub: true } },
          );
        });

        goTo.current = (i: number) => {
          const st = tween.scrollTrigger;
          if (!st) return;
          const target = st.start + ((st.end - st.start) * i) / (TOTAL - 1);
          window.scrollTo({ top: target + 2, behavior: 'smooth' });
        };

        return () => {
          delete section.dataset.mode;
          gsap.set(track, { clearProps: 'x' });
        };
      });

      // ---- Modo nativo (móvil o reduced-motion) ----
      mm.add(`${MQ.reduced}, (max-width: 959px)`, () => {
        const step = () => (slides[1]?.offsetLeft ?? 0) - (slides[0]?.offsetLeft ?? 0) || viewport.clientWidth;
        const onScroll = () => {
          const i = Math.min(TOTAL - 1, Math.max(0, Math.round(viewport.scrollLeft / step())));
          setIndex(i);
          const max = viewport.scrollWidth - viewport.clientWidth;
          gsap.set(bar, { scaleX: max > 0 ? viewport.scrollLeft / max : 0 });
        };
        viewport.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        goTo.current = (i: number) => viewport.scrollTo({ left: step() * i, behavior: 'smooth' });
        return () => viewport.removeEventListener('scroll', onScroll);
      });

      // Precarga las fotos de la galería poco antes de llegar: en la tira
      // horizontal el lazy-loading nativo las pediría tarde (están recortadas).
      const imgs = q('img') as HTMLImageElement[];
      ScrollTrigger.create({
        trigger: section,
        start: 'top 250%',
        once: true,
        onEnter: () => imgs.forEach((img) => (img.loading = 'eager')),
      });
    },
    ref,
    [],
  );

  const current = FACILITIES[index];

  return (
    <section id="instalaciones" ref={ref} className={styles.section} aria-labelledby="instalaciones-title">
      <div className={styles.pin}>
        <div className={`st-container ${styles.head}`}>
          <div>
            <SectionTag index="IV" label="Instalaciones · El templo" />
            <h2 id="instalaciones-title" className={styles.title}>
              <span className="st-lm"><span className="st-lm__in">El territorio</span></span>
              <span className="st-lm"><span className="st-lm__in">de los <em className="st-gothic st-chrome">fuertes.</em></span></span>
            </h2>
          </div>

          <div className={styles.hud}>
            <p className={styles.counter} aria-hidden="true">
              <span className={styles.counterCurrent}>{pad(index + 1)}</span>
              <span className={styles.counterTotal}>/ {pad(TOTAL)}</span>
            </p>
            <p className={styles.zone} aria-live="polite">
              <span className="st-visually-hidden">Zona {index + 1} de {TOTAL}: </span>
              {current.title}
            </p>
            <div className={styles.progress} aria-hidden="true">
              <span className={styles.progressBar} />
            </div>
            <div className={styles.controls}>
              <button type="button" onClick={() => goTo.current(Math.max(0, index - 1))} disabled={index === 0} aria-label="Zona anterior">
                <ArrowLeft size={20} />
              </button>
              <button type="button" onClick={() => goTo.current(Math.min(TOTAL - 1, index + 1))} disabled={index === TOTAL - 1} aria-label="Zona siguiente">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className={styles.viewport} ref={viewportRef} tabIndex={0} aria-label="Galería de instalaciones">
          <ul className={styles.track}>
            {FACILITIES.map((f) => (
              <li key={f.id} className={styles.slide}>
                <figure className={styles.figure}>
                  <div className={styles.frame}>
                    <img
                      src={f.image}
                      srcSet={`${f.imageSm} 900w, ${f.image} 1700w`}
                      sizes="(max-width: 959px) 86vw, 60vw"
                      alt={f.title}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: f.focus }}
                    />
                    <span className={styles.frameNum} aria-hidden="true">{f.number}</span>
                  </div>
                  <figcaption className={styles.caption}>
                    <h3 className={styles.slideTitle} data-cap>{f.title}</h3>
                    <p className={styles.slideDesc} data-cap>{f.description}</p>
                    <ul className={styles.specs} data-cap>
                      {f.specs.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
