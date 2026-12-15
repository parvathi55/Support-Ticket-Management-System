
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { loginUser } from '../api/auth.js';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const data = await loginUser({ email, password });

      if (!data.token) {
        alert(data.message || 'Login failed');
        return;
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);
      localStorage.setItem('userId', data.userId);

      alert('Login successful');

      window.location.href =
        data.role === 'CUSTOMER'
          ? '/customer-dashboard'
          : '/agent-dashboard';
    } catch {
      alert('Unable to connect to backend');
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-header">
        <h1>Support Ticket Management System</h1>
        <p>Welcome back! Login to continue.</p>
      </div>

      <form className="auth-form" onSubmit={handleLogin}>
        <h2>Login</h2>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="auth-button">
          Login
        </button>

        <p className="auth-link">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
