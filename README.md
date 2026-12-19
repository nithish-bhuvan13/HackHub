# HackHub

**The battle of innovation begins here.**

A platform for discovering and joining hackathons — built with a React frontend and a Spring Boot + PostgreSQL backend, secured with JWT.

> If you could make it better — go ahead.

📦 **Repo:** _add link_

> Not deployed yet — see screenshots below for a walkthrough of the app.

---

## Screenshots

| Home / Hero | Login |
|---|---|
| ![homepage hero](./screenshots/homepage-hero%20video.png) | ![login page](./screenshots/login%20page.png) |

| Explore Hackathons | View Hackathon |
|---|---|
| ![explore page](./screenshots/explore%20page.png) | ![view hackathon page](./screenshots/view-hackathon%20page.png) |

| View Hackathon (2) | Fallback Page |
|---|---|
| ![view hackathon page 2](./screenshots/view-hackathon%20page%202.png) | ![fallback page](./screenshots/Fallback%20page.png) |

**Backend internals**

| Spring Security Config | JWT Auth Filter |
|---|---|
| ![security config](./screenshots/SecurityConfig.png) | ![jwt auth filter](./screenshots/jwtAuthFilter.png) |

---

## Tech Stack

**Frontend**
| Package | Version |
|---|---|
| React / React DOM | 18.3.1 |
| Vite | 5.4.21 |
| @vitejs/plugin-react | 4.7.0 |
| React Router (react-router-dom) | 6.30.6 |
| @fontsource/manrope | 5.3.2 |

**Backend**
- Spring Boot 4.2.0
- Java 17.0.12
- Spring Security + JWT
- PostgreSQL

---

## How It Works

- JWT-based authentication: a custom `JwtAuthenticationFilter` checks each request for a `Bearer` token. No token → request passes through unauthenticated (for public routes). Valid token → user is authenticated for the request.
- `SecurityConfig` marks `/api/auth/**` and `GET /api/home/**` (explore + view hackathon) as public; everything else requires authentication.
- CORS is scoped to `http://localhost:5173` for local development.

---

## API Endpoints

### Auth — `/api/auth`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Create a new user account |
| POST | `/login` | Authenticate and receive a JWT |

### Events — `/api/home`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/events` | Explore/search events — filter by status, location, tag, keyword; sortable |
| GET | `/event/{id}` | Get a single event by ID |

---

## Project Structure

```
com.nithishbhuvan.HackHub
├── Config         → SecurityConfig, JwtAuthenticationFilter
├── Controller      → AuthController, EventController
├── dto             → AuthResponse, EventResponse, LoginRequest, RegisterRequest
├── entity          → User, Events, Role
├── Repository      → UserRepository, EventRepository
└── Service         → AuthService, EventService, JwtService, CustomUserDetailsService
```

---

## Running Locally

**Backend**
1. Create a PostgreSQL database.
2. Set the following in `application.properties` or as environment variables:
   - `spring.datasource.url`
   - `spring.datasource.username`
   - `spring.datasource.password`
   - a JWT secret key
3. Run the Spring Boot app (defaults to port `8080`).

**Frontend**
```bash
npm install
npm run dev
```
Runs on `http://localhost:5173` by default.

---

## Status

Early-stage project — currently 3 pages and 2 controllers (Auth, Events). Built to learn backend engineering (Spring Boot, Spring Security, JWT, PostgreSQL) alongside a hand-designed frontend.

## License

_Add a license if you want others to reuse this freely (MIT is a common choice for learning projects)._
