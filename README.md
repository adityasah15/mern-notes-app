<h1 align="center">NoteHub</h1>

<p align="center">
  <strong>A focused notes workspace that stays out of your way.</strong><br>
  Capture what matters, find it in seconds, and keep every note private behind your own account.
</p>

<p align="center">
  <a href="https://notehub-32bz.onrender.com"><img src="https://img.shields.io/badge/Live%20demo-notehub--32bz.onrender.com-16a34a?style=flat-square&logo=render&logoColor=white" alt="Live demo"></a>
  &nbsp;
  <img src="https://img.shields.io/badge/status-live-10b981?style=flat-square" alt="Status: live">
  &nbsp;
  <img src="https://img.shields.io/badge/license-MIT-38bdf8?style=flat-square" alt="MIT license">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React%2019-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19">
  &nbsp;
  <img src="https://img.shields.io/badge/Vite%208-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8">
  &nbsp;
  <img src="https://img.shields.io/badge/Tailwind%20CSS%204-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  &nbsp;
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js">
  &nbsp;
  <img src="https://img.shields.io/badge/Express%205-000000?style=flat-square&logo=express&logoColor=white" alt="Express 5">
  &nbsp;
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB">
</p>

<p align="center">
  <a href="https://notehub-32bz.onrender.com">Live demo</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#what-is-notehub">What is NoteHub?</a> ·
  <a href="#features">Features</a> ·
  <a href="#engineering-highlights">Engineering</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#api-overview">API</a>
</p>

---

## What is NoteHub?

NoteHub is a personal notes workspace built around one loop: write something down, find it when you need it, and move on. Sign in, capture a note, edit it in place, and search across every title and body from the same screen.

The whole product lives in this repo and runs live on the internet: a React 19 single-page app, an Express 5 API, MongoDB for storage, and JWT-based accounts in between. In production, the API serves the built frontend too, so NoteHub ships as one deployable service.

**How a note moves through NoteHub**

1. **Sign in or create an account** — register with a username, email, and password. A JWT keeps you signed in across visits.
2. **Write it down** — open the composer, add a title and body, and save without leaving the page.
3. **Find it fast** — type in the search bar; notes filter by title and content as you type.
4. **Edit or clear it out** — update a note in place or delete it after a quick confirmation. Every change is scoped to your own account.

## Screenshots

<p align="center">
  <img src="docs/screenshots/notes.png" alt="NoteHub note grid">
</p>

|  |  |
| :---: | :---: |
| ![Composer for creating and editing notes](docs/screenshots/composer.png) | ![Search filtering notes by title and body](docs/screenshots/search.png) |

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="NoteHub on a phone" width="320">
</p>

## Features

**Writing**

- **Two fields, zero friction** — a title and a body are all a note needs; the composer opens over the page you're already on.
- **Edit in place** — open any note, change it, and the grid updates without a refresh.
- **Delete with a guardrail** — a confirmation dialog catches accidental deletes before they happen.
- **Timestamps that tell the story** — every card shows when the note was last updated.
- **Keyboard-friendly** — `⌘ K` jumps to search and `⌘ Enter` saves the note you're writing.

**Finding**

- **Search as you type** — a live filter across note titles and bodies, with results updating on every keystroke.
- **Search from anywhere** — `⌘ K` (or `Ctrl K`) focuses the search field without reaching for the mouse.

**Staying private**

- **Your notes are yours** — every note belongs to one account, and note lists are scoped to the authenticated user.
- **Protected on both ends** — signed-out visitors are redirected in the app, and the API rejects requests without a valid token.
- **Ownership checks on writes** — updating or deleting a note verifies that the note belongs to the requesting user, server-side.
- **Passwords never stored in plain text** — bcrypt salts and hashes every password before it reaches MongoDB.
- **Sessions that last** — a 30-day JWT keeps you signed in, and `/api/users/me` rehydrates the session on every page load.

**Everywhere**

