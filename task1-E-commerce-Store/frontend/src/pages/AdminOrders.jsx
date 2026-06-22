import { useEffect, useState } from "react";
import api from "../api/axios";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem("token");

  const getOrders = async () => {
    try {
      const res = await api.get("/api/admin/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOrders(res.data.orders || []);
    } catch (error) {
      console.log("Get admin orders error:", error);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    try {
      await api.put(
        `/api/admin/orders/${orderId}/status`,
        { status },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      getOrders();
    } catch (error) {
      console.log("Update order status error:", error);
      alert(error.response?.data?.message || "Status update failed");
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <h2>Manage Orders</h2>
        <p>View orders and update their statuses.</p>
      </div>

      <div className="admin-table-card">
        <h3>Orders List</h3>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>User</th>
                <th>Total</th>
                <th>Items</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id.slice(0, 8)}</td>

                  <td>
                    <strong>{order.users?.name || "Unknown"}</strong>
                    <br />
                    <span>{order.users?.email}</span>
                  </td>

                  <td>${Number(order.total_price).toFixed(2)}</td>

                  <td>{order.order_items?.length || 0}</td>

                  <td>
                    <strong>Cash on Delivery</strong>
                    <br />
                    <span>{order.payment_status || "pending"}</span>
                  </td>

                  <td>
                    <select
                      className="admin-status-select"
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value)
                      }
                    >
                      <option value="pending">pending</option>
                      <option value="processing">processing</option>
                      <option value="shipped">shipped</option>
                      <option value="delivered">delivered</option>
                      <option value="cancelled">cancelled</option>
                    </select>
                  </td>

                  <td>{new Date(order.created_at).toLocaleDateString()}</td>
                </tr>
              ))}

              {orders.length === 0 && (
                <tr>
                  <td colSpan="7">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminOrders;