'use client';

import { useEffect, useRef } from 'react';

export default function HeroParallax({ className }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = null;

    const update = () => {
      const y = window.scrollY || 0;
      const clamped = Math.min(y, 900);
      const translate = clamped * 0.24;
      const scale = 1.04 + clamped * 0.00018;
      el.style.transform = `translate3d(0, ${translate}px, 0) scale(${scale})`;
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={ref} className={className} aria-hidden="true" />;
}
