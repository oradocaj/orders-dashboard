Orders Dashboard – API Contract
Mock REST API for the practice dashboard (served by MSW). Base path: /api. All responses are JSON, dates are ISO 8601 UTC strings, money is an integer in cents.
Conventions
• Pagination: page (1-based) and pageSize (default 25, max 100). Lists return { data, page, pageSize, total }.
• Sorting: sort=field ascending or sort=-field descending (e.g. sort=-date).
• Filtering: status, category (repeatable or comma-separated), q (matches order ID or customer name), from and to (date range).
• URL state: the same params live in the browser URL, so links and the back button work.
• Errors: every error uses one shape (below). Validation errors list per-field messages so the UI can show them next to inputs.
Endpoints
GET /api/metrics/summary
Query: from, to, category, status. Powers the KPI cards.
{ "revenue": 123456700, "orders": 8421, "avgOrderValue": 14660, "refundRate": 0.032,
  "previousPeriod": { "revenue": 118000000, "orders": 8100 } }
GET /api/metrics/revenue
Query: from, to, interval=day|week|month. Powers the line chart.
{ "interval": "day", "points": [ { "date": "2026-11-01", "revenue": 4210000, "orders": 291 } ] }
GET /api/metrics/by-category
Query: from, to. Powers the bar chart.
{ "data": [ { "category": "Electronics", "orders": 2310, "revenue": 51200000 } ] }
GET /api/orders
Query: page, pageSize, sort, status, category, q, from, to. Returns list rows only (no line items), keeping responses small.
{ "data": [ { "id": "101", "customerName": "Ana Horvat", "createdAt": "2026-11-01T09:14:00Z",
    "category": "Electronics", "status": "shipped", "total": 12900 } ],
  "page": 1, "pageSize": 25, "total": 13075 }
GET /api/orders/:id
Full order for the detail drawer: customer, items, totals and status history.
{ "id": "101", "status": "shipped", "createdAt": "2026-11-01T09:14:00Z",
  "customer": { "name": "Ana Horvat", "email": "ana@example.com" },
  "shippingAddress": "Ulica 1, 21000 Split, HR",
  "items": [ { "sku": "A-1", "name": "Item A", "quantity": 2, "unitPrice": 4500 } ],
  "total": 12900,
  "history": [ { "status": "placed", "at": "2026-11-01T09:14:00Z" }, { "status": "shipped", "at": "2026-11-02T10:00:00Z" } ] }
PATCH /api/orders/:id
Body: { "status": "shipped" }. Used later for an optimistic-update exercise with TanStack Query.
Error shape
{ "error": { "code": "VALIDATION_ERROR", "message": "Invalid request",
  "fields": { "pageSize": "Must be between 1 and 100" } } }
Status codes: 400 validation, 404 unknown order, 500 unexpected (simulate occasionally in MSW to test error states).
TypeScript types
export type OrderStatus = 'placed' | 'paid' | 'shipped' | 'delivered' | 'refunded';

export interface Paginated<T> { data: T[]; page: number; pageSize: number; total: number }

export interface OrderRow {
  id: string; customerName: string; createdAt: string;
  category: string; status: OrderStatus; total: number;
}

export interface OrderItem { sku: string; name: string; quantity: number; unitPrice: number }

export interface OrderDetail {
  id: string; status: OrderStatus; createdAt: string;
  customer: { name: string; email: string };
  shippingAddress: string; items: OrderItem[]; total: number;
  history: { status: OrderStatus; at: string }[];
}

export interface ApiError {
  error: { code: string; message: string; fields?: Record<string, string> };
}
Mock data plan
• Generate about 13,000 orders with @faker-js/faker using a fixed seed, so results are repeatable.
• Spread dates over the last 12 months, with 6-8 categories and the 5 statuses above.
• Implement filtering, sorting and pagination inside the MSW handlers, so the frontend behaves as it would with a real backend.
• Add a small random delay (200-600 ms) to see loading states.
