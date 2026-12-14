import { useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsap';
import { useGsap } from '../../hooks/useGsap';

interface CounterProps {
  value: number;
  className?: string;
  duration?: number;
}

const fmt = (n: number) => new Intl.NumberFormat('es-CO').format(Math.round(n));

/** Número que sube hasta su valor cuando entra en pantalla. */
export function Counter({ value, className, duration = 2 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGsap(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const state = { v: 0 };
      el.textContent = fmt(0);
      gsap.to(state, {
        v: value,
        duration,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => {
          el.textContent = fmt(state.v);
        },
      });
    },
    ref,
    [value],
  );

  return (
    <span ref={ref} className={className}>
      {fmt(value)}
    </span>
  );
}
