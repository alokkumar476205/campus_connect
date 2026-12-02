# CampusConnect frontend

React + Vite frontend for the CampusConnect FastAPI backend.

## Run locally

1. From the workspace root, start the backend:

   ```powershell
   cd backend--\backend
   python -m uvicorn app.main:app --reload
   ```

2. In a second terminal, from the workspace root, start the frontend:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

The frontend uses `http://127.0.0.1:8000` by default. To point it elsewhere, copy `.env.example` to `.env` and set `VITE_API_URL` before starting Vite.

The demo user ID and email match the seeded student in `database/schema.sql`. Event dates, times, and venue names are display metadata because the current database schema stores only each event's title, capacity, and status.
