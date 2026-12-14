import { prefersReducedMotion } from './gsap';

/** Desplaza suavemente hasta una sección (instantáneo con reduced-motion). */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}
