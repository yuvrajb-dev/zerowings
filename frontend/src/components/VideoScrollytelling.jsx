import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
// Kick off the chunk download at module-evaluation time (i.e. as soon as the
// Home chunk loads) instead of inside lazy()'s first render. The component
// only mounts once the video blob is ready, so a plain lazy(() => import())
// would serialize the chunk download AFTER the full video download; starting
// it here lets both downloads run in parallel.
const scrollyVideoChunk = import('scrolly-video/dist/ScrollyVideo.esm.jsx');
// Pre-register a handler so a chunk-load failure before the first render
// never surfaces as an unhandled rejection; lazy() still sees the error.
scrollyVideoChunk.catch(() => {});
const ScrollyVideo = lazy(() => scrollyVideoChunk);
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { acquireVideo, releaseVideo } from '../utils/videoCache';
import './VideoScrollytelling.css';

gsap.registerPlugin(ScrollTrigger);

const VideoScrollytelling = ({ desktopVideo, mobileVideo, captions = [] }) => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  // blob: URL of the (single) shared download; falls back to the remote URL
  const [resolvedSrc, setResolvedSrc] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    // Use GSAP to only track progress, not pin (CSS position: sticky handles pinning flawlessly under the navbar)
    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top+=100px", // Starts tracking when container is exactly below the navbar
      end: "80% bottom", // Finishes video earlier, leaving a 20% scroll zone where it is paused on the final frame
      scrub: 0, // Set to 0 to remove GSAP lag and rely purely on Lenis for buttery smoothness
      onUpdate: (self) => {
        setProgress(self.progress);
      }
    });

    return () => st.kill();
  }, [desktopVideo, mobileVideo, isLoaded]);

  const videoSrc = isMobile ? mobileVideo : desktopVideo;

  // scrolly-video reads its src twice — once via the <video> element it
  // creates and once via fetch() for WebCodecs decoding. Downloading the file
  // once here and handing it a blob: URL makes both reads network-free, and
  // the shared cache makes route revisits cost zero requests.
  useEffect(() => {
    if (!videoSrc) return undefined;

    let cancelled = false;

    acquireVideo(videoSrc)
      .then((blobUrl) => {
        if (!cancelled) setResolvedSrc(blobUrl);
      })
      .catch(() => {
        // Download failed (offline / 404): hand the remote URL to the library
        // so the experience still works, just without the shared single fetch
        if (!cancelled) setResolvedSrc(videoSrc);
      });

    return () => {
      cancelled = true;
      releaseVideo(videoSrc);
      setResolvedSrc(null);
      setIsLoaded(false);
    };
  }, [videoSrc]);

  return (
    <div ref={containerRef} className="video-scrolly-container" style={{ height: '400vh' }}>
      <div className="video-sticky-wrapper">
        
        {!isLoaded && (
          <div className="video-loading-overlay">
            <div className="zw-loader" aria-hidden="true">
              <span className="zw-loader-ring zw-loader-ring--outer"></span>
              <span className="zw-loader-ring zw-loader-ring--inner"></span>
              <span className="zw-loader-core"></span>
            </div>
          </div>
        )}

        <div style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 0.5s ease-in-out', width: '100%', height: '100%' }}>
          {resolvedSrc && (
            <Suspense fallback={null}>
              {/* useWebCodecs (capital C — `useWebcodecs` is silently ignored)
                  stays on: it's the frame-accurate canvas path, and its
                  internal fetch reads the blob, not the network */}
              <ScrollyVideo
                src={resolvedSrc}
                trackScroll={false}
                videoPercentage={progress}
                transitionSpeed={8}
                useWebCodecs={true}
                onReady={() => setIsLoaded(true)}
              />
            </Suspense>
          )}
        </div>
        
        {/* Scroll-synced cinematic captions — purely presentational overlays.
            Visibility is derived from the same `progress` state that drives the
            video scrub, so they stay perfectly in sync with no extra listeners. */}
        {captions.map((c, i) => {
          const active = isLoaded && progress >= c.start && progress <= c.end;
          return (
            <div
              key={i}
              className={`scrolly-caption caption-${c.align || 'center'}${active ? ' caption-active' : ''}`}
            >
              {c.kicker && <span className="caption-kicker">{c.kicker}</span>}
              <h2 className="caption-title">{c.title}</h2>
              {c.text && <p className="caption-text">{c.text}</p>}
            </div>
          );
        })}

        {/* Vertical scrub progress rail — reads the same `progress` state */}
        <div
          className="scrolly-progress-rail"
          style={{ opacity: isLoaded && progress < 0.995 ? 1 : 0 }}
        >
          <div
            className="scrolly-progress-fill"
            style={{ transform: `scaleY(${progress})` }}
          />
        </div>

        <div
          className="scroll-indicator-wrapper"
          style={{ 
            opacity: (isLoaded && progress < 0.98) ? 1 : 0,
            transform: `translate(-50%, ${(progress >= 0.98 || !isLoaded) ? '20px' : '0px'})`
          }}
        >
          <span className="scroll-indicator-text">Scroll Down</span>
          <div className="scroll-indicator-mouse">
            <div className="scroll-indicator-wheel"></div>
          </div>
        </div>

        <div className="hero-scrolly-gradient"></div>
      </div>
    </div>
  );
};

export default VideoScrollytelling;
