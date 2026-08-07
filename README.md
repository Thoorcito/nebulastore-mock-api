# Nebulastore — Mock API

Local REST API serving filament, machine and order data for the [Nebulastore frontend](https://github.com/Thoorcito/nebulastore-frontend). Built with Express to provide a realistic asynchronous data source during development, including endpoints that deliberately fail.

## Overview

The API exposes three domain collections and mirrors the type contracts defined on the frontend: field names and enum values match the TypeScript interfaces exactly, so responses map directly onto `Filament`, `Machine` and `Order` without transformation.

Data lives in memory. Orders created through `POST` persist for as long as the process runs and reset on restart.

## Endpoints

Base URL: `http://localhost:3000/api/v1`

| Method | Route | Response |
| --- | --- | --- |
| GET | `/filaments` | Filament catalog |
| GET | `/machines` | Machines with their print volume |
| GET | `/orders` | Registered orders |
| POST | `/orders` | Creates an order, returns it with a generated id and `PENDING` status |

### Error endpoints

Every route has an `-error` counterpart returning a simulated `500`:

```
GET  /api/v1/filaments-error
GET  /api/v1/machines-error
GET  /api/v1/orders-error
POST /api/v1/orders-error
```

These exist so the client can be tested against a server that responds with a failure status — distinct from the case where the server is unreachable and `fetch` rejects outright.

## Data shapes

```js
// Filament
{
  id: 'filament-1',
  name: 'PLA Galaxy Black',
  color: 'Negro',
  material: 'PLA',
  pricePerKg: 18990,
  stockStatus: 'IN_STOCK'      // IN_STOCK | LOW_STOCK | OUT_OF_STOCK
}

// Machine
{
  id: 'machine-1',
  name: 'Nebula One',
  status: 'AVAILABLE',          // AVAILABLE | BUSY | MAINTENANCE
  printVolume: { maxX: 220, maxY: 220, maxZ: 250 }
}

// Order
{
  id: 'order-1',
  customerName: 'Camila Rojas',
  filamentId: 'filament-1',
  machineId: 'machine-1',
  dimensions: { x: 80, y: 60, z: 45 },
  quantity: 2,
  status: 'CONFIRMED'           // PENDING | CONFIRMED | PRINTING | COMPLETED | CANCELLED
}
```

The `printVolume` field is what the frontend validates submitted dimensions against.

## Installation and usage

```bash
npm install
node server.js
```

The server starts on `http://localhost:3000`.

## Notes

`cors` is enabled so the frontend can call the API from a different port. Without it the browser blocks the request as a cross-origin violation, even though the server is running correctly.

The `POST /orders` handler assigns `status: 'PENDING'` after spreading the request body, so the client cannot override the order state.

## Tech stack

- Node.js
- Express 5
- cors
- ES modules
