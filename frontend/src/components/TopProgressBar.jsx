import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './TopProgressBar.css';

const TopProgressBar = () => {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Whenever the route changes, trigger the progress bar animation
    setVisible(true);
    setProgress(15);
    
    // Simulate loading progress
    const timer1 = setTimeout(() => setProgress(45), 200);
    const timer2 = setTimeout(() => setProgress(85), 500);
    const timer3 = setTimeout(() => {
      setProgress(100);
      
      // Fade out after reaching 100%
      setTimeout(() => {
        setVisible(false);
        // Reset to 0 after fade transition completes
        setTimeout(() => setProgress(0), 400); 
      }, 400);
    }, 800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [location.pathname]); // Dependency on pathname ensures it runs on route change

  if (!visible && progress === 0) return null;

  return (
    <div className={`top-progress-container ${visible ? 'visible' : 'hidden'}`}>
      <div 
        className="top-progress-bar" 
        style={{ width: `${progress}%` }}
        role="progressbar" 
        aria-valuenow={progress} 
        aria-valuemin="0" 
        aria-valuemax="100"
      ></div>
    </div>
  );
};

export default TopProgressBar;
