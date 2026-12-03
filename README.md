# Kashi Tourism Portal 2.0 - Frontend

React frontend for the Kashi Tourism Portal: a public tourism site about Varanasi, user accounts, and an admin dashboard. It talks to the separate Spring Boot backend (`kashi-tourism-backend`) over its REST API.

## Tech stack

React 19, Vite, React Router 7, Axios, Tailwind CSS 4, Lucide React. Fonts (Fraunces and Manrope) are bundled with `@fontsource`, so nothing is loaded from a CDN.

## Prerequisites

- Node.js 20.19+ or 22.12+ (check with `node -v`)
- The backend running on http://localhost:8080 (see the backend README)

## Install and run

PowerShell (Windows):

```powershell
cd kashi-tourism-frontend
npm install
Copy-Item .env.example .env   # optional: only needed to change the API URL
npm run dev
```

macOS / Linux:

```bash
cd kashi-tourism-frontend
npm install
cp .env.example .env   # optional
npm run dev
```

Open http://localhost:5173.

The dev server must use **port 5173**. The backend's CORS setting (`FRONTEND_URL`) only allows that origin, so `vite.config.js` uses `strictPort` and fails instead of silently picking another port. If you need a different port, change `FRONTEND_URL` in the backend `.env` to match and restart the backend.

Other commands:

```powershell
npm run build     # production build into dist/
npm run preview   # serve the production build on port 5173
```

## Configuration

| Variable | Default | Meaning |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8080/api` | Base URL of the backend API |

Vite exposes only variables that start with `VITE_`, and everything in a frontend bundle is public. Never put secrets here. There are no credentials anywhere in this project.

## Pages

| Path | Access | What it is |
|---|---|---|
| `/` | Public | Hero, featured destinations, cultural highlights, a day in Kashi, gallery preview |
| `/destinations` | Public | Search by name, filter by type, sort, pagination (state kept in the URL) |
| `/destinations/:id` | Public | Place details, location, source link, visitor tips, related places |
| `/gallery` | Public | Image grid with a lightbox |
| `/about`, `/contact` | Public | About Kashi; feedback form (sent to the backend) |
| `/login`, `/register` | Public | Authentication |
| `/dashboard`, `/dashboard/profile` | Signed in | Account overview and profile |
| `/dashboard/bookings`, `/dashboard/bookings/:id` | Signed in | **Placeholder** (see below) |
| `/admin` | ADMIN | Overview with live totals |
| `/admin/places` | ADMIN | Create, edit and delete destinations |
| `/admin/gallery` | ADMIN | Add, edit and delete gallery image links |
| `/admin/users` | ADMIN | Read-only user list |
| `/admin/feedback` | ADMIN | Feedback messages |
| `/admin/bookings` | ADMIN | **Placeholder** (see below) |
| `/forbidden`, `*` | Public | 403 and 404 pages |

## Backend endpoints used

These match the backend as built; nothing else is called.

| Feature | Endpoint |
|---|---|
| Register / login | `POST /auth/register`, `POST /auth/login` |
| Current user | `GET /users/me` |
| Places | `GET /places` (type, name, page, size, sort), `GET /places/{id}`, `POST/PUT/DELETE /places` (admin) |
| Gallery | `GET /gallery`, `POST/PUT/DELETE /gallery` (admin) |
| Feedback | `POST /feedback` (public), `GET /feedback` (admin) |
| Users | `GET /admin/users` (admin) |

### Not connected: the backend does not provide these

- **Bookings** (user list, details, admin management): the pages exist as clearly labelled placeholders. They call no API and show no sample data.
- **Admin statistics**: there is no stats endpoint, so the overview reads `totalElements` from small paged requests.
- **Editing or deleting users, editing the profile, changing the password**: no endpoints, so those screens are read-only.
- **Image upload**: the backend stores image URLs only, so admins paste links.

## How authentication works

- Login and registration return a JWT in the response body. The frontend stores it (with its expiry time) in `localStorage` and sends it as `Authorization: Bearer <token>` on every request, through one Axios instance (`src/services/api.js`).
- Because the backend is stateless and sets no cookies, browser storage is the only place the token can live. The trade-off is that a cross-site scripting bug could read it, so the app never renders raw HTML, and the server keeps token lifetimes short (60 minutes by default).
- On startup, a stored token is checked with `GET /users/me`. The role always comes from the server, never from the token.
- Expired tokens are ignored, and the session ends automatically when the token expires.
- **401** on a request that carried a token: the session is cleared, a message is shown, and protected pages send the person to the login page (they return to where they were after signing in).
- **403**: a "no permission" message is shown and the session is kept.
- **Logout** clears the token and the in-memory user. There is no server-side logout: a token that was already issued stays valid on the server until it expires.
- `ProtectedRoute` and `AdminRoute` hide pages from people without access. They are a convenience, not security: the backend rejects admin API calls from non-admins with 403 regardless of what the UI shows.

## Images

The seeded places have no photo URLs. Wherever a place has no photo (or its photo fails to load) the site shows generated SVG artwork instead of a broken image. To use real photographs, an admin can paste an image URL in **Admin, Destinations, Edit**. Only use images you have the right to publish.

## Project structure

```
src/
  components/   Navbar, Footer, PlaceCard, filters, route guards, art/, home/, admin/, ui/ (Button, fields, Modal...)
  contexts/     AuthContext, ToastContext
  hooks/        useAuth, useToast, useApi, useForm, useDebounce, useSignOut, usePageTitle
  layouts/      PublicLayout, SidebarLayout (+ DashboardLayout, AdminLayout)
  pages/        public pages; dashboard/ and admin/ are loaded on demand
  services/     api.js (Axios instance) and one small file per backend area
  utils/        validators (mirror the backend rules), error helpers, formatting, token storage
```

## Adding future features

- **A new API area** (bookings, donations, an AI assistant): add a file in `src/services/` that uses the shared `api` instance, then a page under `src/pages/`, a route in `src/App.jsx`, and a link in `NavLink` lists (`Navbar`, `layouts/DashboardLayout.jsx` or `layouts/AdminLayout.jsx`). The "Soon" links for bookings are already in the sidebars: replace the placeholder page with the real one.
- **Chat assistant**: a floating button can be mounted once in `layouts/PublicLayout.jsx`; it should call its own `chatService`.
- Auth, error handling, toasts, forms, modals, tables and pagination are reusable, so new screens do not need new plumbing.

## Troubleshooting

| Problem | What to check |
|---|---|
| "Cannot reach the server" messages | The backend is not running, or `VITE_API_BASE_URL` is wrong. Restart `npm run dev` after editing `.env`. |
| Browser console shows a CORS error | The frontend must run on the origin set as `FRONTEND_URL` in the backend `.env` (default http://localhost:5173). |
| Port 5173 already in use | Stop the other process. See the port note above before changing it. |
| Signed out unexpectedly | The token lasts 60 minutes by default (`JWT_EXPIRATION_MS` on the backend). |
| Admin pages show "403" | Sign in with the account created from `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the backend `.env`. |
| `npm install` fails on an old Node | Upgrade Node to 20.19+ or 22.12+. |

## Verification notes

- `npm run build` succeeds.
- The behaviour of the app (routing, route guards, registration and login, token storage, search and filters, details pages, the admin create/edit/delete flows, 401 and 403 handling) was exercised with an automated test harness that replaces the network with an in-memory copy of the backend's API. That harness is not part of this project.
- It has **not** been run against the real Spring Boot backend (which was not runnable in the build environment), and it has **not** been checked visually in a real browser or on real devices. Please run it against your backend and report anything that looks or behaves wrongly.
