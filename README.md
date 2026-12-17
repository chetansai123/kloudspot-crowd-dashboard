# Crowd Management System

A web dashboard that shows how busy a place is, right now and over the day. Pick a site such as a mall or an airport terminal and see how many people are inside, how long they stay, who came and went, and get an alert the moment someone enters or leaves a zone.

Built for the Kloudspot Frontend Software Engineer assessment.

**Live demo:** https://kloudspot-crowd-dashboard-ecru.vercel.app (sign in with a Kloudspot staging account)

![Overview screen with occupancy, footfall, dwell time and charts](docs/overview.jpg)

## What you can do

| Screen        | What it shows                                                                              |
| ------------- | ------------------------------------------------------------------------------------------ |
| Login         | Sign in with a login ID and password                                                       |
| Overview      | Live occupancy, footfall and average dwell time, each compared with yesterday, plus charts |
| Crowd Entries | Every visit with entry time, exit time and time spent, page by page                        |
| Alerts        | A side panel that fills up live as people enter and leave                                  |

You can switch site and pick an earlier date. All times are shown in the site's own timezone.

Three words used on screen:

- **Occupancy**: people inside at a given moment.
- **Footfall**: the number of entries during the day.
- **Dwell time**: how long a person stays.

## Screenshots

The overview above shows staging data. The pictures below use made-up sample data.

| Login                                 | Crowd Entries                                                     |
| ------------------------------------- | ----------------------------------------------------------------- |
| ![Login screen](docs/login.jpg)       | ![Table of visits with page numbers](docs/entries.jpg)            |
| **Live alerts**                       | **On a phone**                                                    |
| ![Alerts side panel](docs/alerts.jpg) | <img src="docs/mobile.jpg" alt="Overview on a phone" width="260"> |

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/chetansai123/kloudspot-crowd-dashboard.git
cd kloudspot-crowd-dashboard
npm install
npm run dev
```

Open the address the terminal prints (usually http://localhost:5173) and sign in with a Kloudspot staging account. No accounts or passwords are stored in this repository.

The app talks to the Kloudspot staging server by default. To use another server, copy `.env.example` to `.env` and change `VITE_API_URL`.

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the app for development        |
| `npm run build` | Check types and build for production |
| `npm test`      | Run the unit tests                   |
| `npm run lint`  | Check the code for common mistakes   |

## How it works

```mermaid
flowchart LR
  user([You]) --> app[Dashboard in the browser]
  app -- "asks for figures (REST)" --> api[Kloudspot API]
  api -- "answers" --> app
  api -. "pushes live events (Socket.IO)" .-> app
```

1. You sign in and the server returns a token that lasts one hour.
2. The app sends that token with every request.
3. Figures and tables are fetched when needed and refreshed while you look at today.
4. Live occupancy and alerts are pushed by the server, so the page updates without a reload.

| Data               | Source                                                                  |
| ------------------ | ----------------------------------------------------------------------- |
| Login              | `POST /api/auth/login`                                                  |
| Sites              | `GET /api/sites`                                                        |
| Figures and charts | `POST /api/analytics/` `footfall`, `dwell`, `occupancy`, `demographics` |
| Visits             | `POST /api/analytics/entry-exit`                                        |
| Live updates       | Socket.IO events `live_occupancy` and `alert`                           |

## Built with

| Tool                    | Used for                             |
| ----------------------- | ------------------------------------ |
| React 19 and TypeScript | The interface, with types throughout |
| Vite                    | Development server and build         |
| Tailwind CSS            | Styling                              |
| TanStack Query          | Fetching, caching and refreshing     |
| React Router            | Pages and protected routes           |
| Recharts                | Charts                               |
| Socket.IO client        | Live updates                         |
| Axios and Zod           | Requests and login form checks       |
| Radix Dialog            | Accessible side panel and phone menu |
| Vitest                  | Unit tests                           |

## Project structure

```
src/
  app/          router, lazy pages, layout, error page and sign-out
  features/     one folder per area: auth, dashboard, entries, live
  filters/      selected site and date, shared by the features
  components/   shared UI (Card, DataState, Logo, PageHeader)
  hooks/        shared hooks
  stores/       live alerts and occupancy
  lib/          API client, errors, token, query client, time and format helpers
  types/        API contract, using the server's field names
```

A feature never imports another feature. Anything two of them need lives in a shared folder, and `app/` puts them together.

## Design decisions

- **One path for every request.** A single Axios instance adds the token and turns failures into one error type.
- **Sessions end cleanly.** A 401 or 403, from the API or the live connection, signs you out and clears cached data. A late failure from an old session is ignored.
- **The same states everywhere.** One component handles loading, errors with a retry button, and empty results. If a refresh fails, the last figures stay and are labelled.
- **Fair comparisons.** Today is compared with the same hours of yesterday, not the whole day. A past date is compared with the day before.
- **Site time, not browser time.** "Today" starts at the site's midnight, including across daylight saving changes.
- **Steady paging.** After page 1 the table keeps a fixed end time, so new arrivals do not push rows between pages.
- **Slow queries.** Analytics requests can take over 10 seconds on staging, so they run in parallel behind placeholders with a 45 second limit.
- **Token storage.** The token is kept in `sessionStorage`, so it survives a refresh and is gone when the tab closes. It is never logged.

## Differences from the design and known limits

- The entries screen is titled "Crowd Entries"; the prototype shows "Overview" there.
- The API has no photos, so people show as initials or an icon.
- There is no self-registration in the API, so "Sign up" explains how to get an account.
- Alerts start from sign-in or the last page load, because the API has no alert history.
- Occupancy is shown per site, not per zone.
- Colours follow the design. White text on the teal button and on the orange and green badges, and the pale chart lines, are below the usual contrast guideline.
- The English/Arabic toggle is not included, as the brief does not ask for translation.

## Deploy

`npm run build` produces static files in `dist/` that run on any host. `vercel.json` is included, so on Vercel you can import the repository and deploy with no extra settings.

---

The logo and login photo come from the assessment's Figma prototype and belong to their owners.
