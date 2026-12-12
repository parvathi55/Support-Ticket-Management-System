
import { useState } from 'react';
import { registerUser } from '../api/auth';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CUSTOMER');

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    try {
      const data = await registerUser({
        name,
        email,
        password,
        role,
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
    <div>
      <h1>Support Ticket Management System</h1>
      <h2>Registration</h2>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="CUSTOMER">Customer</option>
          <option value="AGENT">Agent</option>
        </select>

        <br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;

