import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-glow footer-glow-one"></div>
      <div className="footer-glow footer-glow-two"></div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand footer-fade">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">C</span>
              <div>
                <h2>Closetly</h2>
                <p>Fashion</p>
              </div>
            </Link>

            <p className="footer-description">
              Your style, your closet. Discover modern clothing pieces designed
              for confidence, comfort, and everyday elegance.
            </p>

            <div className="footer-socials">
              <a href="/" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="/" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="/" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="/" aria-label="Pinterest">
                <FaPinterestP />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="footer-column footer-fade footer-delay-1">
            <h3>Shop</h3>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/products">All Products</Link>
              </li>
              <li>
                <Link to="/products">New Arrivals</Link>
              </li>
              <li>
                <Link to="/cart">Cart</Link>
              </li>
            </ul>
          </div>

          {/* Account Links */}
          <div className="footer-column footer-fade footer-delay-2">
            <h3>Account</h3>
            <ul>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
              <li>
                <Link to="/orders">My Orders</Link>
              </li>
              <li>
                <Link to="/checkout">Checkout</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter footer-fade footer-delay-3">
            <h3>Join the Closet</h3>
            <p>
              Get style updates, exclusive drops, and outfit inspiration straight
              to your inbox.
            </p>

            <form
              className="newsletter-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="newsletter-input-wrap">
                <FaEnvelope className="newsletter-icon" />
                <input type="email" placeholder="Enter your email" />
              </div>

              <button type="submit">
                <span>Subscribe</span>
                <FaArrowRight />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Closetly. All rights reserved.
          </p>

          <div className="footer-bottom-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;