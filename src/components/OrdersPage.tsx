import { useEffect, useState } from "react";
import api from "../services/api";
import type { Order } from "../types";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const res = await api.get("/orders");
      setOrders(res.data);
    };
    fetchOrders();
  }, []);

  return (
    <div>
      <h2>Your Orders</h2>
      <ul>
        {orders.map(o => (
          <li key={o.id}>
            {o.product} - ${o.amount} ({new Date(o.orderDate).toLocaleDateString()})
          </li>
        ))}
      </ul>
    </div>
  );
}
