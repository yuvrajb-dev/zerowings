import React, { useState, useEffect, useCallback, useRef } from 'react';
import './Gallery.css';

import heroImg1 from './assets/Gallery_Hero_1.webp';
import heroImg2 from './assets/Gallery_Hero_2.webp';
import heroImg3 from './assets/Gallery_Hero_3.webp';
import heroImg4 from './assets/Gallery_Hero_4.webp';
import heroImg5 from './assets/Gallery_Hero_5.webp';
import heroImg6 from './assets/Gallery_Hero_6.webp';
import heroImg7 from './assets/Gallery_Hero_7.webp';


const slides = [
  { id: 1, src: heroImg1, alt: 'Zerowings Drone Operations 1' },
  { id: 2, src: heroImg2, alt: 'Zerowings Drone Operations 2' },
  { id: 3, src: heroImg3, alt: 'Zerowings Drone Operations 3' },
  { id: 4, src: heroImg4, alt: 'Zerowings Drone Operations 4' },
  { id: 5, src: heroImg5, alt: 'Zerowings Drone Operations 5' },
  { id: 6, src: heroImg6, alt: 'Zerowings Drone Operations 6' },
  { id: 7, src: heroImg7, alt: 'Zerowings Drone Operations 7' },
];

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [lightboxVisible, setLightboxVisible] = useState(false);
  const intervalRef = useRef(null);
  const total = slides.length;

  // Determine CSS class for each slide based on its position relative to current
  const getSlideClass = useCallback(
    (index) => {
      const diff = ((index - currentIndex) % total + total) % total;

      if (diff === 0) return 'slide-center';
      if (diff === 1) return 'slide-right';
      if (diff === total - 1) return 'slide-left';
      if (diff === 2) return 'slide-far-right';
      if (diff === total - 2) return 'slide-far-left';
      return 'slide-hidden';
    },
    [currentIndex, total]
  );

  // Navigate to a specific slide
  const goToSlide = useCallback(
    (index) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrentIndex(index);
      setTimeout(() => setIsTransitioning(false), 650);
    },
    [isTransitioning]
  );

  // Auto-advance using a ref-based approach to avoid stale closure issues
  const currentIndexRef = useRef(currentIndex);
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const startAutoPlay = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      const next = (currentIndexRef.current + 1) % total;
      setCurrentIndex(next);
      // Brief transition lock
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 650);
    }, 4000);
  }, [total]);

  useEffect(() => {
    startAutoPlay();
    return () => clearInterval(intervalRef.current);
  }, [startAutoPlay]);

  // Pause auto-play on hover
  const handleMouseEnter = () => clearInterval(intervalRef.current);
  const handleMouseLeave = () => startAutoPlay();

  // Lightbox handlers
  const openLightbox = (slide) => {
    setLightboxImg(slide);
    setLightboxOpen(true);
    // Defer adding the visible class for CSS transition
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setLightboxVisible(true);
      });
    });
    // Pause slider
    clearInterval(intervalRef.current);
  };

  const closeLightbox = () => {
    setLightboxVisible(false);
    setTimeout(() => {
      setLightboxOpen(false);
      setLightboxImg(null);
      startAutoPlay();
    }, 400);
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && lightboxOpen) {
        closeLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  // Fully lock background scrolling while the lightbox is open.
  // position: fixed (rather than overflow: hidden) also defeats iOS Safari
  // rubber-band scrolling, so the page underneath can never move or peek.
  useEffect(() => {
    if (!lightboxOpen) return;
    const body = document.body;
    const scrollY = window.scrollY;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prev = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    };
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      // Compensate for the vanished scrollbar so the page doesn't shift
      body.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => {
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.left = prev.left;
      body.style.right = prev.right;
      body.style.width = prev.width;
      body.style.overflow = prev.overflow;
      body.style.paddingRight = prev.paddingRight;
      // Jump straight back — html has scroll-behavior: smooth, which would
      // otherwise animate this restore and visibly glide the page.
      const html = document.documentElement;
      const prevScrollBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, scrollY);
      html.style.scrollBehavior = prevScrollBehavior;
    };
  }, [lightboxOpen]);

  // On the mobile grid layout every image is "active", so any tap should preview
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <section id="gallery" className="gallery-section">
  

      <div
        className="gallery-slider-wrapper"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="gallery-slider-viewport">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`gallery-slide ${getSlideClass(index)}`}
              onClick={() =>
                isMobile || index === currentIndex ? openLightbox(slide) : goToSlide(index)
              }
            >
              <img loading="lazy" src={slide.src} alt={slide.alt} draggable="false" />
            </div>
          ))}
        </div>
      </div>

      <div className="gallery-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`gallery-indicator${index === currentIndex ? ' active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className={`gallery-lightbox-overlay${lightboxVisible ? ' lightbox-open' : ''}`}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg ? lightboxImg.alt : 'Image preview'}
        >
          <div
            className="gallery-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="gallery-lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image preview"
              autoFocus
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </svg>
            </button>
            {lightboxImg && (
              <img src={lightboxImg.src} alt={lightboxImg.alt} draggable="false" />
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;