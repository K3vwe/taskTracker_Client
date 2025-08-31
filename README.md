# Task Tracker App

A full-stack Task Tracker that allows users and teams to create, manage, and monitor tasks with real-time updates, authentication, and role-based access. Designed to practice end-to-end DevOps workflows including CI/CD, containerization, and cloud deployment.

---

## Features

Phase 1
- User registration and authentication (JWT-based)
- Create, read, update, and delete tasks
- Task statuses: To-Do, In Progress, Done
- Set due dates and priorities

Phase 2
- Optional: Assign tasks to users
- Responsive UI with React
- RESTful API with Node.js and Express
- PostgreSQL for persistent data
- Dockerized for easy setup
- CI/CD integration via GitHub Actions


User Roles
Admin - Can manage all users and tasks
Users - can manage their own tasks

---

## Tech Stack

### Frontend
- React / Next.js
- TailwindCSS / Bootstrap
- Axios for API communication

### Backend
- Node.js + Express
- JWT Authentication
- MySQL / Prisma

### DevOps & Deployment
- Docker & Docker Compose
- GitHub Actions (CI/CD)
- Cloud Deployment (Render / AWS / DigitalOcean)
- Optional: NGINX reverse proxy
- Optional: Monitoring (Prometheus + Grafana)

---

## Folder Structure
/client -> React frontend
/server -> Express backend
/database -> SQL scripts / migrations
/.github -> GitHub Actions workflows
/docker -> Dockerfiles and Compose

---

## Designing the Data Models
The database table uses ERD (Entity Relationship Diagram)
- Users: id, name, email, passwordHash, role
- Tasks: id, title, description, status, dueDate, priority, userId (FK)
 Optional tables:
- Comments: id, content, taskId, userId
- Teams: id, name
- Task_Assignees: taskId, userId (for many-to-many)

---

## Define the API Endpoints
POST    /auth/register         -> Register new user  
POST    /auth/login            -> Login user  
GET     /tasks                 -> Get all tasks for user  
POST    /tasks                 -> Create new task  
PUT     /tasks/:id             -> Update task  
DELETE  /tasks/:id             -> Delete task  
PATCH   /tasks/:id/status      -> Change status only  

---

## Milestones / Timeline
- Week 1: Setup repo, plan DB, basic backend
- Week 2: Build REST API, Dockerize backend
- Week 3: Build frontend, connect to backend
- Week 4: CI/CD pipeline, deploy to cloud, add basic monitoring

---

## UX/UI Wireframes
- Login/Register Page
- Dashboard (task list with filters)
- Task Detail View
- Task Edit/Create Page
- Use tools like Figma or Excalidraw (or paper).

---

## DevOps Plan
- Handle environment variables
- Structure CI/CD pipeline
- Host frontend/backend/db
- Store logs (basic now, expand later)
- Monitor uptime (simple heartbeat API check to start)