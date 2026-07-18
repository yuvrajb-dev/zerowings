// Shared, refcounted video blob cache.
//
// scrolly-video consumes its `src` twice: once through the <video> element it
// creates (preload="auto" + load() — the "video format" request in DevTools)
// and once through fetch() for WebCodecs frame decoding (the "file format"
// request). Downloading the file here a single time and handing out a blob:
// URL makes both of those reads memory-local, so each video costs exactly one
// network request per session — and zero on SPA route revisits while cached.

// ~6 videos ≈ 20 MB worst case with the current assets. Only idle entries
// (refCount 0) are evicted; revisit this cap before shipping much larger files.
const MAX_ENTRIES = 6;

// url -> { promise, blobUrl, refCount, controller }
// Map iteration order doubles as LRU order: acquire re-inserts the entry.
const cache = new Map();

const evictIdleEntries = () => {
  for (const [url, entry] of cache) {
    if (cache.size <= MAX_ENTRIES) break;
    if (entry.refCount === 0 && entry.blobUrl) {
      URL.revokeObjectURL(entry.blobUrl);
      cache.delete(url);
    }
  }
};

// The inline script in index.html may have already started downloading the
// home hero video at HTML-parse time (window.__zwHomeVideoPreload). Adopting
// that promise here keeps the single-download guarantee while letting the
// request start long before this module is even parsed. One-shot: consumed
// on first matching acquire.
const adoptPreload = (url) => {
  const pre = typeof window !== 'undefined' && window.__zwHomeVideoPreload;
  if (!pre || pre.url !== url) return null;
  delete window.__zwHomeVideoPreload;
  return pre.promise;
};

// Returns a promise of a blob: URL for `url`, downloading it at most once no
// matter how many callers ask concurrently. Every acquire must be paired with
// a releaseVideo(url) — the blob itself stays cached after release for reuse.
export const acquireVideo = (url) => {
  let entry = cache.get(url);

  if (entry) {
    // Re-insert so Map order stays least-recently-used first
    cache.delete(url);
    cache.set(url, entry);
  } else {
    const controller = new AbortController();
    entry = { promise: null, blobUrl: null, refCount: 0, controller };
    const fetchBlob = () =>
      fetch(url, { signal: controller.signal, priority: 'high' }).then((res) => {
        if (!res.ok) throw new Error(`Video fetch failed (${res.status}): ${url}`);
        return res.blob();
      });
    const preloaded = adoptPreload(url);
    // A failed/aborted preload falls back to a normal fetch so the video
    // still loads (the preload script may be blocked or raced offline)
    entry.promise = (preloaded ? preloaded.catch(fetchBlob) : fetchBlob())
      .then((blob) => {
        entry.blobUrl = URL.createObjectURL(blob);
        return entry.blobUrl;
      })
      .catch((err) => {
        // Drop failed/aborted downloads so a later mount can retry
        if (cache.get(url) === entry) cache.delete(url);
        throw err;
      });
    cache.set(url, entry);
    evictIdleEntries();
  }

  entry.refCount += 1;
  return entry.promise;
};

export const releaseVideo = (url) => {
  const entry = cache.get(url);
  if (!entry) return;

  entry.refCount = Math.max(0, entry.refCount - 1);

  // Last holder left while the download was still in flight: cancel it rather
  // than waste the bandwidth. Finished blobs are kept (evicted LRU) so a
  // route revisit costs no network. Never revoke an in-use URL — the library
  // may call video.load() again on decode failure, which re-resolves it.
  if (entry.refCount === 0 && !entry.blobUrl) {
    entry.controller.abort();
    cache.delete(url);
  }
};
