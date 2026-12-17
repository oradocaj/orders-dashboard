import { useState, useEffect } from "react";
import "./App.css";
import type { Paginated, OrderRow } from "./types";

function App() {
  const [ordersPage, setOrdersPage] = useState<Paginated<OrderRow> | null>(
    null,
  );

  useEffect(() => {
    let active = true;
    const fetchOrdersPageData = async () => {
      try {
        const response = await fetch("/api/orders");

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const ordersPageData: Paginated<OrderRow> = await response.json();

        if (active) {
          setOrdersPage(ordersPageData);
        }
      } catch (error) {
        if (active) {
          console.error("Failed to fetch orders:", error);
        }
      }
    };
    fetchOrdersPageData();

    return () => {
      active = false;
    };
  }, []);

  const renderOrders = (order: OrderRow) => {
    return (
      <div key={order.id}>
        <p>{order.customerName}</p>
      </div>
    );
  };

  return (
    <div>
      <h1>Hello world!</h1>
      <div>
        {ordersPage?.data?.map((order: OrderRow) => renderOrders(order))}
      </div>
    </div>
  );
}

export default App;
