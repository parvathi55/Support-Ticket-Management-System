
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { registerUser } from '../api/auth.js';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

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
          <input
            id="password"
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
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
