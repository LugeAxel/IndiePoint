# IndiePoint

IndiePoint is a web platform for discovering and publishing indie games. It provides a structured environment where developers can publish their games and users can explore, access, and interact with them through a unified interface.

The project is built as a full-stack application using Vue 3 (frontend) and Express.js (backend), with a focus on scalability toward features such as analytics, reviews, and monetization.

---

## Overview

IndiePoint is designed around two primary roles:

* **Developers**: publish and manage games
* **Users**: browse, access, and interact with games

The current implementation focuses on the core platform loop:

* Game publishing
* Game listing
* Game retrieval via API

---

## Tech Stack

**Frontend**

* Vue 3
* Vite
* Vue Router
* Tailwind CSS

**Backend**

* Node.js
* Express.js

**Other**

* REST API architecture
* Environment-based configuration

---

## Project Structure

```
IndiePoint/
├── src/
│   ├── components/
│   ├── page/
│   ├── router/
│   ├── assets/
│   ├── App.vue
│   └── main.js
│
├── server/
│   └── (data / logic)
│
├── server.js
├── vite.config.js
├── package.json
├── .env.example
└── README.md
```

---

## Features

* Game publishing system (developer-side)
* Dynamic game listing (API-driven)
* Individual game detail pages
* Client-side routing (SPA)
* RESTful backend API
* Environment-based configuration for deployment

---

## Installation

Clone the repository and install dependencies:

```bash
pnpm install
```

Create an environment file:

```bash
cp .env.example .env
```

---

## Development

Run both frontend and backend:

```bash
pnpm dev
```

Default local setup:

* Frontend: http://localhost:5173
* Backend: http://localhost:5000

---

## Production Build

Build the frontend:

```bash
pnpm build
```

The output will be generated in:

```
dist/
```

This directory is intended to be served by a web server such as Nginx.

---

## API

### Get all games

```
GET /api/games
```

### Get game by ID

```
GET /api/games/:id
```

### Authentication (current state)

```
POST /api/auth/login
POST /api/auth/register
POST /api/auth/logout
```

Note: Authentication is currently not fully secured and should be treated as a placeholder.

---

## Deployment Architecture

In production, the system is structured as:

```
Client → Nginx → Express API → Database
```

* Nginx serves the frontend (static files)
* API requests are proxied to the backend
* The backend handles application logic and data access

---

## Environment Variables

Example configuration:

```
PORT=5000
MONGODB_URI=<your_database_uri>
JWT_SECRET=<your_secret>

VITE_API_URL=https://yourdomain.com
```

Important:

* Backend secrets must never be exposed to the frontend
* Only variables prefixed with `VITE_` are accessible in the client

---

## Current Limitations

* Authentication is not fully implemented (no JWT/session security)
* No persistent database integration (if still using JSON)
* No authorization enforcement on backend routes
* No file upload or asset management system
* No payment integration

---

## Roadmap

* Database integration (MongoDB or PostgreSQL)
* Secure authentication (JWT or session-based)
* Role-based access control
* Game upload system (file storage)
* Review and rating system
* Developer analytics dashboard
* Payment integration

---

## License

MIT License

---

## Notes

This project is under active development. The current version represents a functional foundation, not a production-ready system.
