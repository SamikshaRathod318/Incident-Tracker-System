# Incident Tracker Mini App

A full-stack web application for managing production incidents with server-side pagination, filtering, sorting, and CRUD operations.

## Tech Stack

**Backend:**
- Node.js + Express
- PostgreSQL
- Native pg driver

**Frontend:**
- React 18
- React Router v6
- Vite
- Vanilla CSS

## Prerequisites

- Node.js 18+ 
- PostgreSQL 14+

## Setup Instructions

### 1. Database Setup

Create a PostgreSQL database:

```bash
psql -U postgres
CREATE DATABASE incident_tracker;
\q
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and configure your database connection:
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/incident_tracker
PORT=3000
```

Start the backend server:
```bash
npm run dev
```

Seed the database with 200 incidents:
```bash
npm run seed
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

## API Overview

### Endpoints

#### `POST /api/incidents`
Create a new incident.

**Request Body:**
```json
{
  "title": "API Timeout",
  "service": "Backend",
  "severity": "SEV2",
  "status": "OPEN",
  "owner": "dev@team",
  "summary": "API requests timing out"
}
```

**Response:** `201 Created` with incident object

---

#### `GET /api/incidents`
Fetch paginated incidents with filtering and sorting.

**Query Parameters:**
- `page` (default: 1)
- `limit` (default: 10)
- `search` - searches title and summary
- `service` - filter by service name
- `severity` - filter by SEV1/SEV2/SEV3/SEV4
- `status` - filter by OPEN/MITIGATED/RESOLVED
- `sortBy` - column to sort by (default: created_at)
- `sortOrder` - asc/desc (default: desc)

**Response:**
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 200,
    "totalPages": 20
  }
}
```

---

#### `GET /api/incidents/:id`
Fetch a single incident by ID.

**Response:** `200 OK` with incident object

---

#### `PATCH /api/incidents/:id`
Update an incident (partial updates supported).

**Request Body:**
```json
{
  "status": "RESOLVED",
  "owner": "alice@team"
}
```

**Response:** `200 OK` with updated incident object

---

## Design Decisions & Tradeoffs

### Backend

**Database Schema:**
- Used `SERIAL` for auto-incrementing IDs (simpler than UUID for this scale)
- Added CHECK constraints for severity and status enums at DB level
- Created indexes on frequently queried columns (service, severity, status, created_at)
- Separate `created_at` and `updated_at` timestamps for audit trail

**API Design:**
- RESTful endpoints following standard conventions
- Server-side pagination to handle large datasets efficiently
- Parameterized queries to prevent SQL injection
- Validation layer separate from routes for reusability
- Single query for count + data fetch could be optimized with window functions

**Tradeoffs:**
- Used native pg driver instead of ORM (Prisma/TypeORM) for simplicity and control
- No authentication/authorization (out of scope)
- No soft deletes (incidents are permanent records)

### Frontend

**Component Structure:**
- Page-based routing (List, Detail, Create)
- Shared API service module
- Minimal component abstraction (no separate Table/Form components)

**UX Features:**
- Debounced search (500ms) to reduce API calls
- Loading states for all async operations
- Error handling with user-friendly messages
- Click-to-sort table headers with visual indicators
- Responsive design with flexbox/grid

**Tradeoffs:**
- No state management library (React state sufficient for this scale)
- No UI component library (custom CSS for full control)
- No form validation library (native HTML5 validation)
- No optimistic updates (simpler error handling)

### Performance Considerations

- Database indexes on filter columns
- Server-side pagination (only fetch needed rows)
- Debounced search input
- Efficient SQL queries with proper WHERE clauses

## Improvements with More Time

### Backend
1. **Caching** - Redis for frequently accessed incidents
2. **Rate limiting** - Prevent API abuse
3. **Logging** - Structured logging with Winston/Pino
4. **Testing** - Unit tests for validation, integration tests for APIs
5. **Database migrations** - Use a migration tool (node-pg-migrate)
6. **API versioning** - `/api/v1/incidents`
7. **Pagination cursor** - Cursor-based pagination for better performance
8. **Full-text search** - PostgreSQL full-text search for better search UX
9. **Audit logs** - Track all changes to incidents
10. **WebSocket** - Real-time updates for collaborative editing

### Frontend
1. **Testing** - Vitest + React Testing Library
2. **Error boundaries** - Graceful error handling
3. **Accessibility** - ARIA labels, keyboard navigation
4. **Advanced filtering** - Date range picker, multi-select filters
5. **Bulk operations** - Select multiple incidents for batch updates
6. **Export functionality** - CSV/JSON export
7. **Dark mode** - Theme toggle
8. **Virtualized table** - For better performance with large datasets
9. **Optimistic updates** - Immediate UI feedback
10. **Form validation** - Client-side validation with better error messages

### DevOps
1. **Docker** - Containerize backend and frontend
2. **CI/CD** - GitHub Actions for automated testing and deployment
3. **Environment configs** - Separate dev/staging/prod configs
4. **Monitoring** - Application performance monitoring
5. **Database backups** - Automated backup strategy

## Project Structure

```
incident-tracker/
├── backend/
│   ├── src/
│   │   ├── db.js           # Database connection and initialization
│   │   ├── routes.js       # API route handlers
│   │   ├── validation.js   # Input validation
│   │   ├── server.js       # Express app setup
│   │   └── seed.js         # Database seeding script
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── IncidentList.jsx
│   │   │   ├── IncidentDetail.jsx
│   │   │   └── CreateIncident.jsx
│   │   ├── api.js          # API service layer
│   │   ├── App.jsx         # Main app with routing
│   │   ├── App.css         # Global styles
│   │   └── main.jsx        # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## License

MIT
