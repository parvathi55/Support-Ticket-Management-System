
const API_URL = 'http://localhost:5000/api/tickets';

function getHeaders() {
  const token = localStorage.getItem('token');

  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

// CUSTOMER - CREATE TICKET
export async function createTicket(data: {
  title: string;
  description: string;
}) {
  const response = await fetch(`${API_URL}/create`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });

  return response.json();
}

// CUSTOMER - VIEW OWN TICKETS
export async function getMyTickets() {
  const response = await fetch(`${API_URL}/my-tickets`, {
    method: 'GET',
    headers: getHeaders(),
  });

  return response.json();
}

// AGENT - VIEW ASSIGNED TICKETS
export async function getAssignedTickets() {
  const response = await fetch(`${API_URL}/assigned`, {
    method: 'GET',
    headers: getHeaders(),
  });

  return response.json();
}

// AGENT - VIEW AVAILABLE AGENTS
export async function getAgents() {
  const response = await fetch(`${API_URL}/agents`, {
    method: 'GET',
    headers: getHeaders(),
  });

  return response.json();
}

// AGENT - UPDATE TICKET STATUS
export async function updateTicketStatus(
  id: string,
  status: string
) {
  const response = await fetch(`${API_URL}/update-status/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ status }),
  });

  return response.json();
}

// AGENT - REASSIGN TICKET
export async function reassignTicket(
  id: string,
  newAgentId: string
) {
  const response = await fetch(`${API_URL}/reassign/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ newAgentId }),
  });

  return response.json();
}

