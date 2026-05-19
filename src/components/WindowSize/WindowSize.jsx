import React, { useState, useEffect } from 'react';
import './WindowSize.css';

function WindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="window-size-container">
      <h2 className="window-size-heading">Window Size Monitor</h2>
      <div className="window-size-values">
        <div className="size-card">
          <span className="size-label">Width</span>
          <span className="size-value">{windowSize.width}px</span>
        </div>
        <div className="size-card">
          <span className="size-label">Height</span>
          <span className="size-value">{windowSize.height}px</span>
        </div>
      </div>
      <p className="window-size-note">
        Resize your browser window to see changes!
      </p>
    </div>
  );
}

export default WindowSize;