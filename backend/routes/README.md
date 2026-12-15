# Support Ticket Management System

## Project Overview
The Support Ticket Management System is a web-based application that allows customers to raise support tickets and agents to manage and resolve them. It provides secure authentication, role-based access, ticket assignment, status updates, and controlled ticket reassignment.

## Technologies Used

**Frontend**
- React.js
- TypeScript
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## User Roles

### Customer
- Register and log in.
- Create support tickets.
- View their own tickets.
- Track ticket status and assigned agent.

### Agent
- Log in to the agent dashboard.
- View assigned tickets.
- Update ticket status.
- Reassign a ticket within the permitted limit.

## Main Features
- User registration and login.
- Password hashing.
- JWT-based authentication.
- Role-based authorization.
- Automatic ticket assignment to an agent.
- Customer ticket tracking.
- Agent ticket management.
- Ticket status updates: OPEN, IN_PROGRESS, RESOLVED.
- One-time ticket reassignment.
- MongoDB database persistence.

## Database Models

### User
- name
- email
- password
- role

### Ticket
- title
- description
- status
- customer
- assignedAgent
- reassigned
- reassignmentCount
- reassignmentHistory
- timestamps

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |

### Tickets
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tickets/create` | Create a ticket |
| GET | `/api/tickets/my-tickets` | View customer tickets |
| GET | `/api/tickets/assigned` | View agent's assigned tickets |
| GET | `/api/tickets/agents` | Get available agents |
| PUT | `/api/tickets/update-status/:id` | Update ticket status |
| PUT | `/api/tickets/reassign/:id` | Reassign a ticket |

## Installation and Setup

### 1. Clone the Repository
```bash
git clone https://github.com/parvathi55/Support-Ticket-Management-System.git
cd Support-Ticket-Management-System
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
node server.js
```

Backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Security
- Passwords are hashed before storage.
- JWT tokens are used for authentication.
- Protected routes enforce role-based access.                                                                                   
- Environment variables store sensitive configuration.

## Author
Support Ticket Management System — FSD-24

## License
This project was developed for educational and placement training purposes.