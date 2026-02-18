# Bus Traffic Management System

A RESTful API for managing bus traffic — buses, stations, and routes between them.

## Architecture

### Overview

I went with a layered approach to keep things organized. Express felt like the right choice here — NestJS would've been overkill for this scope.

```
src/
├── index.ts              # Entry point - starts the server
├── app.ts                # Express app setup
├── swagger.ts            # API documentation config
├── types/                # TypeScript interfaces, split by entity
│   ├── index.ts
│   ├── station.ts
│   ├── bus.ts
│   ├── route.ts
│   ├── database.ts
│   └── common.ts
├── controllers/          # Where the business logic lives
│   ├── index.ts
│   ├── bus.controller.ts
│   ├── station.controller.ts
│   └── route.controller.ts
├── routes/               # Thin HTTP handlers, kept minimal on purpose
│   ├── index.ts
│   ├── buses.ts
│   ├── stations.ts
│   └── routes.ts
├── middleware/            # Input validation
│   ├── index.ts
│   └── validation.ts
└── data/
    ├── index.ts
    └── database.ts       # In-memory database + seed data
```

### Design Decisions

1. **Express.js** — Simple, widely adopted, great middleware ecosystem. Didn't need the ceremony of NestJS for a focused REST API like this.

2. **Layered Architecture** — Routes handle HTTP concerns only and delegate to controllers. Controllers contain the business logic. Data layer manages storage. Each layer has one job.
   - **Routes**: Parse params, set status codes, call controllers
   - **Controllers**: Business logic, orchestration
   - **Data**: Storage access with in-memory implementation

3. **In-Memory Database** — Kept it simple with arrays, but the class methods (`getAllBuses`, `createBus`, `routeExists`, etc.) act as a clear interface. Swapping to Postgres or Mongo later would just mean reimplementing those methods — controllers wouldn't need to change.

4. **TypeScript** — Type safety and better IDE experience. I split types into files per entity (`station.ts`, `bus.ts`, `route.ts`) rather than one big types file — easier to find things when DTOs are involved.

5. **Validation Middleware** — Validation runs before the request hits the controller, keeping route handlers clean. Errors are collected and returned all at once so the client sees every issue in a single response.

6. **Swagger/OpenAPI** — Interactive API docs at `/api-docs`. Makes it easy to explore and test endpoints without Postman.

### Entities

- **Station** — Bus stop with a name and geographic coordinates
- **Bus** — Has a model, passenger capacity, and can be assigned to one route
- **Route** — Connects two stations, bidirectional (A-B is the same as B-A)

### Business Rules

- Routes are bidirectional — Station A to B is treated the same as B to A
- No duplicate routes
- A bus can only be on one route at a time
- Buses start unassigned

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

```bash
npm install
```

### Running the Application

```bash
npm start
```

The server starts on port 3000 (or whatever you set `PORT` to).

### Development Mode

```bash
npm run dev
```

### Running Tests

```bash
npm test
```

## API Documentation

Interactive Swagger docs available at: `http://localhost:3000/api-docs`

### Base URL

```
http://localhost:3000/api
```

---

## Endpoints

### Health Check

#### GET /health
Returns server health status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

### Buses

#### GET /api/buses
Get all buses.

**Response (200):**
```json
{
  "data": [
    {
      "id": "bus-1",
      "model": "Mercedes-Benz Citaro",
      "passengersLimit": 45,
      "assignedRouteId": null
    }
  ]
}
```

#### GET /api/buses/:id
Get a bus by ID.

**Response (200):**
```json
{
  "data": {
    "id": "bus-1",
    "model": "Mercedes-Benz Citaro",
    "passengersLimit": 45,
    "assignedRouteId": null
  }
}
```

**Response (404):**
```json
{
  "error": "Bus not found"
}
```

#### POST /api/buses
Create a new bus.

**Request Body:**
```json
{
  "model": "Volvo 7900 Electric",
  "passengersLimit": 50
}
```

**Response (201):**
```json
{
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "model": "Volvo 7900 Electric",
    "passengersLimit": 50,
    "assignedRouteId": null
  },
  "message": "Bus created successfully"
}
```

**Response (400) - Validation Error:**
```json
{
  "error": "Validation failed",
  "details": [
    "passengersLimit: Passengers limit must be a positive integer"
  ]
}
```

#### PUT /api/buses/:id
Update a bus.

**Request Body:**
```json
{
  "model": "Updated Model",
  "passengersLimit": 60
}
```

**Response (200):**
```json
{
  "data": {
    "id": "bus-1",
    "model": "Updated Model",
    "passengersLimit": 60,
    "assignedRouteId": null
  },
  "message": "Bus updated successfully"
}
```

#### DELETE /api/buses/:id
Delete a bus. Won't work if the bus is currently assigned — you need to unassign it first.

**Response (200):**
```json
{
  "message": "Bus deleted successfully"
}
```

**Response (400) - Bus is Assigned:**
```json
{
  "error": "Cannot delete an assigned bus",
  "details": ["Bus is currently assigned to route: route-1. Unassign it first."]
}
```

