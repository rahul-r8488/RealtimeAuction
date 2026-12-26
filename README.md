# 🔨 Realtime Auction Platform

A full-stack, real-time auction web application enabling users to list items for auction, place bids live with instant WebSocket updates, track active and completed auctions, and monitor live status dashboards.

---

## ✨ Features

- **⚡ Real-Time Live Bidding**: Bid updates are broadcast instantly via WebSockets (`Socket.IO`). All connected users see live price updates and top bidder changes in real time.
- **🔐 Secure Authentication**: User signup, login, and session verification powered by `JWT` and `bcryptjs`.
- **📊 Real-Time Dashboard**: Interactive homepage displaying real-time auction statistics (Live Auctions, Participated, Winning) and live filter tabs.
- **🏷️ Auction Management**: List new items for bidding with customizable starting prices, detailed descriptions, image previews, and end time limits.
- **🏁 Automatic Auction Expiration**: Server background process automatically concludes expired auctions and declares the winning bidder.
- **📱 Responsive Slate Design**: Clean, modern dark-themed user interface optimized for mobile and desktop screens.

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: React 19 (`react`, `react-dom`)
- **Routing**: React Router DOM 7 (`react-router-dom`)
- **Real-Time Communication**: Socket.IO Client 4 (`socket.io-client`)
- **HTTP Client**: Axios 1 (`axios`)
- **Icons**: React Icons 5 (`react-icons`)
- **JWT Helper**: `jwt-decode` 4

### **Backend**
- **Runtime**: Node.js & Express 5 (`express`)
- **Database**: MongoDB Atlas / MongoDB Local via Mongoose 8 (`mongoose`)
- **Real-Time Engine**: Socket.IO Server 4 (`socket.io`)
- **Authentication & Security**: JSON Web Tokens (`jsonwebtoken`), Password Hashing (`bcryptjs`), CORS (`cors`)
- **Serverless / Vercel Integration**: `@vercel/node`

---

## 📁 Project Structure

```text
RealtimeAuction/
├── api/
│   └── index.js              # Vercel Serverless Function entry point
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB database connection configuration
│   ├── controllers/
│   │   ├── auctionController.js  # Auction creation, retrieval & HTTP bid logic
│   │   └── authController.js     # User registration & login logic
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT authentication middleware
│   ├── models/
│   │   ├── Auction.js            # Mongoose Auction schema
│   │   └── User.js               # Mongoose User schema
│   ├── routes/
│   │   ├── auctions.js           # Auction REST API endpoints
│   │   └── auth.js               # Authentication REST API endpoints
│   ├── package.json
│   ├── seedData.js           # Database seeder script
│   └── server.js              # Express app & Socket.IO server entry point
├── frontend/
│   ├── public/
│   │   └── index.html            # React HTML entry point
│   ├── src/
│   │   ├── components/       # UI components (Header, Footer, AuctionCard, etc.)
│   │   ├── context/          # Auth Context provider
│   │   ├── hooks/            # Custom hooks
│   │   ├── pages/            # Page components (HeroPage, HomePage, AuctionPage, etc.)
│   │   ├── services/         # Axios API client
│   │   └── App.js
│   ├── vercel.json           # Frontend SPA rewrite rules
│   └── package.json
├── package.json              # Monorepo root package configuration
├── vercel.json               # Vercel single-project routing & build config
└── README.md
```

---

## 🚀 Quick Start (Local Setup)

When the auction database is empty, the first request to the auctions API automatically adds eight sample listings. Existing listings are never cleared or replaced.

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **MongoDB**: Local MongoDB instance or MongoDB Atlas Connection URI

---

### 1. Backend Setup

Open a terminal window:

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/auction_db
JWT_SECRET=your_jwt_secret_key_here
CLIENT_ORIGIN=http://localhost:3000
```

Start the backend server:

```bash
npm run dev
```
> Server runs at `http://localhost:4000`

To add the sample auctions, first register a user (the sample listings use that account as their seller), then run:

```bash
npm run seed
```

The seeder requires `MONGO_URI` in `backend/.env`, preserves existing listings, and skips sample listings that are already present.

---

### 2. Frontend Setup

Open a second terminal window:

```bash
cd frontend
npm install
```

Start the React development server:

```bash
npm start
```
> Frontend application opens at `http://localhost:3000`

---

## 🌐 Deploying to Vercel (Single Project Setup)

This repository is pre-configured with a root `vercel.json` and a serverless handler (`api/index.js`) to deploy **both Frontend and Backend as a single Vercel project** under one domain!

### Step-by-Step Vercel Deployment:

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Configure Vercel deployment"
   git push origin main
   ```

2. **Import into Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
   - Leave **Framework Preset** as **Other** (Vercel automatically detects `vercel.json`).

3. **Add Environment Variables**:
   - `MONGO_URI`: `your_mongodb_atlas_connection_string`
   - `JWT_SECRET`: `your_jwt_secret_key`

4. **Click Deploy**:
   Vercel will build both the React frontend and Express serverless backend into a single deployment URL (e.g. `https://your-project.vercel.app`).

---

## 📚 API Reference

### Authentication Endpoints (`/api/auth`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register a new user account |
| `POST` | `/api/auth/login` | Public | Authenticate user & receive JWT token |
| `GET` | `/api/auth/me` | Private | Fetch logged-in user profile |

### Auction Endpoints (`/api/auctions`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/auctions` | Public | Fetch all auctions (supports optional `?status=live` filter) |
| `GET` | `/api/auctions/:id` | Public | Fetch details for a specific auction by ID |
| `POST` | `/api/auctions` | Private | Create a new auction item |
| `POST` | `/api/auctions/:id/bid` | Private | Place a bid on an auction via HTTP REST API |

---

## 🔌 WebSockets Reference

| Socket Event | Direction | Description |
|---|---|---|
| `joinAuction` | Client ➔ Server | Join socket room for a specific auction ID |
| `leaveAuction` | Client ➔ Server | Leave socket room for a specific auction ID |
| `placeBid` | Client ➔ Server | Submit a new bid `{ auctionId, bidAmount, userId }` |
| `bidUpdate` | Server ➔ Room Client | Broadcast updated auction details to room listeners |
| `auctionUpdated` | Server ➔ All Clients | Global broadcast to update home page cards in real time |
| `auctionEnded` | Server ➔ All Clients | Broadcast when an auction timer expires |
