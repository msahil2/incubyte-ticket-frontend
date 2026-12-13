# Incubyte Take Home Assessment Frontend

Next.js App Router client for the EventHub ticket-booking take-home assignment. Users can browse and search events, book tickets, manage/cancel bookings, and admins can create and edit events, add seats, and delete events.

## Screenshots

<div align="center">

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./assets/1.png" width="100%" alt="Create Account"/>
      <br/>
      <strong>1. Create Account</strong>
    </td>
    <td align="center" width="50%">
      <img src="./assets/2.png" width="100%" alt="Login"/>
      <br/>
      <strong>2. Login</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./assets/3.png" width="100%" alt="Home Page"/>
      <br/>
      <strong>3. Home Page</strong>
    </td>
    <td align="center" width="50%">
      <img src="./assets/4.png" width="100%" alt="Events Listing"/>
      <br/>
      <strong>4. Events Listing</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./assets/5.png" width="100%" alt="My Bookings"/>
      <br/>
      <strong>5. My Bookings</strong>
    </td>
    <td align="center" width="50%">
      <img src="./assets/6.png" width="100%" alt="Create Booking"/>
      <br/>
      <strong>6. Create Booking</strong>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="./assets/7.png" width="80%" alt="Booking Success"/>
      <br/>
      <strong>7. Booking Confirmation — Success</strong>
    </td>
  </tr>
</table>

</div>

## Tech Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| UI | React 19, Tailwind CSS, Lucide icons |
| Language | TypeScript |
| Server state | TanStack Query v5 |
| Forms / validation | Custom `useForm` hook + Zod |
| Notifications | Sonner |
| Utilities | `clsx`, `tailwind-merge` |

## Features

- Browse upcoming events with text search, category/price filters, sorting, and pagination.
- Event detail page with venue/about sections and live seat availability.
- Book tickets for yourself from the event page or a dedicated booking form.
- View all your bookings, filter by status, and cancel eligible bookings.
- Profile page with account information and booking stats.
- Admin dashboard with event stats, create/edit/delete event modals, and an "add seats" flow.
- Session persistence in `localStorage`, protected routes, and admin-only routes.
- Toast feedback for booking, cancellation, and admin actions.
- Responsive layout with a mobile navbar menu.

## Getting Started

### 1. Start the backend

The frontend expects the backend at `http://localhost:8080` by default. From the `backend/` directory:

```bash
docker compose up -d
npm install
npm run dev
```

### 2. Configure the API URL

Create `.env.local` in this directory:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8080
```

If omitted, the client falls back to `http://localhost:8080`.

### 3. Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### 4. Create an account

