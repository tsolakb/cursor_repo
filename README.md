# Social Dance Events

A web app to list and advertise social-dance events (socials, classes, workshops, festivals). Anyone can register, post events with banner images, and browse public listings with filters.

## Stack

- **Backend**: Java 21, Spring Boot 3.5, H2 (embedded file DB), Flyway, JWT auth
- **Frontend**: React, Vite, TypeScript, Tailwind CSS, React Router

## Prerequisites

- Java 21+
- Node.js 20+

## Quick start

### 1. Backend

```bash
cd backend
./mvnw spring-boot:run
```

API: [http://localhost:8080](http://localhost:8080)  
H2 console (dev): [http://localhost:8080/h2-console](http://localhost:8080/h2-console) — JDBC URL `jdbc:h2:file:./data/socialdance`, user `sa`, empty password.

### 2. Frontend

```bash
cd frontend
cp .env.example .env.local   # optional; default uses Vite proxy
npm install
npm run dev
```

App: [http://localhost:5173](http://localhost:5173)

The Vite dev server proxies `/api` and `/uploads` to the backend.

## Configuration

| Variable | Where | Description |
|----------|--------|-------------|
| `JWT_SECRET` | backend env | Signing key (min 32 chars in production) |
| `APP_BASE_URL` | backend env | Public URL for uploaded banner links (default `http://localhost:8080`) |
| `VITE_API_URL` | frontend `.env.local` | API base URL; leave empty to use proxy |

## Data & uploads

- **Database files**: `backend/data/` (gitignored)
- **Uploaded banners**: `backend/uploads/banners/` (gitignored)

To reset the database, stop the backend and delete `backend/data/`.

## API overview

Base path: `/api/v1`

| Method | Path | Auth |
|--------|------|------|
| POST | `/auth/register`, `/auth/login` | Public |
| GET | `/dance-styles`, `/events`, `/events/{id}` | Public |
| GET | `/events/mine` | JWT |
| POST | `/uploads/banner`, `/events` | JWT |
| PUT/DELETE | `/events/{id}` | JWT (owner) |

## Production build

```bash
cd frontend && npm run build
cd ../backend && ./mvnw -DskipTests package
java -jar target/social-dance-api-0.0.1-SNAPSHOT.jar
```

Serve `frontend/dist` via nginx or similar; point API calls to your backend URL (`VITE_API_URL` at build time).
