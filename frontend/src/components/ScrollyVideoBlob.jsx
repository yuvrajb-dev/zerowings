import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
// The un-bundled class (not ScrollyVideo.esm.jsx, whose React wrapper we
// replace below) so we can subclass it and cut its WebCodecs fetch().
import ScrollyVideo from 'scrolly-video/dist/ScrollyVideo';
import { getCachedBlob } from '../utils/videoCache';
import decodeVideoBlob from '../utils/blobVideoDecoder';

// Drop-in replacement for scrolly-video's React component with one change:
// when `src` is a blob: URL from our videoCache, WebCodecs decoding reads the
// cached Blob directly instead of fetch()ing the URL — removing the library's
// second read of the file (the extra "Fetch" entry in the Network tab). The
// <video> element read (Media entry) stays: it supplies duration metadata and
// is the playback fallback when WebCodecs is unavailable or decoding fails.

class BlobScrollyVideo extends ScrollyVideo {
  // Mirrors ScrollyVideo.decodeVideo() exactly, swapping the fetch-based
  // decoder for the blob-direct one. Any src we don't hold a Blob for (e.g.
  // the offline/404 fallback that passes the remote URL straight through)
  // keeps the original library behavior.
  async decodeVideo() {
    const blob = typeof this.src === 'string' ? getCachedBlob(this.src) : null;
    if (!blob) return super.decodeVideo();

    if (!this.useWebCodecs) {
      if (this.debug)
        console.warn('Cannot perform video decode: `useWebCodes` disabled');
      return undefined;
    }

    try {
      await decodeVideoBlob(
        blob,
        (frame) => {
          this.frames.push(frame);
        },
        this.debug,
      );
    } catch (error) {
      if (this.debug)
        console.error('Error encountered while decoding video', error);

      // Remove all decoded frames if a failure happens during decoding
      this.frames = [];

      // Force a video reload when decoding fails
      this.video.load();
    }

    // Component was torn down while frames were decoding — don't touch the DOM
    if (this.isDestroyed) return undefined;

    // If no frames, something went wrong — stay on the <video> element path
    if (this.frames.length === 0) {
      if (this.debug) console.error('No frames were received from webCodecs');

      this.onReady();
      return undefined;
    }

    // The library reads duration off the <video> element it created; decoding
    // straight from memory can outrun that element's metadata load, so wait
    // for it (the fetch-based path never hit this because its own blob fetch
    // was always slower than the metadata read).
    if (!this.video.duration) {
      await new Promise((resolve) =>
        this.video.addEventListener('loadedmetadata', resolve, { once: true }),
      );
      if (this.isDestroyed) return undefined;
    }

    // Calculate the frameRate based on number of frames and the duration
    this.frameRate = this.frames.length / this.video.duration;
    if (this.debug) console.info('Received', this.frames.length, 'frames');

    // Hide the video and add the canvas to the container
    this.canvas = document.createElement('canvas');
    this.context = this.canvas.getContext('2d');
    this.video.style.display = 'none';
    this.container.appendChild(this.canvas);
    if (this.cover) this.setCoverStyle(this.canvas);

    // Paint our first frame
    this.paintCanvasFrame(Math.floor(this.currentTime * this.frameRate));

    this.onReady();
    return undefined;
  }

  destroy() {
    this.isDestroyed = true;
    super.destroy();
  }
}

// Same surface as scrolly-video's React wrapper, with a proper effect cleanup
// so Strict Mode's double-mount never leaves a stray instance (and its hidden
// <video>) attached to the old container.
const ScrollyVideoBlob = forwardRef(
  (
    {
      src,
      transitionSpeed = 8,
      frameThreshold = 0.1,
      cover = true,
      sticky = true,
      full = true,
      trackScroll = true,
      lockScroll = true,
      useWebCodecs = true,
      videoPercentage,
      debug = false,
      onReady = () => {},
      onChange = () => {},
    },
    ref,
  ) => {
    const containerElement = useRef(null);
    const scrollyVideoRef = useRef(null);
    const [instance, setInstance] = useState(null);

    // Latest-callback refs so a new onReady/onChange identity never forces a
    // destroy/recreate of the player (they fire async, after this effect ran)
    const onReadyRef = useRef(onReady);
    const onChangeRef = useRef(onChange);
    useEffect(() => {
      onReadyRef.current = onReady;
      onChangeRef.current = onChange;
    });

    useEffect(() => {
      if (!containerElement.current) return undefined;

      const scrollyVideo = new BlobScrollyVideo({
        scrollyVideoContainer: containerElement.current,
        src,
        transitionSpeed,
        frameThreshold,
        cover,
        sticky,
        full,
        trackScroll,
        lockScroll,
        useWebCodecs,
        debug,
        onReady: (...args) => onReadyRef.current(...args),
        onChange: (...args) => onChangeRef.current(...args),
      });
      scrollyVideoRef.current = scrollyVideo;
      setInstance(scrollyVideo);

      return () => {
        scrollyVideo.destroy();
        if (scrollyVideoRef.current === scrollyVideo)
          scrollyVideoRef.current = null;
      };
    }, [
      src,
      transitionSpeed,
      frameThreshold,
      cover,
      sticky,
      full,
      trackScroll,
      lockScroll,
      useWebCodecs,
      debug,
    ]);

    useEffect(() => {
      if (
        scrollyVideoRef.current &&
        typeof videoPercentage === 'number' &&
        videoPercentage >= 0 &&
        videoPercentage <= 1
      ) {
        scrollyVideoRef.current.setVideoPercentage(videoPercentage);
      }
    }, [videoPercentage]);

    useImperativeHandle(
      ref,
      () => ({
        setVideoPercentage: instance
          ? instance.setVideoPercentage.bind(instance)
          : () => {},
      }),
      [instance],
    );

    return <div ref={containerElement} data-scrolly-container />;
  },
);

ScrollyVideoBlob.displayName = 'ScrollyVideoBlob';

export default ScrollyVideoBlob;
