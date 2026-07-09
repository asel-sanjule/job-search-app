# Job Search App

A full-stack job search tool built on the [JSearch API](https://www.openwebninja.com/api/jsearch/docs). Search by title, location, and country, filter by date posted and employment type, open a job's full details in-app, and star the ones you care about — saved to your own MongoDB Atlas database.

**Try it:** clone this repo and run it locally (see [Local Setup](#local-setup) below), or use the hosted version at **[job-search.vercel.app](https://job-search-app-psi-three.vercel.app/)**.

## Features

- **Search** by job title, location, and country code
- **Filter** by date posted (today / 3 days / this week / this month) and employment type (full-time, part-time, contract, internship)
- **Job details page** — full description, salary, benefits, remote badge, and posting source, with a single "Apply on original posting" link out
- **Star jobs** to save them to MongoDB Atlas, deduplicated globally by job ID
- **Saved jobs view** — everything you've starred, pulled straight from the database
- **Recent searches** — every search you run is logged automatically and shown as clickable chips
- **Cursor-based pagination** — "Load more" fetches the next page without re-running the search

## Tech Stack

| Layer | Stack |
|---|---|
| Frontend | Vite + React + TypeScript + Tailwind CSS v4 |
| Backend | Express + TypeScript |
| Database | MongoDB Atlas via Mongoose |
| Job data | [JSearch API](https://www.openwebninja.com/api/jsearch/docs) (OpenWeb Ninja direct, `/search-v2`) |

The backend exists as a thin proxy in front of JSearch so the API key never reaches the browser, and to log/persist search and save activity to MongoDB.

## Project Structure

```
job-search-app/
├── server/                  # Express API
│   └── src/
│       ├── config/db.ts     # Mongoose connection
│       ├── models/          # SearchQuery, SavedJob
│       ├── routes/          # /api/jobs, /api/saved-jobs, /api/search-history
│       └── services/
│           └── jsearch.ts   # JSearch API client + response normalization
├── client/                  # React frontend
│   └── src/
│       ├── components/      # SearchForm, FilterBar, JobList, JobCard, JobDetails, SavedJobsView
│       ├── hooks/useJobSearch.ts
│       ├── api/client.ts    # Wrapper around the backend API
│       └── types/job.ts     # Shared Job/SearchFilters types
└── README.md
```

## Prerequisites

- Node.js 18+
- A JSearch API key from [OpenWeb Ninja](https://www.openwebninja.com/api/jsearch/docs)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account (the free M0 tier is enough)

## Local Setup

### 1. Install dependencies

```bash
git clone <your-repo-url>
cd job-search-app
npm run install:all
```

### 2. MongoDB Atlas

1. Create a free account at [mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register), then **Build a Database** → free **M0** tier → pick a nearby region → **Create**.
2. **Database Access** → **Add New Database User** → password auth → grant "Read and write to any database".
3. **Network Access** → **Add IP Address** → "Add Current IP Address" for local dev (or `0.0.0.0/0` for convenience during development only).
4. **Database** → **Connect** → **Drivers** → copy the connection string:
   ```
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
   ```
5. Add a database name before the `?`, e.g. `.../jobsearch?retryWrites=...`, and use this as `MONGODB_URI` below.

### 3. Environment variables

**`server/.env`** (copy from `server/.env.example`):
```env
JSEARCH_API_KEY=your_jsearch_api_key_here
JSEARCH_API_HOST=api.openwebninja.com
JSEARCH_API_URL=https://api.openwebninja.com/jsearch/search-v2

MONGODB_URI=your_mongodb_atlas_connection_string_here

PORT=4000
CLIENT_ORIGIN=http://localhost:5173
```

**`client/.env`** (copy from `client/.env.example`):
```env
VITE_API_BASE_URL=http://localhost:4000
```

### 4. Run it

```bash
npm run dev
```

This runs the server on `http://localhost:4000` and the client on `http://localhost:5173` together. Open the client URL in your browser.

## API Reference

All endpoints are served from the backend at `/api`.

| Method | Path | Description |
|---|---|---|
| `GET` | `/jobs/search` | Search JSearch, proxied. Query params: `title` (required), `location`, `country`, `datePosted`, `employmentType`, `cursor` |
| `GET` | `/saved-jobs` | List all starred jobs, most recent first |
| `POST` | `/saved-jobs` | Star a job (upserted by `jobId`, safe to call twice) |
| `DELETE` | `/saved-jobs/:jobId` | Unstar a job |
| `GET` | `/search-history` | Last 20 logged searches |
| `GET` | `/health` | Health check |

**Note on pagination:** JSearch's `/search-v2` uses cursor-based pagination, not page numbers. `GET /jobs/search` returns a `cursor` in its response; pass that back as the `cursor` query param to fetch the next page.

## Environment Variables Reference

| Variable | Where | Description |
|---|---|---|
| `JSEARCH_API_KEY` | server | Your OpenWeb Ninja API key |
| `JSEARCH_API_HOST` | server | `api.openwebninja.com` |
| `JSEARCH_API_URL` | server | `https://api.openwebninja.com/jsearch/search-v2` |
| `MONGODB_URI` | server | MongoDB Atlas connection string |
| `PORT` | server | Port the Express server listens on (default `4000`) |
| `CLIENT_ORIGIN` | server | Comma-separated list of allowed CORS origins |
| `VITE_API_BASE_URL` | client | URL of the backend API |

## Out of Scope (v1)

- No user accounts — saved jobs and history are global to whoever runs this instance
- No editing/deleting individual search history entries
- No automated tests

## License

MIT © 2026 Asel Sanjula
 
This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details. In short: anyone can use, copy, modify, and distribute this code, including commercially, as long as the original copyright notice is kept.
 
Note that this license covers the code in this repository only. It does not grant any rights to the [JSearch API](https://www.openwebninja.com/api/jsearch/docs) — anyone running this project needs their own OpenWeb Ninja API key and is bound by OpenWeb Ninja's own terms of service.
