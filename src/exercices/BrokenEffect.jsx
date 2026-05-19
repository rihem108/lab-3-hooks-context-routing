import React, { useState, useEffect } from 'react';
import './BrokenEffect.css';

function BrokenEffect() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [count, setCount] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  // FIX 1: Added dependency array to prevent infinite loop
  useEffect(() => {
    console.log('Count effect ran');
  }, [count]);

  // FIX 2: Added userId as dependency
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`
        );
        const data = await response.json();
        setUser(data);
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    };
    
    fetchUser();
  }, [userId]);

  // FIX 3: Added cleanup function for setInterval
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Timer tick');
    }, 1000);
    
    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="broken-effect-container">
      <h2>🔧 Fixed Broken Effect Component</h2>
      <p><strong>Issues Fixed:</strong></p>
      <ul>
        <li>✅ Infinite loop - added dependency array</li>
        <li>✅ Missing dependencies - added userId</li>
        <li>✅ Cleanup function for interval</li>
        <li>✅ Hooks called at top level only</li>
      </ul>
      
      <div className="controls">
        <div>
          <label>User ID: </label>
          <input 
            type="number" 
            value={userId} 
            onChange={(e) => setUserId(Number(e.target.value))}
            min="1"
            max="10"
          />
        </div>
        
        <div>
          <button onClick={() => setCount(c => c + 1)}>
            Count: {count}
          </button>
        </div>
        
        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? 'Hide' : 'Show'} Details
        </button>
      </div>
      
      {showDetails && user && (
        <div className="user-details">
          <h3>User Details:</h3>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
        </div>
      )}
    </div>
  );
}

export default BrokenEffect;