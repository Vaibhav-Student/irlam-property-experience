# Irlam Local Property Experience

Clean MERN stack project scaffold for **Irlam Local Property Experience**.

## Project Structure

- `server/` — Express + Mongoose backend API
- `client/` — React + Vite frontend application

## Getting Started

### Backend (`server/`)

```bash
cd server
npm install
# Configure MONGO_URI in .env if connecting to MongoDB
npm run dev
```

### Frontend (`client/`)

```bash
cd client
npm install
npm run dev
```

Set MONGO_URI and JWT_SECRET in server/.env. For optional demo seeding, set DEMO_PASSWORD (12+ characters) and use a disposable development database only.
