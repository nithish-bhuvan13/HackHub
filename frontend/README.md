# HackHub frontend

```
npm install
npm run dev
```

- Hero video: drop `hero.mp4` into `public/videos/`. The still image shows until it plays.
- Events live in `src/data/events.js` (mock data, same shape the View Event page will use).
- Fonts: Manrope (all weights used) and Caveat (Ship It poster only), bundled locally via @fontsource.
- Auth and event registrations are mocked with localStorage in `src/context/AuthContext.jsx`. Swap for API calls later.
- Login/signup font is the `--auth-font` variable in `src/pages/Auth.module.css` (Manrope now; your login screenshot looks like Inter).
- `/events/codegeist-2026` is the hidden sample from your View Event design.
- API: set `VITE_API_URL` in `.env` (default http://localhost:8080). Events come from `/api/home/events` and `/api/home/event/{id}` via `src/api/`. Mock data is only an offline fallback.
