import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import {
  FaBox,
  FaClipboardList,
  FaUsers,
  FaTachometerAlt,
  FaHome,
  FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import "../styles/admin.css";

function AdminLayout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const adminLinks = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: <FaTachometerAlt />,
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: <FaBox />,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: <FaClipboardList />,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: <FaUsers />,
    },
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-brand">
          <div>C</div>
          <span>Closetly Admin</span>
        </Link>

        <nav className="admin-nav">
          {adminLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/admin"}
              className={({ isActive }) =>
                isActive ? "admin-nav-link active" : "admin-nav-link"
              }
            >
              {link.icon}
              <span>{link.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-nav-link">
            <FaHome />
            <span>Storefront</span>
          </Link>

          <button onClick={handleLogout} className="admin-logout-btn">
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1>Admin Panel</h1>
            <p>Manage Closetly store data.</p>
          </div>

          <div className="admin-user-pill">
            {user?.name || "Admin"}
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;