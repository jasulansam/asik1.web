# Assignment 1 — Movies REST API

A REST-style JSON API for managing **Movies**, built strictly with Node.js built-in modules and JSON file persistence. No external runtime dependencies or frameworks are used.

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

- **Node.js** LTS v22 or newer
- **npm**

## How to Install and Run

```bash
# Install
npm install

# Run in production mode
npm start

# Run in development mode with auto-restart on file changes
npm run dev
```

To run on a custom port:

```powershell
# PowerShell
$env:PORT=4000; npm start
```

```bash
# Bash
PORT=4000 npm start
```

## Endpoints

| Method | Path | Description | Status Codes | `curl` Example |
|---|---|---|---|---|
| `GET` | `/` | Returns student info, variant, resource, and list of endpoints | `200` | `curl http://localhost:3000/` |
| `GET` | `/api/movies` | Lists all movies (optional case-insensitive exact filter `?genre=<value>`) | `200` | `curl "http://localhost:3000/api/movies?genre=sci-fi"` |
| `GET` | `/api/movies/:id` | Returns a single movie by `id` | `200`, `404` | `curl http://localhost:3000/api/movies/1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed` |
| `POST` | `/api/movies` | Creates a new movie | `201`, `400` | `curl -X POST http://localhost:3000/api/movies -H "Content-Type: application/json" -d "{\"title\":\"Dune: Part Two\",\"genre\":\"Sci-Fi\",\"year\":2024,\"rating\":8.6}"` |
| `PUT` | `/api/movies/:id` | Replaces an existing movie | `200`, `400`, `404` | `curl -X PUT http://localhost:3000/api/movies/1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed -H "Content-Type: application/json" -d "{\"title\":\"Inception\",\"genre\":\"Sci-Fi\",\"year\":2010,\"rating\":9.0}"` |
| `PATCH` | `/api/movies/:id` | Updates only the sent fields and refreshes `updatedAt` | `200`, `400`, `404` | `curl -X PATCH http://localhost:3000/api/movies/1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed -H "Content-Type: application/json" -d "{\"rating\":9.1}"` |
| `DELETE` | `/api/movies/:id` | Deletes a movie (returns empty body on `204`) | `204`, `404` | `curl -i -X DELETE http://localhost:3000/api/movies/1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed` |

Unknown paths return `404`. Known paths with unsupported methods return `405` with an `Allow` header. Unexpected server errors return `500` with a generic error message and no stack trace.

## Project Structure

```text
assignment1-zhasulan/
├── src/
│   ├── server.js
│   ├── router.js
│   ├── handlers.js
│   ├── storage.js
│   ├── validate.js
│   └── utils.js
├── data/
│   └── movies.json
├── postman/
│   └── assignment1.postman_collection.json
├── package.json
├── .gitignore
└── README.md
```

## AI Usage Statement

I used an AI coding assistant (Antigravity) to help understand the assignment requirements, scaffold the Node.js project and Variant 2 (Movies) code, run automated tests, generate the Postman v2.1 collection, and draft the README.
