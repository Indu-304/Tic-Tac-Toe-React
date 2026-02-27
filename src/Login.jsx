import { useState } from 'react';
import './Login.css';

export default function Login({ onLogin, onShowRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    const validUsers = {
        'admin': 'password123',
        'indu': '1234'
    };

    if (!validUsers[username]) {
      setError('Invalid username');
      return;
    }

    if (validUsers[username] !== password) {
      setError('Invalid password');
      return;
    }

    // Call parent function to log in
    onLogin(username);
    setUsername('');
    setPassword('');
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>🎮 Tic Tac Toe</h1>
        <p>Sign in to play</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <p>
          Not a user?{' '}
          <a
            href="#!"
            onClick={(e) => {
              e.preventDefault();
              onShowRegister && onShowRegister();
            }}
          >
            <u>Register here</u>
          </a>
        </p>

          {error && <div className="error-msg">{error}</div>}

          <button type="submit" className="login-btn">Login</button>
        </form>
      </div>
    </div>
  );
}