
import { useState } from 'react';
import { loginUser } from '../api/auth';

function Login() {
  const [role, setRole] = useState('CUSTOMER');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    try {
      const data = await loginUser({ email, password });

      if (!data.token) {
        alert(data.message || 'Login failed');
        return;
      }

      if (data.role !== role) {
        alert('Selected role does not match your account');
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
    <div>
      <h1>Support Ticket Management System</h1>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <label>Select Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="CUSTOMER">Customer</option>
          <option value="AGENT">Agent</option>
        </select>

        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;