- **A responsive shell** — a fixed sidebar on desktop becomes a slide-in drawer on phones, and the note grid drops from three columns to one.
- **Touch-friendly actions** — edit and delete controls stay visible on small screens instead of relying on hover.
- **Session restore on load** — NoteHub validates the stored token before rendering, so you land signed in or not at all.
- **Zero configuration** — create an account and start writing; there are no boards, templates, or preferences to set up first.

## Engineering highlights

- **The API is the security boundary** — note queries filter by `createdBy`, and updates and deletes compare the note owner with `req.user._id` before writing. Hiding buttons in the UI isn't the protection.
- **Stateless JWT auth** — tokens are signed with `JWT_SECRET` for 30 days. The `protect` middleware verifies the Bearer token and loads the current user without the password hash.
- **Password hashing at the model layer** — a Mongoose `pre("save")` hook bcrypts only when the password changes; login goes through a `matchPassword` method rather than comparing strings.
- **One service in production** — Express serves `frontend/dist` with an SPA catch-all, so React Router routes resolve on refresh and the app and API share an origin.
- **Dev and production use the same API paths** — Vite proxies `/api` to the backend in development; Express serves those same paths in production.
- **Search without a round trip** — the app loads the authenticated user's notes once and filters them in the browser by title and body. Keystrokes are instant, and there is no request per character.
- **Configuration from the environment** — `MONGO_URI`, `JWT_SECRET`, `PORT`, and `NODE_ENV` drive the deployment, and the server exits if the database connection fails.

## Architecture

A single Express application with a React SPA in front of it. MongoDB is the source of truth; in production the API also serves the compiled frontend.

```text
┌──────────────────────────────────────────────┐
│               React 19 · Vite 8              │
│      Tailwind CSS 4 · React Router 7         │
└──────────────────────┬───────────────────────┘
                       │ HTTP · Axios · JWT
┌──────────────────────▼───────────────────────┐
│                Express 5 API                 │
│                                              │
│   /api/users · /api/notes · auth middleware  │
│        Mongoose models · ownership checks    │
└──────────────────────┬───────────────────────┘
                       │
               ┌───────▼────────┐
               │    MongoDB     │
               │ users · notes  │
               └────────────────┘
```

**Key decisions**

- One repository, one production service — the backend and frontend stay separate in the codebase but ship together.
- JWT persisted client-side for session continuity, then attached as a Bearer token on every API call.
- Ownership modeled directly on notes with a `createdBy` reference, so authorization rules stay close to the data.
- Search filtering in the browser over the authenticated user's notes, keeping the query logic simple for personal collections.
- Mongoose schema timestamps on users and notes, with `updatedAt` surfaced in the UI.
- Tailwind utility classes throughout — no separate component library to keep in sync.

## Tech stack

| Layer           | Technology                              |
| --------------- | --------------------------------------- |
| Web app         | React 19 · Vite 8                       |
| Routing         | React Router 7                          |
| HTTP client     | Axios                                   |
| Styling         | Tailwind CSS 4                          |
| API             | Node.js · Express 5                     |
| Database & ODM  | MongoDB · Mongoose 9                    |
| Authentication  | JWT (30-day tokens) · bcryptjs          |
| Deployment      | Render — one web service for app + API  |

## Repository layout

The root package owns the API dependencies and scripts; the frontend is its own npm package.

```text
notehub/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── middleware/auth.js        # JWT verification and current user
│   ├── models/
│   │   ├── User.js               # account schema, bcrypt hooks
│   │   └── Note.js               # note schema, ownership reference
│   ├── routes/
│   │   ├── auth.js               # register, login, me
│   │   └── notes.js              # list, create, update, delete
│   └── server.js                 # Express entry point, static SPA serving
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Home.jsx          # note grid, search, delete flow
│   │   │   ├── NoteModal.jsx     # create and edit composer
│   │   │   ├── AuthShell.jsx     # shared sign-in/sign-up layout
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Navbar.jsx        # sidebar, mobile drawer, account
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── Icons.jsx
│   │   ├── App.jsx               # routes and session restore
│   │   └── main.jsx
│   ├── public/
│   └── vite.config.js            # dev proxy for /api
├── docs/
│   └── screenshots/              # README images
├── .env.example                  # environment template
├── package.json                  # API deps + dev, build, start
├── LICENSE
└── README.md
```

