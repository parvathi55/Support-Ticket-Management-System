
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { registerUser } from '../api/auth.js';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function handleRegister(e) {
    e.preventDefault();

    try {
      const data = await registerUser({
        name,
        email,
        password,
        role: 'CUSTOMER',
      });

      if (data.message === 'Registration successful') {
        alert('Registration successful! Please login.');
        window.location.href = '/';
      } else {
        alert(data.message || 'Registration failed');
      }
    } catch {
      alert('Unable to connect to backend');
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-header">
        <h1>Support Ticket Management System</h1>
        <p>Create your account to get started.</p>
      </div>

      <form className="auth-form" onSubmit={handleRegister}>
        <h2>Registration</h2>

        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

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

          <div style={{
            position: 'relative',
            width: '100%',
            height: '48px'
          }}>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                height: '48px',
                boxSizing: 'border-box',
                padding: '0 48px 0 15px',
                margin: 0
              }}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              style={{
                position: 'absolute',
                right: '0',
                top: '0',
                width: '48px',
                height: '48px',
                margin: '0',
                padding: '0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                borderRadius: '0',
                background: 'transparent',
                color: '#2563eb',
                cursor: 'pointer',
                transform: 'none'
              }}
            >
              {showPassword ? (
                <svg width="21" height="21" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3l18 18" />
                  <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                  <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.2-2.3 3.2" />
                  <path d="M6.2 6.2C3.9 7.7 2.8 9.7 2.5 12c.8 2.2 4.2 7 9.5 7 1 0 2-.2 2.8-.5" />
                </svg>
              ) : (
                <svg width="21" height="21" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <button type="submit" className="auth-button">
          Register
        </button>

        <p className="auth-link">
          Already have an account? <Link to="/">Login here</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;

