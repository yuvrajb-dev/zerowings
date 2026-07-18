
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { acquireVideo, releaseVideo } from './utils/videoCache'
import { pickHomeVideo } from './utils/homeVideos'
import App from './App.jsx'

// Warm the home hero video as early as the bundle runs, well before the lazy
// Home + ScrollyVideo chunks mount it. The inline script in index.html
// started this download at HTML-parse time; acquireVideo adopts that exact
// promise, so a second network request is impossible by construction.
// (A <link rel=preload> must NOT be used for this: Chrome can't reliably
// match an in-flight preload to a fetch(), which caused the video to
// download twice on real network speeds.)
if (window.location.pathname === '/') {
  const homeVideo = pickHomeVideo()
  // Release only after resolve — the finished blob stays cached for the
  // component; releasing mid-flight would abort the download.
  acquireVideo(homeVideo).then(() => releaseVideo(homeVideo)).catch(() => {})
}

createRoot(document.getElementById('root')).render(
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
)
