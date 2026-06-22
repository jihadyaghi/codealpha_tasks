import { useEffect, useState } from "react";
import api from "../api/axios";

function AdminUsers() {
  const [users, setUsers] = useState([]);

  const token = localStorage.getItem("token");

  const getUsers = async () => {
    try {
      const res = await api.get("/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers(res.data.users || []);
    } catch (error) {
      console.log("Get admin users error:", error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <h2>Manage Users</h2>
        <p>View registered Closetly users.</p>
      </div>

      <div className="admin-table-card">
        <h3>Users List</h3>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span
                      className={
                        user.role === "admin"
                          ? "role-pill admin"
                          : "role-pill user"
                      }
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>{new Date(user.created_at).toLocaleDateString()}</td>
                </tr>
              ))}

              {users.length === 0 && (
                <tr>
                  <td colSpan="4">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminUsers;