import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Cursor.css';

// Custom animated cursor: cyan dot + lagging ring.
// Desktop (fine pointer) only; writes straight to the DOM via gsap.quickTo,
// so it never triggers React re-renders or competes with the scroll-video loop.
const HOVER_TARGETS = 'a, button, summary, [role="button"], [data-cursor="hover"], .product-card1, .gallery-slide, .service-card-container';

const Cursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    document.body.classList.add('has-custom-cursor');

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });

    let visible = false;

    const onMove = (e) => {
      if (!visible) {
        visible = true;
        dot.classList.add('cursor-visible');
        ring.classList.add('cursor-visible');
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onOver = (e) => {
      if (e.target.closest(HOVER_TARGETS)) ring.classList.add('cursor-hovering');
    };
    const onOut = (e) => {
      if (e.target.closest(HOVER_TARGETS)) ring.classList.remove('cursor-hovering');
    };
    const onDown = () => ring.classList.add('cursor-pressed');
    const onUp = () => ring.classList.remove('cursor-pressed');
    const onLeaveWindow = () => {
      visible = false;
      dot.classList.remove('cursor-visible');
      ring.classList.remove('cursor-visible');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseout', onOut, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="cursor-layer" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring"></div>
      <div ref={dotRef} className="cursor-dot"></div>
    </div>
  );
};

export default Cursor;
