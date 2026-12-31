# RIKO Labs Frontend — Backend Integration Guide

React + Vite frontend for **RIKO Labs and Research Private Limited**, containing the public customer website and the **Medical Representative (MR) Portal**.

All backend communication is isolated behind a single API adapter (`src/api/client.js` and `src/api/mrService.js`) so the Javalin + PostgreSQL + Redis backend can be connected without modifying UI components.

---

## 1. Switching From Mock Mode to Live Javalin APIs

By default, the MR Portal runs against in-memory mock fixtures (`src/api/mockDb.js`). To point it at the live Javalin backend (same-origin behind Nginx):

```env
# .env.local
VITE_USE_MOCK=false
VITE_API_BASE_URL=/api
```

Run locally:

```bash
npm install
npm run dev
```

---

## 2. Session, Security & Error Contract

Implemented in `src/api/client.js`:

- **Cookie-based sessions:** Every `fetch` call sends `credentials: 'include'`. The backend should issue an `HttpOnly`, `Secure`, `SameSite` session cookie and validate it on every protected route. No tokens are stored in `localStorage` or `sessionStorage`.
- **Idempotency:** `POST /api/mr/visits` and `POST /api/mr/activities` send both an `X-Request-Id` header and `requestUuid` in the JSON body. The frontend reuses the same `requestUuid` when the user manually retries after a timeout/network error.
- **Expected error JSON envelope:**
  ```json
  {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable error message",
    "fieldErrors": { "gstin": "Invalid GSTIN format" }
  }
  ```
- **HTTP status handling:**
  - `401 Unauthorized` — clears local user state and redirects to MR Sign In (never auto-replays writes).
  - `403 Forbidden` — displays permission error without crashing.
  - `409 Conflict` — surfaces conflict message (e.g., duplicate mobile/email).
  - `503` / timeout (`15s`) — preserves unsent form state in memory for manual retry.

---

## 3. Authentication Endpoints (`authApi`)

| Method | Path | Request Body | Expected Response |
| --- | --- | --- | --- |
| `GET` | `/api/auth/session` | — | `{ "authenticated": true, "user": User }` or `{ "authenticated": false, "user": null }` |
| `POST` | `/api/auth/login` | `{ "identifier": string, "password": string }` | `{ "authenticated": true, "user": User }` |
| `POST` | `/api/auth/logout` | — | `{ "success": true }` + `Set-Cookie` clearing session |

### `User` Object Shape

```json
{
  "id": "mr-104",
  "employeeId": "RIKO-WB-104",
  "role": "MR",
  "capabilities": [],
  "name": "Subhajit Chatterjee",
  "mobile": "9830011223",
  "email": "subhajit.mr@rikolabsandresearch.in",
  "qualification": "B.Pharm",
  "dob": "1994-06-15",
  "gender": "Male",
  "territory": "Paschim Medinipur & Kharagpur",
  "photoUrl": null,
  "active": true,
  "verified": true
}
```

> Accounts with `active: false` or `verified: false` are blocked at login with a status-specific message.

---

## 4. MR Panel Endpoints (`mrApi`)

All `/api/mr/*` routes must scope records to the authenticated MR from the session cookie (never trust client-supplied MR IDs).

### Dashboard

- **`GET /api/mr/dashboard?period=today|week|month`**
  ```json
  {
    "period": "today",
    "visitCount": 2,
    "salesTotal": 14500,
    "collectionsTotal": 9200,
    "doctorCount": 3,
    "shopCount": 3,
    "recentVisits": [ /* Visit[] */ ],
    "recentActivities": [ /* Activity[] */ ]
  }
  ```

### Doctors (No Patient Records)

- **`GET /api/mr/doctors?search=<query>`** → `{ "items": Doctor[] }`
- **`POST /api/mr/doctors`**
  - Body: `{ "name": string, "qualification": string, "area": string, "specialty": string }`
  - Returns: created `Doctor`
- **`PUT /api/mr/doctors/:id`**
  - Body: `{ "name": string, "qualification": string, "area": string, "specialty": string }`
  - Returns: updated `Doctor` (backend verifies ownership)

### Medical Shops

- **`GET /api/mr/shops?search=<query>`** → `{ "items": Shop[] }`
- **`POST /api/mr/shops`**
  - Body: `{ "name": string, "location": string, "gstin": string }` (`gstin` optional; uppercase 15-char Indian GSTIN when provided)
  - Returns: created `Shop`
- **`PUT /api/mr/shops/:id`**
  - Body: `{ "name": string, "location": string, "gstin": string }`
  - Returns: updated `Shop` (backend verifies ownership)

### Visits

- **`POST /api/mr/visits`** *(Header: `X-Request-Id: <requestUuid>`)*
  - Body:
    ```json
    {
      "entityType": "DOCTOR",
      "entityId": "doc-1",
      "visitDate": "2026-12-31",
      "note": "Optional visit note",
      "requestUuid": "uuid-v4"
    }
    ```
  - Rules: `entityType` is `"DOCTOR"` or `"SHOP"`, exactly one valid owned/permitted `entityId` is required, and `requestUuid` must be deduplicated server-side.
- **`GET /api/mr/visits?fromDate=YYYY-MM-DD&toDate=YYYY-MM-DD&page=1&pageSize=6`**
  - Returns: `{ "items": Visit[], "total": number, "page": number, "totalPages": number }`
  - Each `Visit` includes: `id`, `entityType`, `entityId`, `entityName`, `entitySub`, `visitDate`, `note`, `createdAt` (ISO timestamp).

### Field-Reported Sales & Collections

*(Separate from official GST invoices / invoice payments.)*

- **`POST /api/mr/activities`** *(Header: `X-Request-Id: <requestUuid>`)*
  - Body:
    ```json
    {
      "type": "SALE",
      "activityDate": "2026-12-31",
      "amount": 14500,
      "entityType": "SHOP",
      "entityId": "shop-1",
      "note": "Optional note",
      "requestUuid": "uuid-v4"
    }
    ```
  - Rules: `type` is `"SALE"` or `"COLLECTION"`, `amount > 0`, `entityType`/`entityId` are optional (`null` when unlinked), and `requestUuid` must be deduplicated server-side.
- **`GET /api/mr/activities?type=SALE|COLLECTION&fromDate=YYYY-MM-DD&toDate=YYYY-MM-DD&page=1&pageSize=6`**
  - Returns: `{ "items": Activity[], "total": number, "page": number, "totalPages": number }`
  - Each `Activity` includes: `id`, `type`, `activityDate`, `amount`, `entityType`, `entityId`, `entityName`, `note`, `createdAt` (ISO timestamp).

### Profile

- **`GET /api/mr/profile`** → returns the authenticated MR's `User` object.

---

## 5. Pending Modules (Not Yet Built in Frontend)

Per `RIKO_Frontend_Flow_Specification.pdf`, the following workspaces are still to be added once backend contracts are confirmed:

- `SUPER_ADMIN` / `ADMIN` management screens (admin list, MR onboarding/verification, `CREATE_MR` permission toggle, account activation/deactivation).
- Capability-gated Inventory, Retail/Wholesale GST Billing & Payments, and Reporting workspaces.
