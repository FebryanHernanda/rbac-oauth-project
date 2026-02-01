# RBAC & OAuth Project

A modern full-stack web application implementing Role-Based Access Control (RBAC) and OAuth authentication, built with **React (Vite)**, **Express (TypeScript)**, and **PostgreSQL**.

## 🚀 Features

- **🛡️ RBAC (Planned):** Secure routes and actions based on user roles and permissions.
- **🔐 OAuth (Planned):** Social login integration for seamless authentication.
- **🐳 Dockerized:** Fully containerized development environment using Docker Compose.
- **💪 TypeScript:** End-to-end type safety for both client and server.
- **🐘 PostgreSQL:** Robust relational database for data persistence.
- **✨ HeroUI:** Premium/modern UI components (formerly NextUI) for a stunning interface.
- **🎨 Tailwind CSS v4:** Modern, utility-first styling for the frontend.

---

## 🛠️ Tech Stack

### Frontend

- **Framework:** React 19 (Vite)
- **UI Components:** HeroUI (formerly NextUI)
- **Routing:** React Router v7
- **Styling:** Tailwind CSS v4
- **State Management:** Zustand
- **Data Fetching:** TanStack Query (React Query)
- **HTTP Client:** Axios

### Backend

- **Runtime:** Node.js
- **Framework:** Express with TypeScript
- **Database:** PostgreSQL
- **Query Builder:** `pg` (node-postgres)
- **Migrations:** `db-migrate`
- **Development Tooling:** `ts-node-dev`, `nodemon`

---

## 📂 Project Structure

```text
.
├── client/                # React Vite Frontend (Best Practice Structure)
│   ├── src/
│   │   ├── components/    # Reusable shared UI components
│   │   ├── features/      # Feature-based modules (logic, components, hooks)
│   │   ├── hooks/         # Global custom hooks
│   │   ├── layouts/       # Page layouts
│   │   ├── lib/           # Library configurations (HeroUI, Axios, etc.)
│   │   ├── pages/         # Application pages
│   │   ├── services/      # API service layers
│   │   ├── store/         # Global state (Zustand)
│   │   ├── types/         # Global TypeScript definitions
│   │   └── utils/         # Helper functions
│   └── Dockerfile
├── server/                # Express TypeScript Backend (Modular Structure)
│   ├── src/
│   │   ├── config/        # Environment & DB configurations
│   │   ├── controllers/   # Request handlers (logic orchestration)
│   │   ├── middleware/    # Express middlewares (Auth, RBAC, etc.)
│   │   ├── routes/        # Route definitions
│   │   ├── services/      # Business logic & DB queries
│   │   ├── utils/         # Helper utilities (ApiResponse, etc.)
│   │   ├── types/         # TypeScript definitions
│   │   └── index.ts       # Entry point
│   ├── migrations/        # Database migrations
│   └── Dockerfile
```

---

## 📡 API Standards

### Success Response Format

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response Format

```json
{
  "success": false,
  "message": "Error description",
  "error": { ... } // Only visible in development mode
}
```

---

## 🚦 Getting Started

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed.
- Node.js (v18+) and npm (optional, if running locally without Docker).

### 1. Setup Environment Variables

Clone the `.env.example` file and fill in your credentials:

```bash
cp .env.example .env
```

### 2. Run with Docker (Recommended)

The easiest way to get the project running is using Docker Compose:

```bash
docker compose up --build
```

- **Frontend:** [http://localhost:5173](http://localhost:5173)
- **Backend:** [http://localhost:8080](http://localhost:8080)
- **PostgreSQL:** `localhost:5432`

### 3. Manual Local Setup

If you prefer to run the services manually:

**Backend:**

```bash
cd server
npm install
npm run dev
```

**Frontend:**

```bash
cd client
npm install
npm run dev
```

---

## 🗄️ Database Migrations

This project uses `db-migrate` for handling database schemas.

```bash
# In the /server directory
npm run migrate:create -- name_of_migration   # Create a new migration
npm run migrate:up                            # Run migrations
npm run migrate:down                          # Rollback migrations
```

---

## 📡 API Endpoints

- `GET /health` - Check server and database connection status.

---

## 📜 Scripts

### Server

- `npm run dev`: Start development server with `ts-node-dev`.
- `npm run migrate:up`: Run database migrations.

### Client

- `npm run dev`: Start Vite development server.
- `npm run build`: Build for production.
- `npm run lint`: Run ESLint.

---

## 🤝 Contributing

1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.