Use the sign-in/register card at `/auth`. The registration form defaults to the `user` role. To exercise admin features (`/admin`), create the user with role `admin` (for example by updating the user document in MongoDB) or register through the API with `"role": "admin"`.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm start` | Serve the production build |
| `npm run lint` | Run Next.js ESLint |
| `npm run typecheck` | Run `tsc --noEmit` |

## Routes

| Route | Access | Description |
| --- | --- | --- |
| `/` | Public | Redirects to `/events` |
| `/events` | Protected | Browse, search, filter, and sort events |
| `/events/[id]` | Protected | Event detail and booking panel |
| `/bookings/new` | Protected | Standalone create-booking form |
| `/bookings` | Protected | My bookings, status filter, cancel flow |
| `/profile` | Protected | Account information and booking stats |
| `/admin` | Admin only | Event stats and event management |
| `/auth` | Public | Login / registration |

`ProtectedRoute` waits for the session to load, redirects unauthenticated users to `/auth?next=...`, and redirects non-admin users away from `/admin`.

## Architecture

```text
src/
├─ app/                    # Next.js App Router pages and global providers
├─ components/
│  ├─ admin/               # Admin dashboard, event tables, create/edit/delete/seats modals
│  ├─ auth/                # Auth card and ProtectedRoute
│  ├─ booking/             # Booking panel and price summary
│  ├─ bookings/            # Booking list, cards, stats, create/cancel flows
│  ├─ events/              # Browsing, filters, cards, detail sections
│  ├─ layout/              # Navbar, footer, logo
│  ├─ profile/             # Profile header and sidebar
│  └─ ui/                  # Buttons, fields, modals, badges, steppers
├─ api/
│  ├─ client.ts            # fetch wrapper, ApiError, auth header handling
│  └─ domains/             # authStorage, auth, events, bookings API clients
├─ hooks/                  # useAuth, useEvent, useBooking, useForm
├─ lib/                    # formatting, filters, adapters, constants
├─ domains/user.z.ts       # Shared Zod user schema for forms
└─ types/                  # Auth, event, and booking types
```

### API layer

`src/api/client.ts` provides `apiFetch`:

- Prepends `NEXT_PUBLIC_API_URL`.
- Adds `Authorization: Bearer <accessToken>` by default.
- Returns `null` for `204` responses.
- Converts failed responses into `ApiError` with `status`, `code`, and `message`.
- Clears the session and emits `auth:unauthorized` on `401`/`Forbidden` responses.
- Reports unreachable-backend errors as `NETWORK_ERROR`.

Domain modules normalize API responses before they reach components:

- Mongo `_id` and `_id`-based populated objects are normalized to `id`.
- Event prices, seat counts, and dates are preserved as returned.
- Booking responses that populate `event` are normalized to `eventId` or a full event object depending on the endpoint.

### TanStack Query

Query keys are centralized:

- `eventKeys` - event lists, searches, and details.
- `bookingKeys` - the current user's bookings.
- `authKeys` - the current session user.

Mutations invalidate the affected roots:

- Creating/updating/deleting an event or adding seats invalidates `eventKeys.all`.
- Booking tickets invalidates both events (seat counts changed) and bookings (new row).
- Cancelling a booking invalidates both bookings (status changed) and events (seats returned).
- Booking/cancellation errors also refresh so the UI recovers from stale seat or status data.

The provider sets a 30-second `staleTime`, disables retries for `400/401/403/404/409/422`, and disables mutation retries. Event search uses debounced input with `placeholderData: keepPreviousData` to avoid flicker.

### Auth flow

- Register/login call the backend and persist `accessToken`, `refreshToken`, and `user` in `localStorage`.
- `authStorage.ts` guards against literal `"undefined"`/`"null"` values and notifies the UI through `auth:changed`.
- `useAuth` reads the cached session from TanStack Query, listens for storage changes, and exposes `isReady`, `isAuthenticated`, and `isAdmin`.
- Logout clears storage, clears the query cache, and resets the user query.

### Backend endpoints used

| Method | Endpoint | Used for |
| --- | --- | --- |
| POST | `/api/v1/auth/register` | Registration |
| POST | `/api/v1/auth/login` | Login |
| GET | `/api/v1/events` | Event lists and detail lookup |
| GET | `/api/v1/events/search` | Search by text/category |
| POST | `/api/v1/events` | Admin create event |
| PUT | `/api/v1/events/:id` | Admin edit event |
| DELETE | `/api/v1/events/:id` | Admin delete event |
| POST | `/api/v1/events/:id/book` | Book tickets |
| POST | `/api/v1/events/:id/add-seats` | Admin add seats |
| GET | `/api/v1/bookings/me` | My bookings and profile stats |
| POST | `/api/v1/bookings/:id/cancel` | Cancel a booking |

> The backend does not expose `GET /events/:id`. `getEventById` pages through the event list (100 per page) until it finds the matching id, so event detail URLs are resolved client-side.

## Current Limitations

- Tokens are stored in `localStorage`; there is no refresh-token rotation endpoint yet, so an expired access token logs the user out.
- The backend returns 403 for a missing/invalid token; the client treats that as a session failure.
- Event detail lookup has no dedicated endpoint and walks paginated lists.
- Price filtering and sorting for the events browser are client-side over up to 100 fetched events; text and category filtering are server-side.
- Currency is formatted as USD and dates are rendered in UTC by the shared formatters.
- There is no automated frontend test suite; verification is manual plus `npm run typecheck` and `npm run lint`.

## My AI Usage

I used **OpenCode** on the frontend to:

- Follow the backend API documentation and integrate the bookings API endpoints (`GET /bookings/me` and `POST /bookings/:id/cancel`) into the API layer and UI.
- Fix underlying bugs related to TanStack Query, including query key consistency, cache invalidation after booking/cancellation mutations, and stale seat/status data.
- Wire the integration through the existing hooks and components while keeping the app's established patterns.

The goal was to use AI as an integration and debugging assistant against the real backend contract, then verify the resulting behaviour in the running app.

## Commit History

```text
068f2f0  2026-12-13  feat: implemented integration and added reactivity and fixed errors using chatgpt
8c4f6eb  2026-12-13  integrated auth apis
5504468  2026-12-13  Initial Setup with tanstack-query
```

The latest commit includes the bookings integration, reactivity fixes, TanStack Query fixes, the new booking form, and admin edit/delete/add-seats flows.
