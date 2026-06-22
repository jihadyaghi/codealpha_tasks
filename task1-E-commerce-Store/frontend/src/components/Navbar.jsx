import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import {
  FaShoppingBag,
  FaUser,
  FaBars,
  FaTimes,
  FaSearch,
  FaSignOutAlt,
  FaUserShield,
} from "react-icons/fa";
import "../styles/navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const { cartCount } = useCart();
  const { user, logout } = useAuth();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/products" },
    { name: "Orders", path: "/orders" },
    { name: "About", path: "/about" },
  ];

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50">
      <nav className="navbar-glass">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold text-xl logo-bounce">
                C
              </div>

              <div className="leading-tight">
                <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
                  Closetly
                </h1>
                <p className="text-xs tracking-[0.25em] uppercase text-gray-500 -mt-1">
                  Fashion
                </p>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-9">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    isActive ? "nav-link nav-link-active" : "nav-link"
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-5">
              <button className="nav-icon-btn" aria-label="Search">
                <FaSearch />
              </button>

              <Link to="/cart" className="nav-icon-btn relative" aria-label="Cart">
                <FaShoppingBag />
                <span className="cart-badge">{cartCount}</span>
              </Link>

              {user ? (
                <div className="nav-auth-box">
                  <span className="nav-user-name" title={user.name}>
                    Hi, {user.name}
                  </span>

                  {user.role === "admin" && (
                    <Link to="/admin" className="admin-nav-btn">
                      <FaUserShield className="text-sm" />
                      <span>Admin</span>
                    </Link>
                  )}

                  <button onClick={handleLogout} className="logout-btn">
                    <FaSignOutAlt className="text-sm" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <Link to="/login" className="login-btn">
                  <FaUser className="text-sm" />
                  <span>Login</span>
                </Link>
              )}
            </div>

            {/* Mobile Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden mobile-menu-btn"
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isOpen ? "mobile-menu-open" : ""}`}>
          <div className="px-6 py-5 space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive ? "mobile-link mobile-link-active" : "mobile-link"
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="pt-4 border-t border-gray-200 flex flex-col gap-3">
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="mobile-action-link"
              >
                <FaShoppingBag />
                <span>Cart</span>
                <span className="ml-auto bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              </Link>

              {user ? (
                <>
                  <div className="mobile-user-box">
                    <FaUser />
                    <span>Hi, {user.name}</span>
                  </div>

                  {user.role === "admin" && (
                    <Link
                      to="/admin"
                      onClick={() => setIsOpen(false)}
                      className="mobile-admin-btn"
                    >
                      <FaUserShield />
                      <span>Admin Dashboard</span>
                    </Link>
                  )}

                  <button onClick={handleLogout} className="mobile-logout-btn">
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="mobile-login-btn"
                >
                  <FaUser />
                  <span>Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
