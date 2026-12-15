# SkillSwap - Frontend (React + Vite + TypeScript)

Works with the Spring Boot backend in `skill-exchange-platform`.

## Run both together
Terminal 1 - backend:
```bash
cd skill-exchange-platform
mvn clean spring-boot:run          # http://localhost:8080
```
Terminal 2 - frontend:
```bash
cd skill-exchange-frontend
npm install
npm run dev                        # http://localhost:5173
```
Open **http://localhost:5173** and log in with `alice@demo.com` / `Demo@123`
(also `bob@demo.com`, `carol@demo.com`).

## How the two are connected
- `vite.config.ts` proxies every request that starts with `/api` to `http://localhost:8080`.
  The browser only talks to port 5173, so there are no CORS problems in development.
- `src/api/client.ts` is the one axios instance: base URL `/api`, adds the JWT
  (`Authorization: Bearer ...`) to every request, and sends you to /login on a 401.
- `src/api/types.ts` mirrors the backend DTOs; `src/api/index.ts` has one function per endpoint.
- Backend CORS already allows `http://localhost:5173`, so you can also point the frontend directly
  at the backend by creating `.env` with `VITE_API_URL=http://localhost:8080/api`.

## Pages
| Route | What it does |
|---|---|
| /login, /register | auth (demo account buttons on login) |
| /dashboard | counts, recent exchanges |
| /my-skills | add/remove skills you teach or want to learn, add new skills to the catalogue |
| /browse | search teachers by skill |
| /matches | suggested swap partners (mutual first) |
| /users/:id | public profile, reviews, request an exchange |
| /exchanges, /exchanges/:id | list, accept/reject/cancel/complete, chat, review |
| /profile | edit my profile, reviews about me |

## Project layout
```
src/
  api/         client.ts (axios), types.ts, index.ts (endpoint functions)
  context/     AuthContext.tsx (login state + token)
  hooks/       useFetch.ts
  components/  Layout, ProtectedRoute, StatusBadge, Stars, Feedback
  pages/       one file per screen
  utils/       error.ts (error messages, date helpers)
```

## Troubleshooting
- **"Cannot reach the server"** - the backend is not running on port 8080.
- **Login works but pages show 401** - clear site data (or run `localStorage.clear()` in the browser console) and log in again.
- **Port 5173 busy** - Vite picks the next port (5174). Add that origin to `app.cors.allowed-origins` in the backend only if you use `VITE_API_URL`.
