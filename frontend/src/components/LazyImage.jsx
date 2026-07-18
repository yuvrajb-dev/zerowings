import React, { useEffect, useRef, useState } from 'react';

// <img> whose src is withheld until the element scrolls near the viewport.
// Native loading="lazy" alone is not enough here: Chrome's distance
// thresholds (1250px on fast connections, 2500px+ on slow ones) mean images
// sitting just below the 400vh home hero still start downloading on initial
// page load, competing with the hero scroll-video for mobile bandwidth.
// Gating the src on an IntersectionObserver guarantees below-fold assets
// cost zero bytes until the user actually scrolls toward them.
const LazyImage = ({ src, rootMargin = '300px 0px', ...imgProps }) => {
  const imgRef = useRef(null);
  // No observer support: load immediately rather than never
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    const el = imgRef.current;
    if (!el || inView) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, rootMargin]);

  return (
    <img
      ref={imgRef}
      src={inView ? src : undefined}
      loading="lazy"
      decoding="async"
      {...imgProps}
    />
  );
};

export default LazyImage;
