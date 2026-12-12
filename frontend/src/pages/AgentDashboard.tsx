
import { useEffect, useState } from 'react';
import {
  getAssignedTickets,
  getAgents,
  updateTicketStatus,
  reassignTicket,
} from '../api/tickets';

function AgentDashboard() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [agents, setAgents] = useState<any[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<Record<string, string>>({});
  const [selectedAgent, setSelectedAgent] = useState<Record<string, string>>({});

  async function loadData() {
    const ticketData = await getAssignedTickets();
    const agentData = await getAgents();

    if (Array.isArray(ticketData)) {
      setTickets(ticketData);
    } else {
      alert(ticketData.message || 'Unable to load tickets');
    }

    if (Array.isArray(agentData)) {
      setAgents(agentData);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleStatusUpdate(id: string) {
    const status = selectedStatus[id] || 'OPEN';
    const data = await updateTicketStatus(id, status);

    alert(data.message || 'Status update completed');

    if (data.ticket) {
      loadData();
    }
  }

  async function handleReassign(id: string) {
    const newAgentId = selectedAgent[id];

    if (!newAgentId) {
      alert('Please select an agent');
      return;
    }

    const data = await reassignTicket(id, newAgentId);

    alert(data.message || 'Reassignment completed');

    if (data.ticket) {
      loadData();
    }
  }

  return (
    <div>
      <h1>Agent Dashboard</h1>

      <h2>Assigned Tickets</h2>

      {tickets.length === 0 ? (
        <p>No assigned tickets found.</p>
      ) : (
        tickets.map((ticket) => (
          <div key={ticket._id}>
            <h3>{ticket.title}</h3>
            <p>{ticket.description}</p>
            <p>Status: {ticket.status}</p>
            <p>
              Customer: {ticket.customer?.name || 'Unknown'}
            </p>

            <h3>Update Status</h3>

            <select
              value={selectedStatus[ticket._id] || ticket.status || 'OPEN'}
              onChange={(e) =>
                setSelectedStatus({
                  ...selectedStatus,
                  [ticket._id]: e.target.value,
                })
              }
            >
              <option value="OPEN">Open</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
            </select>

            <button onClick={() => handleStatusUpdate(ticket._id)}>
              Update Status
            </button>

            <h3>Reassign Ticket</h3>

            {ticket.reassignmentCount >= 1 ? (
              <p>This ticket has already been reassigned.</p>
            ) : (
              <>
                <select
                  value={selectedAgent[ticket._id] || ''}
                  onChange={(e) =>
                    setSelectedAgent({
                      ...selectedAgent,
                      [ticket._id]: e.target.value,
                    })
                  }
                >
                  <option value="">Select Agent</option>

                  {agents
                    .filter((agent) => agent._id !== localStorage.getItem('userId'))
                    .map((agent) => (
                      <option key={agent._id} value={agent._id}>
                        {agent.name} ({agent.email})
                      </option>
                    ))}
                </select>

                <button onClick={() => handleReassign(ticket._id)}>
                  Reassign Ticket
                </button>
              </>
            )}

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default AgentDashboard;
