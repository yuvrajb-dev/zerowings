// Single source of truth for the home hero scroll-video paths and the
// mobile/desktop breakpoint. Used by both the early warmup in main.jsx and
// Home.jsx so they can never drift apart.

export const HOME_DESKTOP_VIDEO = '/Desktop_View_Product/Home_Desktop.mp4';
export const HOME_MOBILE_VIDEO = '/Mobile_Res_Product/Home_Res.mp4';

// Must match the isMobile logic in VideoScrollytelling.jsx
export const MOBILE_BREAKPOINT = 768;

export const pickHomeVideo = () =>
  window.innerWidth <= MOBILE_BREAKPOINT ? HOME_MOBILE_VIDEO : HOME_DESKTOP_VIDEO;
