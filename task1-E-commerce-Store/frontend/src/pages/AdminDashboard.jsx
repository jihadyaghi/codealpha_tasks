import { useEffect, useState } from "react";
import { FaBox, FaClipboardList, FaUsers, FaDollarSign } from "react-icons/fa";
import api from "../api/axios";

function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0,
    revenue: 0,
  });

  const getStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const [productsRes, ordersRes, usersRes] = await Promise.all([
        api.get("/api/admin/products", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        api.get("/api/admin/orders", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        api.get("/api/admin/users", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const orders = ordersRes.data.orders || [];

      const revenue = orders.reduce(
        (total, order) => total + Number(order.total_price),
        0
      );

      setStats({
        products: productsRes.data.count || 0,
        orders: ordersRes.data.count || 0,
        users: usersRes.data.count || 0,
        revenue,
      });
    } catch (error) {
      console.log("Admin stats error:", error);
    }
  };

  useEffect(() => {
    getStats();
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <h2>Dashboard Overview</h2>
        <p>Quick summary of your Closetly store.</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <FaBox />
          <div>
            <span>Products</span>
            <strong>{stats.products}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <FaClipboardList />
          <div>
            <span>Orders</span>
            <strong>{stats.orders}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <FaUsers />
          <div>
            <span>Users</span>
            <strong>{stats.users}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <FaDollarSign />
          <div>
            <span>Revenue</span>
            <strong>${stats.revenue.toFixed(2)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;