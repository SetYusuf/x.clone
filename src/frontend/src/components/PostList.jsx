import React, { useEffect, useState } from 'react';

const PostList = ({ token }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('/api/posts', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((error) => console.error('Error fetching posts:', error));
  }, [token]);

  return (
    <div style={{ marginTop: 16 }}>
      <h2>Timeline</h2>
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}>
            <p style={{ margin: 0 }}>{post.content}</p>
            <small>Posted at: {new Date(post.createdAt).toLocaleString()}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default PostList;
