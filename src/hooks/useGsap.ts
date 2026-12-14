import { useLayoutEffect, type DependencyList, type RefObject } from 'react';
import { gsap } from '../animations/gsap';

/**
 * Ejecuta animaciones GSAP dentro de un contexto con ámbito (scope) y las
 * revierte al desmontar: sin fugas de ScrollTriggers ni estilos huérfanos.
 */
export function useGsap(
  setup: (ctx: gsap.Context) => void | (() => void),
  scope: RefObject<Element | null>,
  deps: DependencyList = [],
) {
  useLayoutEffect(() => {
    if (!scope.current) return;
    const ctx = gsap.context(setup, scope.current);
    return () => ctx.revert();
  }, deps);
}
