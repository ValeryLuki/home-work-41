import React, { useState } from 'react';
import UserData from './components/UserData';
import UserPosts from './components/UserPosts';
import './App.css';

const App = () => {
  const [userId, setUserId] = useState(1);

  return (
    <main className="app">
      <h1>Інформація про користувача та його пости</h1>

      <div className="controls">
        <button
          className="btn"
          onClick={() => setUserId(prev => Math.max(1, prev - 1))}
        >
          Попередній
        </button>

        <button
          className="btn"
          onClick={() => setUserId(prev => prev + 1)}
        >
          Наступний користувач
        </button>

        <span className="user-id">userId: {userId}</span>
      </div>

      <UserData userId={userId} />
      <UserPosts userId={userId} />
    </main>
  );
};

export default App;
