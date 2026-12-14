import { useSyncExternalStore } from 'react';
import { MQ } from '../animations/gsap';

const subscribe = (cb: () => void) => {
  const mql = window.matchMedia(MQ.reduced);
  mql.addEventListener('change', cb);
  return () => mql.removeEventListener('change', cb);
};

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MQ.reduced).matches,
    () => false,
  );
}
