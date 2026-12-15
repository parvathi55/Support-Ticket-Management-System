
# Support Ticket Management System

![Project Banner](https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,20,24&height=180&section=header&text=Support%20Ticket%20Management&fontSize=32&fontColor=334155&animation=fadeIn&desc=Full%20Stack%20Web%20Application&descAlignY=70&descSize=16)

<p align="center">
  A full-stack web application designed to simplify customer support operations through ticket creation, assignment, tracking, and resolution.
</p>

<p align="center">
  ![React](https://img.shields.io/badge/React-DBEAFE?style=for-the-badge&logo=react&logoColor=2563EB)
  ![Vite](https://img.shields.io/badge/Vite-F3E8FF?style=for-the-badge&logo=vite&logoColor=7C3AED)
  ![CSS](https://img.shields.io/badge/CSS-FCE7F3?style=for-the-badge&logo=css3&logoColor=DB2777)
  ![JavaScript](https://img.shields.io/badge/JavaScript-FEF3C7?style=for-the-badge&logo=javascript&logoColor=D97706)
</p>

<p align="center">
  ![Node.js](https://img.shields.io/badge/Node.js-D1FAE5?style=for-the-badge&logo=node.js&logoColor=059669)
  ![Express](https://img.shields.io/badge/Express-E2E8F0?style=for-the-badge&logo=express&logoColor=334155)
  ![MongoDB](https://img.shields.io/badge/MongoDB-D1FAE5?style=for-the-badge&logo=mongodb&logoColor=059669)
  ![JWT](https://img.shields.io/badge/JWT-FCE7F3?style=for-the-badge&logo=jsonwebtokens&logoColor=DB2777)
</p>

---

## Project Overview

The **Support Ticket Management System** is a full-stack web application that allows customers to raise support tickets and agents to manage and resolve them.

It provides secure authentication, role-based access, automatic ticket assignment, status tracking, and controlled ticket reassignment.

## Key Features

| Feature | Description |
|---|---|
| User Authentication | Secure registration and login |
| Password Security | Password hashing using bcryptjs |
| JWT Authentication | Token-based user authentication |
| Role-Based Access | Separate customer and agent permissions |
| Ticket Creation | Customers can raise support tickets |
| Automatic Assignment | New tickets are assigned to an agent |
| Ticket Tracking | Customers can monitor ticket status |
| Status Management | Agents can update ticket status |
| Ticket Reassignment | Tickets can be reassigned once |
| Database Storage | MongoDB stores users and tickets |

## User Roles

### Customer

- Register and log in.
- Create support tickets.
- View their own tickets.
- Track ticket status.
- View the assigned agent.

### Agent

- Log in to the agent dashboard.
- View assigned tickets.
- Update ticket status.
- View available agents.
- Reassign tickets within the permitted limit.

## Ticket Lifecycle

```text
Customer Creates Ticket
          |
          v
Automatic Agent Assignment
          |
          v
       OPEN
          |
          v
    IN_PROGRESS
          |
          v
      RESOLVED
```

Agents can also reassign a ticket once, with reassignment history recorded in the database.

## Technology Stack

### Frontend

![React](https://img.shields.io/badge/React-DBEAFE?style=flat-square&logo=react&logoColor=2563EB)
![JavaScript](https://img.shields.io/badge/JavaScript-FEF3C7?style=flat-square&logo=javascript&logoColor=D97706)
![Vite](https://img.shields.io/badge/Vite-F3E8FF?style=flat-square&logo=vite&logoColor=7C3AED)
![CSS](https://img.shields.io/badge/CSS-FCE7F3?style=flat-square&logo=css3&logoColor=DB2777)

- React.js
- JavaScript (JSX)
- Vite
- CSS
- React Router

### Backend

![Node.js](https://img.shields.io/badge/Node.js-D1FAE5?style=flat-square&logo=node.js&logoColor=059669)
![Express](https://img.shields.io/badge/Express-E2E8F0?style=flat-square&logo=express&logoColor=334155)

- Node.js
- Express.js
- JWT Authentication
- bcryptjs

### Database

![MongoDB](https://img.shields.io/badge/MongoDB-D1FAE5?style=flat-square&logo=mongodb&logoColor=059669)

- MongoDB
- Mongoose

### Deployment

- Backend: Render
- Database: MongoDB Atlas
- Frontend: Deployment pending

## System Architecture

```mermaid
flowchart TD
    A[Customer / Agent] --> B[React Frontend]
    B --> C[Express REST API]
    C --> D[JWT Authentication]
    C --> E[Business Logic]
    E --> F[Mongoose]
    F --> G[(MongoDB Atlas)]
    G --> F
    F --> E
    E --> C
    C --> B
```

## Database Models

### User Model

| Field | Description |
|---|---|
| name | User's name |
| email | Unique email address |
| password | Hashed password |
| role | CUSTOMER or AGENT |
| timestamps | Creation and update dates |

### Ticket Model

| Field | Description |
|---|---|
| title | Ticket title |
| description | Issue description |
| status | OPEN, IN_PROGRESS, RESOLVED |
| customer | Reference to customer |
| assignedAgent | Reference to assigned agent |
| reassigned | Reassignment indicator |
| reassignmentCount | Number of reassignments |
| reassignmentHistory | Previous reassignment details |
| timestamps | Creation and update dates |

## REST API Documentation

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |

### Ticket Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tickets/create` | Create a ticket |
| GET | `/api/tickets/my-tickets` | View customer tickets |
| GET | `/api/tickets/assigned` | View agent's assigned tickets |
| GET | `/api/tickets/agents` | Get available agents |
| PUT | `/api/tickets/update-status/:id` | Update ticket status |
| PUT | `/api/tickets/reassign/:id` | Reassign a ticket |

## Project Structure

```text
Support-Ticket-Management-System/
│
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Ticket.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── ticketRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
└── README.md
```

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

Backend runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## Security Implementation

- Passwords are hashed using bcryptjs.
- JWT tokens authenticate users.
- Protected routes verify user permissions.
- Role-based authorization restricts access.
- Environment variables store sensitive configuration.

## Deployment

| Component | Platform | Status |
|---|---|---|
| Backend | Render | Deployed |
| Database | MongoDB Atlas | Connected |
| Frontend | Vercel | Pending |

**Backend URL:**  
https://support-ticket-management-system-1lbj.onrender.com

## Future Enhancements

- Email notifications.
- Ticket priority management.
- Advanced search and filtering.
- Admin dashboard.
- Ticket analytics and reports.

## Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack application development.
- React frontend development.
- REST API development using Node.js and Express.
- MongoDB database integration.
- JWT authentication and authorization.
- Backend deployment using Render.
- Frontend and backend integration.

## Project Information

**Project Name:** Support Ticket Management System

**Category:** Full Stack Development

**Project ID:** FSD-24

**Purpose:** Educational and placement training project.

---

<p align="center">
  <strong>Support Ticket Management System</strong>
  <br/>
  Built to make customer support management easier and more organized.
</p>
