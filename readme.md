# DSA Tracker

> A comprehensive backend application for tracking Data Structure and Algorithms practice progress with integration to Codeforces, analytics, and streak management.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Architecture](#architecture)
- [Database Models](#database-models)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

DSA Tracker is a Node.js backend application designed to help developers track their Data Structures and Algorithms practice. It provides features for problem management, progress analytics, user authentication, and integration with Codeforces for automatic problem syncing.

Key capabilities include:
- User authentication with JWT tokens
- Problem tracking and management
- Real-time analytics and progress visualization
- Codeforces API integration for automatic data syncing
- Streak tracking with automated cron jobs
- Rate limiting and security hardening
- Redis caching and job queuing

## ✨ Features

### Authentication & Authorization
- JWT-based authentication system
- Secure password encryption with bcrypt
- Token refresh mechanism for extended sessions
- Protected routes with middleware validation

### Problem Management
- Create, read, and manage coding problems
- Track problem solving status
- Organize problems by difficulty and topic
- Delete and update problem records

### Analytics & Insights
- Track solving statistics by difficulty level
- Monitor practice frequency
- View problem distribution analytics
- Performance metrics and progress visualization

### Codeforces Integration
- Automatic synchronization with Codeforces API
- Problem normalization from Codeforces format
- Periodic data refresh via job queues
- Real-time data syncing with background workers

### Streak Tracking
- Automated daily streak calculations
- Cron-based streak updates
- Streak status monitoring
- Motivation tracking through consistent practice

### Performance & Security
- Rate limiting to prevent abuse
- Helmet.js security headers
- Redis caching layer
- Efficient job queue management with BullMQ

## 🛠 Tech Stack

### Core
- **Runtime:** Node.js
- **Framework:** Express.js 5.2.1
- **Language:** JavaScript (ES Modules)

### Database & Caching
- **Database:** MongoDB with Mongoose ODM
- **Cache:** Redis (ioredis)
- **Job Queue:** BullMQ

### Authentication & Security
- **JWT:** jsonwebtoken 9.0.3
- **Password Hashing:** bcrypt 6.0.0
- **Security Headers:** Helmet.js 8.1.0
- **Rate Limiting:** express-rate-limit 8.5.2

### Utilities
- **Scheduling:** node-cron 4.2.1
- **Cookie Parsing:** cookie-parser 1.4.7
- **Environment Variables:** dotenv 17.4.2
- **Development:** nodemon 3.1.14

## 📁 Project Structure

```
dsa-tracker/
├── backend/
│   └── src/
│       ├── analytics/          # Analytics service logic
│       ├── config/             # Database, Redis, BullMQ configurations
│       ├── controllers/        # Request handlers for routes
│       ├── cronjob/            # Scheduled tasks (streak updates)
│       ├── middlewares/        # Custom middleware (auth, rate limiting, security)
│       ├── models/             # Mongoose schemas (Problem, Profile)
│       ├── normalizers/        # Data normalization (Codeforces)
│       ├── queues/             # BullMQ queue definitions
│       ├── routes/             # API route definitions
│       ├── services/           # Business logic (Codeforces, Streak)
│       ├── utils/              # Helper utilities and functions
│       ├── workers/            # Background job workers
│       ├── app.js              # Express app configuration
│       └── index.js            # Server entry point
├── architecture/               # Architecture documentation
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## 🚀 Installation

### Prerequisites
- Node.js v16 or higher
- npm or yarn package manager
- MongoDB instance (local or cloud)
- Redis server (local or cloud)

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dsa-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Verify installation**
   ```bash
   npm list
   ```

## ⚙️ Environment Setup

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=8000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dsa-tracker
DB_NAME=dsa-tracker

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=your_redis_password

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key
JWT_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# Codeforces API
CODEFORCES_API_BASE_URL=https://codeforces.com/api

# Rate Limiting
RATE_LIMIT_WINDOW_MS=15
RATE_LIMIT_MAX_REQUESTS=100
```

## 🏃 Running the Application

### Development Mode (with hot reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:8000` (or your configured PORT).

**Expected Output:**
```
server running
REDIS SERVER IS RUNNING
```

## 📡 API Endpoints

### Authentication
- `POST /api/v1/users/register` - Register new user
- `POST /api/v1/users/login` - User login
- `POST /api/verify/refresh` - Refresh access token

### Problems
- `GET /api/v1/problems/read` - Get all problems (Protected)
- `POST /api/v1/problems/createproblem` - Create new problem (Protected)
- `DELETE /api/v1/problems/delete` - Delete problem (Protected)

### Analytics
- `GET /api/analytics/stats` - Get solving statistics
- `GET /api/analytics/difficulty` - Get difficulty distribution
- `GET /api/analytics/progress` - Get progress metrics
- `GET /api/analytics/performance` - Get performance data

### Sync & Refresh
- `POST /api/verify/refresh` - Sync with Codeforces and refresh data (Protected)

### Testing
- `GET /api/redistest` - Redis connection test

## 🏗 Architecture

### Authentication Flow
1. User logs in with credentials
2. Server validates and generates JWT token
3. Token stored on client side (cookie/localStorage)
4. Protected routes validate token via JWT middleware
5. Refresh token mechanism extends session

### Data Sync Flow
1. User triggers sync endpoint
2. Background worker fetches Codeforces data
3. Data normalized to application format
4. Problems stored in MongoDB
5. Analytics calculated and cached in Redis
6. Response sent to client

### Streak Calculation
1. Cron job runs daily (configurable)
2. Calculates problems solved in last 24 hours
3. Updates user streak counter
4. Resets streak on no activity
5. Stores streak data in Profile model

### Job Queue Processing
- BullMQ manages background jobs
- Codeforces sync runs in worker threads
- Failed jobs are retried automatically
- Job status tracked and logged

## 📊 Database Models

### User/Profile Model
- User ID, Email, Password (hashed)
- Streak count and last active date
- Total problems solved
- Statistics aggregates

### Problem Model
- Problem ID and title
- Difficulty level
- Topic/Category
- Source (Codeforces, LeetCode, etc.)
- Solved status and timestamps

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit changes (`git commit -m 'Add AmazingFeature'`)
3. Push to branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the `package.json` file for details.

---

**Built with ❤️ for the coding community**
