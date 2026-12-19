import { useEffect, useRef } from 'react';
import { gsap } from '../utils/gsapConfig';

/**
 * Runs a GSAP animation callback scoped to a container ref and automatically
 * reverts all tweens and ScrollTriggers on unmount or dependency change.
 */
export function useGsapScroll(setupFn, deps = []) {
  const scopeRef = useRef(null);

  useEffect(() => {
    if (!scopeRef.current) return undefined;

    const ctx = gsap.context(() => {
      setupFn(scopeRef.current);
    }, scopeRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}
