import React, { useState } from 'react';
import PostList from '../components/PostList';

const Home = () => {
  const [token, setToken] = useState(null);
  const [postContent, setPostContent] = useState('');

  const handlePost = () => {
    if (!postContent) return;
    fetch('/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content: postContent }),
    })
      .then((res) => res.json())
      .then(() => {
        setPostContent('');
        // Refresh posts could be improved with real-time updates
      })
      .catch((err) => console.error('Error posting:', err));
  };

  return (
    <div>
      <h1>Welcome to the Twitter/X Clone Home Page</h1>
      {!token ? (
        <p>Please login to see and post tweets.</p>
      ) : (
        <>
          <textarea
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            placeholder="What's happening?"
          />
          <button onClick={handlePost}>Post</button>
          <PostList token={token} />
        </>
      )}
    </div>
  );
};

export default Home;
