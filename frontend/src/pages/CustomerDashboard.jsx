
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTicket, getMyTickets } from '../api/tickets.js';

function CustomerDashboard() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    navigate('/');
  }

  async function loadTickets() {
    try {
      const data = await getMyTickets();

      if (Array.isArray(data)) {
        setTickets(data);
      } else {
        alert(data.message || 'Unable to load tickets');
      }
    } catch {
      alert('Unable to connect to ticket API');
    }
  }

  useEffect(() => {
    loadTickets();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await createTicket({ title, description });

      if (data.ticket) {
        alert('Ticket created successfully');
        setTitle('');
        setDescription('');
        await loadTickets();
      } else {
        alert(data.message || 'Ticket creation failed');
      }
    } catch {
      alert('Unable to connect to backend');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button onClick={handleLogout} style={{ float: 'right' }}>
        Logout
      </button>

      <h1>Customer Dashboard</h1>

      <h2>Raise Support Ticket</h2>

      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Ticket Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Describe your issue"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Ticket'}
        </button>
      </form>

      <h2>My Tickets</h2>

      {tickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        tickets.map((ticket) => (
          <div key={ticket._id}>
            <h3>{ticket.title}</h3>
            <p>{ticket.description}</p>
            <p>Status: {ticket.status}</p>
            <p>
              Assigned Agent: {ticket.assignedAgent?.name || 'Not assigned'}
            </p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default CustomerDashboard;


