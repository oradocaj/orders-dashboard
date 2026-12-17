export type OrderStatus =
  "placed" | "paid" | "shipped" | "delivered" | "refunded";

export interface Paginated<T> {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
}

export interface OrderRow {
  id: string;
  customerName: string;
  createdAt: string;
  category: string;
  status: OrderStatus;
  total: number;
}

export interface OrderItem {
  sku: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderDetail {
  id: string;
  status: OrderStatus;
  createdAt: string;
  customer: { name: string; email: string };
  shippingAddress: string;
  items: OrderItem[];
  total: number;
  history: { status: OrderStatus; at: string }[];
}

export interface ApiError {
  error: { code: string; message: string; fields?: Record<string, string> };
}
