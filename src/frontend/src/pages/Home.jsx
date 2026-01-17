import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PostList from '../components/PostList';

const Home = ({ token, setToken }) => {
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
      })
      .catch((err) => console.error('Error posting:', err));
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 16 }}>
      <h1>X Clone</h1>

      {!token ? (
        <p>
          <Link to="/login">Login</Link> to see and post tweets.
        </p>
      ) : (
        <>
          <button onClick={() => setToken(null)}>Logout</button>
          <div style={{ marginTop: 16 }}>
            <textarea
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              placeholder="What's happening?"
              rows={3}
              style={{ width: '100%' }}
            />
            <button onClick={handlePost} style={{ marginTop: 8 }}>
              Post
            </button>
          </div>
          <PostList token={token} />
        </>
      )}
    </div>
  );
};

export default Home;
