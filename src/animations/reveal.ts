import { gsap, EASE } from './gsap';

/**
 * Revela las líneas de un titular (.st-lm__in) subiendo desde su máscara.
 * Devuelve el tween para poder insertarlo en un timeline.
 */
export function revealLines(targets: gsap.TweenTarget, vars: gsap.TweenVars = {}) {
  return gsap.from(targets, {
    yPercent: 110,
    rotate: 2,
    duration: 1.1,
    ease: EASE.out,
    stagger: 0.1,
    ...vars,
  });
}

/** Revelado con máscara (clip-path) para imágenes y bloques. */
export function revealMask(
  targets: gsap.TweenTarget,
  from: 'bottom' | 'left' | 'right' | 'top' = 'bottom',
  vars: gsap.TweenVars = {},
) {
  const start = {
    bottom: 'inset(100% 0% 0% 0%)',
    top: 'inset(0% 0% 100% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
  }[from];
  return gsap.fromTo(
    targets,
    { clipPath: start },
    { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: EASE.inOut, ...vars },
  );
}

/** Aparición progresiva estándar de bloques de contenido al entrar en pantalla. */
export function revealUp(targets: gsap.TweenTarget, trigger: Element, vars: gsap.TweenVars = {}) {
  return gsap.from(targets, {
    y: 28,
    autoAlpha: 0,
    duration: 0.9,
    stagger: 0.08,
    ease: EASE.soft,
    scrollTrigger: { trigger, start: 'top 82%', once: true },
    ...vars,
  });
}
