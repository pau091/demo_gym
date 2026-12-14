import { gsap } from './gsap';

/**
 * Descarga eléctrica: dibuja los trazos de un <Lightning> y los hace
 * parpadear como un arco real. Se usa solo en momentos puntuales.
 */
export function strike(root: Element | null, vars: { delay?: number; intensity?: number } = {}) {
  if (!root) return gsap.timeline();
  const paths = root.querySelectorAll<SVGPathElement>('path');
  const intensity = vars.intensity ?? 1;
  const tl = gsap.timeline({ delay: vars.delay ?? 0 });
  tl.set(root, { autoAlpha: 1 })
    .fromTo(
      paths,
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 0.22, ease: 'power2.in', stagger: 0.03 },
    )
    .to(root, {
      keyframes: [
        { opacity: 0.35 * intensity, duration: 0.05 },
        { opacity: 1 * intensity, duration: 0.04 },
        { opacity: 0.5 * intensity, duration: 0.06 },
        { opacity: 0.9 * intensity, duration: 0.04 },
        { opacity: 0, duration: 0.5, ease: 'power2.out' },
      ],
    });
  return tl;
}
