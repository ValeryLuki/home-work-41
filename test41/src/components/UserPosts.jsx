import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './UserPosts.css';

const UserPosts = ({ userId }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(`https://jsonplaceholder.typicode.com/posts`, {
          params: { userId }
        });
        if (isMounted) setPosts(res.data);
      } catch (err) {
        if (isMounted) setError('Сталася помилка під час завантаження постів');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchPosts();

    return () => { isMounted = false; };
  }, [userId]);

  if (loading) return <p className="loading">Завантаження постів...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!posts || posts.length === 0) return <p className="muted">Пости відсутні.</p>;

  return (
    <section className="user-posts">
      <h3>Пости користувача {userId}:</h3>
      <ul>
        {posts.map(post => (
          <li key={post.id} className="post-item">
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default UserPosts;
