### Online Antique Bidding System

A full-stack web application for listing antiques, running timed auctions, and placing real-time bids with role-based access (User / Admin). The repository is organized as a monorepo with separate Frontend and Backend folders. 
GitHub

##Features

- User authentication (register, login, protected routes)
- Role-based access control (Admin dashboard for categories, listings, users, reports)
- Auction lifecycle: draft → scheduled → live → ended (winner & payment flow)
- Watchlist, bidding history, notifications
- Robust search & filtering (category, city, price, end time)
- Image uploads for listings (pluggable provider)
- Real-time updates for live auctions (WebSocket-ready)
- Secure API (JWT, CORS, validation)
- Modern, scalable frontend architecture (React, Router, Redux Toolkit)
Note: Repo layout contains top-level Backend/ and Frontend/ directories.

## Tech Stack

- Frontend: React, React Router, Redux Toolkit, Vite, Tailwind CSS
- Backend: Node.js, Express.js, MongoDB (Mongoose), JWT, Zod/Validator (suggested)
- Real-time: Socket.IO (or compatible WS)
- Tooling: ESLint, Prettier, Nodemon, Concurrently

## Monorepo Structure

Online-Antique-Bidding-System/
├─ Backend/           # Node/Express API (auth, auctions, bids, users)
│  ├─ src/
│  │  ├─ config/      # db, env, logger
│  │  ├─ models/      # User, Auction, Bid, Category, City, Notification
│  │  ├─ controllers/ # auth, auctions, bids, admin
│  │  ├─ routes/      # /api/v1/*
│  │  ├─ middlewares/ # auth, error, rate-limit, validate
│  │  └─ utils/       # helpers (tokens, email, uploads)
│  ├─ package.json
│  └─ .env.example
└─ Frontend/          # React app (Vite + RTK + Router)
   ├─ src/
   │  ├─ app/         # App.tsx/js, main.tsx/js
   │  ├─ features/    # auth, auction, category, city, user, payment
   │  ├─ components/  # shared UI: Button, Modal, Table, Form controls
   │  ├─ pages/       # Home, Listings, Detail, Bids, Profile, Admin/*
   │  ├─ services/    # API client (axios), endpoints
   │  ├─ store/       # root store, slices, persisted config
   │  └─ styles/      # tailwind.css, globals.css
   ├─ package.json
   └─ .env.example

## Common Scripts

# Backend
- npm run dev – start in watch mode
- npm run lint – lint sources
- npm test – run tests (if configured)

# Frontend
- npm run dev – start Vite dev server
- npm run build – production build
- npm run preview – preview production build
- npm run lint – lint sources
