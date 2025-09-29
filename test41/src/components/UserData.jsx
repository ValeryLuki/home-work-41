import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './UserData.css';

const UserData = ({ userId }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true; 

    const fetchUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
        if (isMounted) setData(res.data);
      } catch (err) {
        if (isMounted) setError('Сталася помилка під час завантаження даних');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchUser();

    return () => { isMounted = false; };
  }, [userId]);

  if (loading) return <p className="loading">Завантаження даних...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!data) return null;

  return (
    <section className="user-data">
      <h2>Користувач {data.id}</h2>
      <p><strong>Ім'я:</strong> {data.name}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>Телефон:</strong> {data.phone}</p>
      <p><strong>Компанія:</strong> {data.company?.name}</p>
    </section>
  );
};

export default UserData;
