# Crowd Management System

Dashboard for live occupancy, footfall, dwell time, demographics and visit records, built for the Kloudspot Frontend Software Engineer assessment.

![Overview dashboard](docs/overview.jpg)

## Run it

Requires Node 22.12 or newer.

```bash
npm install
npm run dev
```

Sign in with a Kloudspot staging account.

The API base URL defaults to the staging server. To change it, copy `.env.example` to `.env`.

| Command         | Does                   |
| --------------- | ---------------------- |
| `npm run build` | Type-check and bundle  |
| `npm run lint`  | Lint with oxlint       |
| `npm test`      | Unit tests with Vitest |

The build in `dist/` is static and runs on any host. `vercel.json` sends every route to `index.html`, so refreshing a page works on Vercel.

## Stack

React 19, TypeScript, Vite, Tailwind CSS, TanStack Query, React Router, Recharts, Socket.IO client, Axios, Zod and Radix Dialog.

## Structure

```
src/
  app/          router, lazy pages, layout, error page and sign-out
  features/     self-contained: auth, dashboard, entries, live
  filters/      site and date selection, shared by the features
  components/   shared UI (Card, DataState, Logo, PageHeader)
  hooks/        shared hooks
  stores/       live alerts and occupancy
  lib/          API client, errors, auth token, query client, time and format helpers
  types/        API contract, using the backend's field names
```

A feature never imports another feature. Anything two of them need lives in the shared folders, and `app/` puts them together.

## Behaviour

- **One path for data.** Every request goes through one Axios instance that adds the token and turns failures into `ApiError`.
- **Sessions end cleanly.** Tokens last an hour. A 401 or 403, from the API or the socket, signs the user out and clears cached data and alerts.
- **One set of states.** `DataState` renders loading, error with retry, and empty. If a later refresh fails, the old figures stay and are labelled as such.
- **Live data.** `live_occupancy` updates the occupancy card and chart; `alert` fills the alerts drawer. If the connection drops, the live marker is removed and a notice appears. Today's figures and charts refresh every 30 seconds, and the first page of entries every 15.
- **Site time.** Days, hours and times follow the selected site's timezone, not the browser's. "Today" rolls over at the site's midnight.
- **Comparisons.** Today is compared with the same hours of yesterday; live occupancy with yesterday's average for that hour. A past day shows its average occupancy and is compared with the day before.
- **Stable paging.** Past page 1 the table keeps a fixed end time, so new arrivals do not shift rows between pages.
- **Slow queries.** Analytics requests can take over 10 seconds on staging, so they run in parallel behind placeholders, with a 45 second timeout.
- **Token storage.** The JWT is kept in `sessionStorage` and is never logged.

## Differences from the design

- The Entries screen is titled "Crowd Entries"; the prototype shows "Overview" there.
- The API has no photos, so visitors and the signed-in user show initials or an icon.
- The login card has a "Sign up" panel. The API has no self-registration, so it explains how to get an account.
- Hovering the date filter names the timezone that times are shown in.
- Alerts start from sign-in or the last page load, as the API has no alert history.
- Button, badge and chart colours follow the design. White text on the teal button and on the orange and green badges, and the pale chart lines, are below the usual contrast guideline.
- The English/Arabic toggle is not included, as the brief does not ask for translation.

The logo and login photo come from the assessment's Figma prototype.
