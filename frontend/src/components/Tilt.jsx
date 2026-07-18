import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Subtle 3D tilt-on-hover wrapper for cards. Rotation follows the cursor and
// springs back on leave. Desktop (fine pointer) only; GPU transforms via
// gsap.quickTo with zero React re-renders. The wrapper carries the transform,
// so the child's own CSS hover effects keep working untouched.
const Tilt = ({ children, max = 6, className = '', style }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    gsap.set(el, { transformPerspective: 900 });
    const rxTo = gsap.quickTo(el, 'rotationX', { duration: 0.55, ease: 'power3.out' });
    const ryTo = gsap.quickTo(el, 'rotationY', { duration: 0.55, ease: 'power3.out' });

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;   // -0.5 … 0.5
      const py = (e.clientY - r.top) / r.height - 0.5;
      rxTo(-py * max * 2);
      ryTo(px * max * 2);
    };
    const onLeave = () => {
      rxTo(0);
      ryTo(0);
    };

    el.addEventListener('mousemove', onMove, { passive: true });
    el.addEventListener('mouseleave', onLeave, { passive: true });

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [max]);

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform', ...style }}>
      {children}
    </div>
  );
};

export default Tilt;
