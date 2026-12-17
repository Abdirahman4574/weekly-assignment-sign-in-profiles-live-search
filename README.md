# Weekly Assignment: Sign-In, Profiles and Live Search

This project extends the previous **The App Shell and Communities Directory** assignment. It is a React 18 + TypeScript + Vite frontend designed to work with the NestJS API from the earlier **Sign-In and Permissions** assignment.

## Assignment checklist

- [x] Added the reusable `useDebounce` hook.
- [x] Made community search update as the user types, debounce requests, cancel stale requests with `AbortController`, and ignore late responses.
- [x] Added `AuthProvider` and `useAuth` with login, register, logout, startup session restoration and `refreshMe`.
- [x] Refresh token remains in the backend's `httpOnly` cookie; the short-lived access token is kept in React memory and is not persisted in local storage.
- [x] Added `LoginPage`, `RegisterPage`, and sign-in/sign-out controls in the app header.
- [x] Added `RequireAuth` and a protected, controlled `ProfilePage`.
- [x] Added `JoinButton` on `CommunityPage`, including current-membership detection and join requests.
- [x] Preserved the previous app shell, feature-flag navigation, community directory and detail page.

## Project structure

```text
app-shell-communities-directory/
├── apps/
│   └── web/
│       ├── src/
│       │   ├── core/
│       │   │   ├── api/
│       │   │   │   └── client.ts
│       │   │   ├── auth/
│       │   │   │   ├── AuthContext.tsx
│       │   │   │   └── auth-types.ts
│       │   │   ├── components/
│       │   │   │   ├── CommunityCard.tsx
│       │   │   │   ├── JoinButton.tsx
│       │   │   │   └── community-data.ts
│       │   │   ├── hooks/
│       │   │   │   └── useDebounce.ts
│       │   │   ├── layout/
│       │   │   │   └── AppShell.tsx
│       │   │   ├── pages/
│       │   │   │   ├── CommunitiesPage.tsx
│       │   │   │   ├── CommunityPage.tsx
│       │   │   │   ├── LoginPage.tsx
│       │   │   │   ├── NotFoundPage.tsx
│       │   │   │   ├── ProfilePage.tsx
│       │   │   │   └── RegisterPage.tsx
│       │   │   ├── routing/
│       │   │   │   └── RequireAuth.tsx
│       │   │   └── modules.tsx
│       │   ├── modules/
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   └── styles.css
│       ├── .env.example
│       ├── index.html
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts
├── package.json
└── README.md
```

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- The NestJS backend from the previous **Sign-In and Permissions** assignment
- MongoDB running and configured for the backend

## Connect the API

The frontend expects the backend API at `http://localhost:3000/api` by default. The URL can be changed in `apps/web/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Copy the example file before starting the frontend:

```bash
cp apps/web/.env.example apps/web/.env
```

The backend must allow credentialed requests from the Vite origin. In the backend `.env`, set:

```env
CORS_ORIGIN=http://localhost:5173
```

The backend's refresh-token cookie is `httpOnly`, uses the `/api/auth` path, and is sent automatically by the browser because API requests use `credentials: 'include'`.

> Important: in the earlier backend project, the global `JwtAuthGuard` protects community `GET` routes as well. As a result, the directory loads live API records after the user signs in. When the API is unavailable or no valid session exists, the UI shows clearly labelled preview data so the pages remain explorable. To make the directory public, add `@Public()` to the backend `findAll()` and `findOne()` handlers in `CommunitiesController`.

## Run locally

Start MongoDB and the NestJS backend first. Then, from this project root:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Validate the project

```bash
npm run typecheck
npm test
npm run build
```

## Authentication and session behaviour

- Registration: `POST /api/auth/register`.
- Login: `POST /api/auth/login`.
- Session restore and access-token rotation: `POST /api/auth/refresh` using the backend's `httpOnly` refresh cookie.
- Logout: `POST /api/auth/logout` clears the backend cookie and revokes the current refresh token.
- Current profile: `GET /api/users/me`.
- Profile update: `PATCH /api/users/me` with `{ "profile": { ... }, "skills": [...] }`.
- Community joining: `POST /api/memberships` with `{ "communityId": "<MongoDB ObjectId>" }`.
- Current memberships: `GET /api/memberships/me`.

The access token is held in memory only. On page reload, `AuthProvider` posts to `/auth/refresh`; the browser automatically sends the refresh cookie, then the provider loads the signed-in user from `/users/me`. No raw refresh token or password is written to local storage.

## Live search behaviour

`useDebounce` waits 300 ms after the last input change before starting a search. Each search creates an `AbortController`; when a newer search begins, the previous request is aborted so a stale result cannot overwrite the latest list. The UI requests `/communities?search=...` and filters the response client-side as a compatibility layer because the supplied backend `findAll()` method currently returns the full collection and does not yet read the `search` query parameter. You can add server-side filtering later without changing the search input component.

## Routes

- `/` redirects to `/communities`.
- `/communities` displays live, debounced community search.
- `/communities/:id` displays one community and its join action.
- `/login` displays the sign-in form.
- `/register` displays the registration form.
- `/profile` is protected by `RequireAuth` and allows profile editing.
- Any other path displays the not-found page.

## Preview data

When the API is unreachable, the directory and detail pages fall back to preview communities from `apps/web/src/core/components/community-data.ts`. Preview communities use example IDs, not MongoDB ObjectIds, so the Join button explains that a real API record is needed. Real communities loaded from the backend can be joined normally.
