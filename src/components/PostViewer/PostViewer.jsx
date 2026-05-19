import React, { useState, useEffect } from 'react';
import './PostViewer.css';

function PostViewer() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [postId, setPostId] = useState(1);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${postId}`
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setPost(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setPost(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [postId]);

  const handlePrevious = () => {
    if (postId > 1) {
      setPostId(postId - 1);
    }
  };

  const handleNext = () => {
    if (postId < 100) {
      setPostId(postId + 1);
    }
  };

  if (loading) {
    return (
      <div className="post-viewer-container">
        <h2>Post Viewer</h2>
        <div className="loading">Loading post {postId}...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="post-viewer-container">
        <h2>Post Viewer</h2>
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="post-viewer-container">
      <h2>Post Viewer</h2>
      <div className="post-controls">
        <button 
          onClick={handlePrevious} 
          disabled={postId === 1}
          className="nav-btn"
        >
          ← Previous
        </button>
        <span className="post-id">Post #{postId}</span>
        <button 
          onClick={handleNext} 
          disabled={postId === 100}
          className="nav-btn"
        >
          Next →
        </button>
      </div>
      {post && (
        <div className="post-content">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      )}
    </div>
  );
}

export default PostViewer;