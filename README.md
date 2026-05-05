# 🎮 IndiePoint - Games Platform

A modern, professional indie game discovery platform built with Vue 3, Vite, Express.js, and Tailwind CSS.

## 📋 Table of Contents

- [Project Structure](#project-structure)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Routes](#routes)
- [Project Architecture](#project-architecture)

## 🏗️ Project Structure

```
IndiePoint/
├── src/
│   ├── components/
│   │   ├── navbar.vue
│   │   ├── card.vue
│   │   ├── banner.vue
│   │   └── HelloWorld.vue
│   ├── page/
│   │   ├── gallery.vue          # Main game gallery page
│   │   ├── description.vue      # Individual game description page
│   │   └── login.vue            # User authentication page
│   ├── router/
│   │   └── index.js             # Vue Router configuration
│   ├── assets/
│   │   ├── game1.png
│   │   ├── game2.png
│   │   └── game3.png
│   ├── App.vue                  # Root component
│   ├── main.js                  # Application entry point
│   └── style.css                # Global styles
├── server/
│   ├── data/
│   │   └── games.json           # Game data database
│   └── (server.js in root)
├── server.js                    # Express backend server
├── vite.config.js               # Vite configuration
├── package.json                 # Project dependencies
├── .env                         # Environment variables
└── .env.example                 # Example environment file
```

## ✨ Features

- **Game Gallery**: Browse indie games with beautiful card designs
- **Game Details**: View detailed information about each game
- **Dynamic Routing**: Professional URL structure (/description/:id, /login)
- **User Authentication**: Login page with mock authentication
- **Responsive Design**: Fully responsive layout using Tailwind CSS
- **RESTful API**: Backend API for serving game data
- **Real-time Data**: Games fetched from JSON database via API

## 📦 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git (optional)

## 🚀 Installation

1. **Navigate to project directory**
   ```bash
   cd IndiePoint
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

## 🎯 Running the Application

### Development Mode (Both Frontend + Backend)

```bash
npm run dev
```

This will start:
- **Frontend**: http://localhost:5173 (Vite dev server)
- **Backend**: http://localhost:5000 (Express server)

### Run Backend Only

```bash
npm run server
```

### Run Frontend Only

```bash
npm run client
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🔌 API Endpoints

### Games API

#### Get all games
```http
GET /api/games
```
Returns all games from the database

#### Get single game by ID
```http
GET /api/games/:id
```
Returns detailed information for a specific game

**Example Response:**
```json
{
  "id": 1,
  "title": "Spiritwell",
  "price": "$199.00",
  "rating": "8.9",
  "description": "...",
  "features": [...],
  "platforms": ["android", "windows", "playstation"],
  "developer": "Spiritwell"
}
```

### Authentication API

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "username": "username"
}
```

#### Logout
```http
POST /api/auth/logout
```

### Health Check

```http
GET /api/health
```
Returns server status

## 🗺️ Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `gallery.vue` | Main game gallery page |
| `/description/:id` | `description.vue` | Individual game description page |
| `/login` | `login.vue` | User authentication page |

### Route Examples

- **Gallery**: `http://localhost:5173/`
- **Game Description**: `http://localhost:5173/description/1`
- **Login**: `http://localhost:5173/login`

## 🏛️ Project Architecture

### Frontend (Vue 3 + Vite)

- **Vue Router**: Client-side routing for single-page application
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Composition API**: Modern Vue 3 setup syntax for components
- **Component-based**: Modular and reusable component structure

### Backend (Express.js)

- **RESTful API**: Standard HTTP methods for data operations
- **CORS**: Cross-Origin Resource Sharing enabled for frontend communication
- **JSON Database**: `games.json` file for data persistence
- **Mock Authentication**: Basic auth endpoints for demonstration

### Data Flow

```
Frontend (Vue) 
    ↓ (HTTP Request)
Backend (Express)
    ↓ (File Read)
games.json (Database)
    ↓ (JSON Response)
Frontend (Vue Components)
```

## 🛠️ Technologies Used

- **Frontend**:
  - Vue 3
  - Vite
  - Vue Router 4
  - Tailwind CSS 4
  
- **Backend**:
  - Node.js
  - Express.js
  - CORS
  
- **Development**:
  - Concurrently (run multiple processes)

## 📝 Game Data Structure

Each game object in `games.json` contains:

```json
{
  "id": 1,
  "title": "Game Title",
  "price": "$99.00",
  "image": "/assets/game1.png",
  "bgColor": "bg-teal-900",
  "cardType": "default",
  "animationType": "rotate-flip",
  "platforms": ["android", "windows", "playstation"],
  "rating": "8.9",
  "esrb": "E",
  "description": "Game description...",
  "features": ["feature1", "feature2"],
  "twitter": "@gamename",
  "developer": "Developer Name"
}
```

## 🔐 Authentication

The application includes a mock authentication system. Currently:

- Login with any email and password (6+ characters)
- Tokens are stored in localStorage when "Remember me" is checked
- User data persists across sessions

**Future Enhancement**: Replace mock auth with real database integration

## 📚 Next Steps

1. **Database Integration**: Replace JSON file with MongoDB/PostgreSQL
2. **User Management**: Implement real user accounts and authentication
3. **Admin Dashboard**: Add game management interface
4. **Payment Integration**: Add purchase/checkout functionality
5. **Comments System**: Allow users to review games
6. **Search & Filtering**: Advanced game discovery features

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 👨‍💻 Author

IndiePoint Development Team

---

**Happy Gaming! 🎮**