**Response (404):**
```json
{
  "error": "Bus not found"
}
```

#### POST /api/buses/:id/assign
Assign a bus to a route.

**Request Body:**
```json
{
  "routeId": "route-1"
}
```

**Response (200):**
```json
{
  "data": {
    "id": "bus-1",
    "model": "Mercedes-Benz Citaro",
    "passengersLimit": 45,
    "assignedRouteId": "route-1"
  },
  "message": "Bus assigned to route successfully"
}
```

**Response (400) - Already Assigned:**
```json
{
  "error": "Bus is already assigned to a route",
  "details": ["Bus is currently assigned to route: route-1. Unassign it first."]
}
```

**Response (400) - Route Not Found:**
```json
{
  "error": "Validation failed",
  "details": ["routeId: Route does not exist"]
}
```

#### POST /api/buses/:id/unassign
Unassign a bus from its current route.

**Response (200):**
```json
{
  "data": {
    "id": "bus-1",
    "model": "Mercedes-Benz Citaro",
    "passengersLimit": 45,
    "assignedRouteId": null
  },
  "message": "Bus unassigned from route successfully"
}
```

**Response (400):**
```json
{
  "error": "Bus is not assigned to any route"
}
```

---

### Stations

#### GET /api/stations
Get all stations.

**Response (200):**
```json
{
  "data": [
    {
      "id": "station-1",
      "name": "Central Station",
      "latitude": 40.7128,
      "longitude": -74.006
    }
  ]
}
```

#### GET /api/stations/:id
Get a station by ID.

**Response (200):**
```json
{
  "data": {
    "id": "station-1",
    "name": "Central Station",
    "latitude": 40.7128,
    "longitude": -74.006
  }
}
```

**Response (404):**
```json
{
  "error": "Station not found"
}
```

---

### Routes

#### GET /api/routes
Get all routes. Returns full station objects alongside the IDs so you don't need extra requests.

**Response (200):**
```json
{
  "data": [
    {
      "id": "route-1",
      "stationAId": "station-1",
      "stationBId": "station-2",
      "stationA": {
        "id": "station-1",
        "name": "Central Station",
        "latitude": 40.7128,
        "longitude": -74.006
      },
      "stationB": {
        "id": "station-2",
        "name": "North Terminal",
        "latitude": 40.758,
        "longitude": -73.9855
      }
    }
  ]
}
```

#### GET /api/routes/:id
Get a route by ID, same format with station details included.

**Response (404):**
```json
{
  "error": "Route not found"
}
```

#### POST /api/routes
Create a new route between two stations.

**Request Body:**
```json
{
  "stationAId": "station-6",
  "stationBId": "station-7"
}
```

**Response (201):**
```json
{
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "stationAId": "station-6",
    "stationBId": "station-7",
    "stationA": {
      "id": "station-6",
      "name": "Airport Terminal",
      "latitude": 40.6413,
      "longitude": -73.7781
    },
    "stationB": {
      "id": "station-7",
      "name": "University Campus",
      "latitude": 40.8075,
      "longitude": -73.9626
    }
  },
  "message": "Route created successfully"
}
```

**Response (400) - Duplicate Route:**
```json
{
  "error": "Validation failed",
  "details": ["route: A route between these stations already exists"]
}
```

**Response (400) - Same Station:**
```json
{
  "error": "Validation failed",
  "details": ["stationBId: Station B must be different from Station A"]
}
```

---

## Seed Data

The app comes with predefined data so you can start testing right away:

### Stations (7)
| ID | Name | Latitude | Longitude |
|---|---|---|---|
| station-1 | Central Station | 40.7128 | -74.0060 |
| station-2 | North Terminal | 40.7580 | -73.9855 |
| station-3 | South Hub | 40.6892 | -74.0445 |
| station-4 | East Plaza | 40.7282 | -73.7949 |
| station-5 | West End | 40.7489 | -74.0025 |
| station-6 | Airport Terminal | 40.6413 | -73.7781 |
| station-7 | University Campus | 40.8075 | -73.9626 |

### Routes (10)
| ID | Station A | Station B |
|---|---|---|
| route-1 | Central Station | North Terminal |
| route-2 | Central Station | South Hub |
| route-3 | Central Station | East Plaza |
| route-4 | North Terminal | West End |
| route-5 | North Terminal | University Campus |
| route-6 | South Hub | Airport Terminal |
| route-7 | East Plaza | Airport Terminal |
| route-8 | West End | University Campus |
| route-9 | Central Station | West End |
| route-10 | South Hub | East Plaza |

### Buses (4)
| ID | Model | Passengers Limit | Assigned Route |
|---|---|---|---|
| bus-1 | Mercedes-Benz Citaro | 45 | None |
| bus-2 | Volvo 7900 Electric | 50 | None |
| bus-3 | MAN Lion's City | 40 | None |
| bus-4 | Scania Citywide | 55 | None |

## HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request - validation error or invalid operation |
| 404 | Not Found |
| 500 | Internal Server Error |

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| PORT | 3000 | Server port |
| NODE_ENV | development | Environment mode |
