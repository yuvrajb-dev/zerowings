import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Cinematic scroll reveal: children stagger-fade up (y: 40 → 0, opacity 0 → 1)
// as the wrapper enters the viewport. Renders the same tag/className it is given,
// so wrapping an existing element keeps the DOM and CSS untouched.
// `splitTitle` upgrades the first h1/h2/h3 inside to a masked word-by-word
// line reveal (Apple-style); the split is reverted once the animation completes,
// restoring the original DOM. Never use on the scroll-video container or any of
// its ancestors.
const Reveal = ({
  children,
  as = 'div',
  className = '',
  stagger = 0.09,
  y = 40,
  blur = false,
  splitTitle = false,
  start = 'top 85%',
  ...rest
}) => {
  const Tag = as;
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let ctx;

    const build = () => {
      if (cancelled || !ref.current) return;

      const kids = Array.from(el.children);
      const heading = splitTitle ? el.querySelector('h1, h2, h3') : null;
      const others = heading ? kids.filter((k) => k !== heading && !k.contains(heading)) : kids;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start, once: true },
        });

        let split;
        if (heading) {
          try {
            split = new SplitText(heading, {
              type: 'lines,words',
              linesClass: 'reveal-line',
            });
            tl.from(split.words, {
              yPercent: 115,
              duration: 0.95,
              ease: 'power4.out',
              stagger: 0.05,
              onComplete: () => split.revert(),
            }, 0);
          } catch {
            // If splitting fails for any reason, fall back to a plain fade-up.
            tl.from(heading, { y, opacity: 0, duration: 1, ease: 'power3.out' }, 0);
          }
        }

        const targets = others.length ? others : (heading ? [] : el);
        if (targets.length !== 0) {
          tl.from(targets, {
            y,
            opacity: 0,
            ...(blur ? { filter: 'blur(10px)' } : {}),
            duration: 1,
            ease: 'power3.out',
            stagger,
            clearProps: 'transform,opacity' + (blur ? ',filter' : ''),
          }, heading ? 0.12 : 0);
        }
      }, el);
    };

    // Split only after fonts load so line wrapping is measured correctly.
    if (splitTitle && document.fonts?.status !== 'loaded') {
      document.fonts.ready.then(build);
    } else {
      build();
    }

    return () => {
      cancelled = true;
      if (ctx) ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
};

export default Reveal;
