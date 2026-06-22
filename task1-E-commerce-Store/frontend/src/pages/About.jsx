import {
  FaShoppingBag,
  FaHeart,
  FaTruck,
  FaShieldAlt,
  FaUsers,
  FaLeaf,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "../styles/about.css";

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-glow about-glow-one"></div>
        <div className="about-glow about-glow-two"></div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="about-hero-grid">
            <div className="about-hero-content">
              <span className="about-badge">About Closetly</span>

              <h1>Fashion made simple, modern, and personal.</h1>

              <p>
                Closetly is a clean and modern clothing store designed to help
                users discover stylish pieces, build outfits, and enjoy a smooth
                shopping experience from browsing to checkout.
              </p>

              <div className="about-hero-actions">
                <Link to="/products" className="about-primary-btn">
                  Shop Collection
                  <FaArrowRight />
                </Link>

                <Link to="/register" className="about-secondary-btn">
                  Join Closetly
                </Link>
              </div>
            </div>

            <div className="about-hero-card">
              <div className="about-card-icon">
                <FaShoppingBag />
              </div>

              <h2>Closetly</h2>
              <p>
                A full-stack e-commerce experience built with React, Node.js,
                Express, and Supabase.
              </p>

              <div className="about-stats-mini">
                <div>
                  <strong>Modern</strong>
                  <span>UI Design</span>
                </div>

                <div>
                  <strong>Secure</strong>
                  <span>Auth Flow</span>
                </div>

                <div>
                  <strong>Fast</strong>
                  <span>Shopping</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="about-section-heading">
            <span>Our Story</span>
            <h2>Built for everyday style.</h2>
            <p>
              Closetly focuses on a simple idea: online shopping should feel
              clean, fast, and enjoyable. Every page is designed to guide users
              naturally from product discovery to order placement.
            </p>
          </div>

          <div className="about-story-grid">
            <div className="about-story-box">
              <h3>What is Closetly?</h3>
              <p>
                Closetly is a clothing e-commerce platform where customers can
                browse products, view product details, add items to cart,
                checkout, and track their orders.
              </p>
            </div>

            <div className="about-story-box">
              <h3>Why we built it?</h3>
              <p>
                The goal is to create a professional full-stack project that
                shows real e-commerce logic, clean UI, authentication, cart
                management, and order handling.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="about-section-heading">
            <span>Our Values</span>
            <h2>What makes Closetly special?</h2>
            <p>
              The project is built around good user experience, clear structure,
              and practical real-world e-commerce features.
            </p>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <FaHeart />
              <h3>Clean Experience</h3>
              <p>
                A smooth interface that makes shopping simple and enjoyable.
              </p>
            </div>

            <div className="value-card">
              <FaTruck />
              <h3>Easy Checkout</h3>
              <p>
                Users can move from cart to checkout with a clear order flow.
              </p>
            </div>

            <div className="value-card">
              <FaShieldAlt />
              <h3>Secure Accounts</h3>
              <p>
                Authentication with JWT helps users manage orders safely.
              </p>
            </div>

            <div className="value-card">
              <FaUsers />
              <h3>User Focused</h3>
              <p>
                Every feature is designed around how customers actually shop.
              </p>
            </div>

            <div className="value-card">
              <FaLeaf />
              <h3>Modern Design</h3>
              <p>
                Minimal visuals, premium spacing, and responsive layouts.
              </p>
            </div>

            <div className="value-card">
              <FaStar />
              <h3>Project Quality</h3>
              <p>
                Built with reusable components and organized backend structure.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-tech">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="about-tech-card">
            <div>
              <span className="about-badge dark">Tech Stack</span>
              <h2>Powered by modern full-stack tools.</h2>
              <p>
                Closetly uses React for the frontend, Node.js and Express for
                the backend API, and Supabase PostgreSQL for storing users,
                products, orders, and order items.
              </p>
            </div>

            <div className="tech-tags">
              <span>React</span>
              <span>Tailwind CSS</span>
              <span>Node.js</span>
              <span>Express</span>
              <span>Supabase</span>
              <span>PostgreSQL</span>
              <span>JWT</span>
              <span>bcrypt</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="about-cta-box">
            <h2>Ready to explore Closetly?</h2>
            <p>
              Start browsing the collection and discover pieces that match your
              everyday style.
            </p>

            <Link to="/products">
              Start Shopping
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;