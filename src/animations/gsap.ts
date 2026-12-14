import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

gsap.defaults({ ease: 'power3.out', duration: 0.9 });

/** Curvas de la marca: salida rápida y frenado largo, como un levantamiento controlado. */
export const EASE = {
  out: 'expo.out',
  soft: 'power3.out',
  inOut: 'power3.inOut',
};

/** Consultas reutilizables para gsap.matchMedia(). */
export const MQ = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 960px)',
  fine: '(hover: hover) and (pointer: fine)',
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(MQ.reduced).matches;

export { gsap, ScrollTrigger };

// Solo en desarrollo: permite inspeccionar las animaciones desde la consola.
if (import.meta.env.DEV) (window as unknown as { gsap: typeof gsap }).gsap = gsap;
