# Crowd Management System

Dashboard for live occupancy, footfall, dwell time, demographics and visit records, built for the Kloudspot Frontend Software Engineer assessment.

![Overview dashboard](docs/overview.jpg)

## Run it

Requires Node 22+.

```bash
npm install
npm run dev
```

The API base URL defaults to the staging server. To change it, copy `.env.example` to `.env`.

| Command         | Does                   |
| --------------- | ---------------------- |
| `npm run build` | Type-check and bundle  |
| `npm run lint`  | Lint with oxlint       |
| `npm test`      | Unit tests with Vitest |

## Stack

React 19, TypeScript, Vite, Tailwind CSS, TanStack Query, React Router, Recharts, Socket.IO client, Axios, Zod and Radix Dialog.

## Structure

```
src/
  app/          router and lazy pages
  components/   shared UI (Card, DataState, Logo)
  lib/          API client, errors, auth token, query client, time and format helpers
  types/        API contract, using the backend's field names
  features/
    auth/       login and route protection
    filters/    site and date selection
    layout/     app shell and sidebar
    dashboard/  KPIs, occupancy and demographics charts
    entries/    paginated entry and exit records
    live/       Socket.IO connection, live store and alerts
```

## Behaviour

- **One path for data.** Every request goes through one Axios instance that adds the token and turns failures into `ApiError`. A 401 signs the user out.
- **One set of states.** `DataState` renders loading, error with retry, and empty for every widget.
- **Live data.** `live_occupancy` updates the occupancy card and chart; `alert` fills the alerts drawer. Footfall, dwell time and demographics refresh every 30 seconds.
- **Site time.** Days, hours and times follow the selected site's timezone, not the browser's.
- **Comparisons.** Today is compared with the same hours of yesterday.
- **Stable paging.** Past page 1 the table keeps a fixed end time, so new arrivals do not shift rows between pages.
- **Token storage.** The JWT is kept in `sessionStorage` and is never logged.

## Differences from the design

- The Entries screen is titled "Crowd Entries"; the prototype shows "Overview" there.
- The API has no photos, so visitors and the signed-in user show initials or an icon.
- The login card has a "Sign up" panel. The API has no self-registration, so it explains how to get an account.
- The English/Arabic toggle is not included, as the brief does not ask for translation.
