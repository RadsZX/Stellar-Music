# Stellar frontend

The frontend is a React 19 application built with Vite. Its initial screen provides a responsive app shell and a live connection check for the existing FastAPI health endpoint.

## Run locally

1. Start the existing FastAPI backend from `backend` with its `DATABASE_URL` configured:

   ```powershell
   .\.venv\Scripts\Activate.ps1
   uvicorn app.main:app --reload
   ```

2. In another terminal, start the frontend:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

The Vite development server proxies `/api` requests to `http://127.0.0.1:8000` by default. To use a different backend address, set `API_PROXY_TARGET` in `frontend/.env.local`. For a deployed frontend, `VITE_API_BASE_URL` can provide the public API origin; this value is exposed to the browser and must never contain secrets.

## Checks

```powershell
npm run lint
npm run build
```
