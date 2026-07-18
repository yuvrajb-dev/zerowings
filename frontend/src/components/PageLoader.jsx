import React from 'react';

// Full-page route loader: orbital brand mark, shimmering wordmark, sweep bar.
// Styles live in index.css alongside the reusable .zw-loader mark.
const PageLoader = () => (
  <div className="page-loader" role="status" aria-label="Loading page">
    <div className="zw-loader" aria-hidden="true">
      <span className="zw-loader-ring zw-loader-ring--outer"></span>
      <span className="zw-loader-ring zw-loader-ring--inner"></span>
      <span className="zw-loader-core"></span>
    </div>
    <p className="page-loader-wordmark">
      ZEROWINGS
      <span className="page-loader-tagline">AEROSPACE</span>
    </p>
    <span className="page-loader-bar" aria-hidden="true"></span>
  </div>
);

export default PageLoader;
