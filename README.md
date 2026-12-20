# Assignment 1 — Movies REST API (Pure Node.js)

A REST-style JSON API for managing **Movies**, built strictly with Node.js built-in modules (`http`, `fs/promises`, `path`, `crypto`, and the `URL` class) and JSON file persistence. No external runtime dependencies or frameworks are used.

## Student & Variant Information

- **Full Name:** Samrat Zhasulan
- **Group:** SE-2537
- **Last Digit of Student ID:** `2`
- **Variant:** 2 — **Movies** (`/api/movies`)
- **Fields:**
  - `title` (string, **required**)
  - `genre` (string, **required**)
  - `year` (integer, optional, `1888` to current year)
  - `rating` (number, optional, `0`–`10`)
  - Server-managed fields (client values ignored): `id` (`crypto.randomUUID()`), `createdAt`, `updatedAt` (ISO 8601)
- **Filter:** `?genre=<value>` (case-insensitive exact match)

## Requirements

- **Node.js** LTS v22 or newer (tested on `v26.15.1`)
- **npm**

## How to Install and Run

```bash
# Install (no runtime dependencies; verifies project setup)
npm install

# Run in production mode (default port 3000, or set PORT env variable)
npm start

# Run in development mode with auto-restart on file changes
npm run dev
```

To run on a custom port:

```powershell
# PowerShell (Windows)
$env:PORT=4000; npm start
```

```bash
# Bash (macOS/Linux)
PORT=4000 npm start
```

## Endpoints

| Method | Path | Description | Status Codes | `curl` Example |
|---|---|---|---|---|
| `GET` | `/` | Returns student info, variant, resource, and list of endpoints | `200` | `curl http://localhost:3000/` |
| `GET` | `/api/movies` | Lists all movies (optional case-insensitive exact filter `?genre=<value>`) | `200` | `curl "http://localhost:3000/api/movies?genre=sci-fi"` |
| `GET` | `/api/movies/:id` | Returns a single movie by `id` | `200`, `404` | `curl http://localhost:3000/api/movies/1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed` |
| `POST` | `/api/movies` | Creates a new movie (returns `Location` header) | `201`, `400` | `curl -X POST http://localhost:3000/api/movies -H "Content-Type: application/json" -d "{\"title\":\"Dune: Part Two\",\"genre\":\"Sci-Fi\",\"year\":2024,\"rating\":8.6}"` |
| `PUT` | `/api/movies/:id` | Replaces an existing movie (checks `404` before `400`; all required fields must be sent) | `200`, `400`, `404` | `curl -X PUT http://localhost:3000/api/movies/1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed -H "Content-Type: application/json" -d "{\"title\":\"Inception\",\"genre\":\"Sci-Fi\",\"year\":2010,\"rating\":9.0}"` |
| `PATCH` | `/api/movies/:id` | Updates only the sent fields and refreshes `updatedAt` (checks `404` before `400`) | `200`, `400`, `404` | `curl -X PATCH http://localhost:3000/api/movies/1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed -H "Content-Type: application/json" -d "{\"rating\":9.1}"` |
| `DELETE` | `/api/movies/:id` | Deletes a movie (returns empty body on `204`) | `204`, `404` | `curl -i -X DELETE http://localhost:3000/api/movies/1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed` |

Unknown paths return `404`. Known paths with unsupported methods return `405` with an `Allow` header. Unexpected server errors return `500` with a generic error message and no stack trace.

## Project Structure

```text
assignment1-samrat/
├── src/
│   ├── server.js      # HTTP server, PORT config, request logger, top-level 500 error handling
│   ├── router.js      # Parses req.url with new URL(), matches route & :id, handles 404/405
│   ├── handlers.js    # One handler function per endpoint (CRUD, filter, info)
│   ├── storage.js     # Async readAll()/writeAll() using fs/promises (auto-creates file)
│   ├── validate.js    # Variant 2 validation rules (collects all errors, ignores extra fields)
│   └── utils.js       # sendJson(), sendNoContent(), sendError(), parseBody() stream reader
├── data/
│   └── movies.json    # JSON persistence file (6 sample records)
├── postman/
│   └── assignment1.postman_collection.json   # Postman Collection v2.1 (endpoints + 4 errors)
├── package.json
├── .gitignore
└── README.md
```

## AI Usage Statement

I used **Antigravity (AI coding assistant)** to help explain the assignment requirements, scaffold the modular project structure and code for Variant 2 (Movies), write automated verification tests, generate the Postman Collection v2.1 file, and draft this README documentation. I reviewed the code, architecture, and request-response flow to ensure full understanding for the oral defense.
