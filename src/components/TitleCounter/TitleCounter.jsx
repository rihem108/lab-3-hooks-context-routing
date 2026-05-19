import React, { useState, useEffect } from 'react';
import './TitleCounter.css';

function TitleCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="title-counter-container">
      <h2 className="title-counter-heading">Title Counter</h2>
      <div className="title-counter-value">
        {count}
      </div>
      <div className="title-counter-buttons">
        <button
          className="title-counter-btn increment-btn"
          onClick={increment}
        >
          +
        </button>
        <button
          className="title-counter-btn reset-btn"
          onClick={reset}
        >
          Reset
        </button>
      </div>
      <p className="title-counter-note">
        Check the browser tab title - it updates with each count change!
      </p>
    </div>
  );
}

export default TitleCounter;