## Live demo

NoteHub is deployed and open to sign-ups:

- **App** → [notehub-32bz.onrender.com](https://notehub-32bz.onrender.com)

Create an account with any email and the workspace is yours — notes are scoped to the account that created them. There is no seeded demo user, and no personal data is required to try it.

## Getting started

**Prerequisites:** Node.js 20.19+ or 22.12+ and MongoDB (local or MongoDB Atlas).

```bash
git clone https://github.com/adityasah15/notehub.git
cd notehub
npm install
cd frontend && npm install && cd ..
```

**1. Configure the environment**

```bash
cp .env.example .env
```

Set `MONGO_URI` to your MongoDB instance and replace `JWT_SECRET` with a long random string. The template in [`.env.example`](.env.example) documents every variable.

**2. Run the API** — `http://localhost:5000`

```bash
npm run dev
```

**3. Run the web app** — `http://localhost:5173`

```bash
cd frontend
npm run dev
```

Vite proxies `/api` to `http://localhost:5000`, so no API URL needs to be configured in development.

**4. Build for production**

```bash
npm run build
NODE_ENV=production npm start
```

`npm run build` installs both packages and compiles the React app into `frontend/dist`. Express serves that build and falls back to `index.html` for client-side routes.

## API overview

All notes endpoints are protected and expect an `Authorization: Bearer <token>` header.

| Method | Endpoint              | Description                              | Auth required |
| ------ | --------------------- | ---------------------------------------- | ------------- |
| POST   | `/api/users/register` | Create an account and receive a JWT      | No            |
| POST   | `/api/users/login`    | Sign in and receive a JWT                | No            |
| GET    | `/api/users/me`       | Get the current user                     | Yes           |
| GET    | `/api/notes`          | List the current user's notes            | Yes           |
| POST   | `/api/notes`          | Create a note                            | Yes           |
| PUT    | `/api/notes/:id`      | Update a note (owner only)               | Yes           |
| DELETE | `/api/notes/:id`      | Delete a note (owner only)               | Yes           |

**Try it**

```bash
# Register and copy the token from the response
curl -s -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"username":"ada","email":"ada@example.com","password":"secret123"}'

# Create a note
curl -s -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"title":"First note","description":"Hello from the API"}'

# List your notes
curl -s http://localhost:5000/api/notes \
  -H "Authorization: Bearer <token>"
```

## Scope and limitations

NoteHub is deliberately small, and a few tradeoffs are intentional:

- **Personal, single-user notes** — there's no sharing, collaboration, or content beyond a title and body.
- **JWT in `localStorage`** — simple and persistent, but exposed to XSS; httpOnly cookies are the next step for a hardened deployment.
- **Client-side filtering** — search runs in the browser over the user's fetched notes; server-side search would be needed at a larger scale.
- **No account recovery** — email verification, password reset, and account deletion aren't implemented.
- **No rate limiting or automated tests** — the API and UI are verified manually; auth and ownership checks are the first things worth covering.

## Deployment

NoteHub deploys as a single Render web service:

- **Build command:** `npm run build`
- **Start command:** `npm start`
- **Environment:** `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`

Because Express serves the compiled SPA in production, there is no separate frontend service and no cross-origin configuration to maintain.

## Contributing

Contributions and suggestions are welcome. Open an issue to report a bug or propose a change, or send a pull request with a focused description of what it does and why.

## License

NoteHub is released under the [MIT License](LICENSE).

© 2026 Aditya Sah
