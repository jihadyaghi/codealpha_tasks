import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaShippingFast, FaLock, FaStar } from "react-icons/fa";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import "../styles/home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const getProducts = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const res = await api.get("/api/products");

      setProducts(res.data.products || []);
    } catch (error) {
      console.log("Error getting products:", error);
      setErrorMessage("Failed to load products. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const featuredProducts = products.slice(0, 8);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-circle hero-bg-one"></div>
        <div className="hero-bg-circle hero-bg-two"></div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="hero-content">
            <span className="hero-badge">New Season Collection</span>

            <h1>
              Build your closet with style that feels like you.
            </h1>

            <p>
              Discover modern fashion pieces for everyday confidence. Closetly
              brings simple, clean, and stylish outfits into one smooth shopping
              experience.
            </p>

            <div className="hero-actions">
              <Link to="/products" className="hero-primary-btn">
                Shop Collection
                <FaArrowRight />
              </Link>

              <Link to="/about" className="hero-secondary-btn">
                Learn More
              </Link>
            </div>

            <div className="hero-stats">
              <div>
                <h3>50+</h3>
                <p>Fashion Items</p>
              </div>

              <div>
                <h3>24/7</h3>
                <p>Online Store</p>
              </div>

              <div>
                <h3>100%</h3>
                <p>Modern Style</p>
              </div>
            </div>
          </div>

          <div className="hero-image-area">
            <div className="hero-image-card main-card">
              <img
                src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=900&auto=format&fit=crop"
                alt="Fashion model"
              />
            </div>

            <div className="floating-card floating-card-top">
              <p>New Drop</p>
              <h4>Streetwear</h4>
            </div>

            <div className="floating-card floating-card-bottom">
              <p>Starting from</p>
              <h4>$18.00</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits-section">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="benefit-card">
            <FaShippingFast />
            <div>
              <h3>Fast Shopping Flow</h3>
              <p>Browse, add to cart, and checkout with a smooth experience.</p>
            </div>
          </div>

          <div className="benefit-card">
            <FaLock />
            <div>
              <h3>Secure Account</h3>
              <p>Login and orders are protected with backend authentication.</p>
            </div>
          </div>

          <div className="benefit-card">
            <FaStar />
            <div>
              <h3>Modern Selection</h3>
              <p>Curated clothing pieces for simple and confident outfits.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="section-heading">
            <span>Explore</span>
            <h2>Shop by Category</h2>
            <p>Find your next favorite piece by browsing Closetly categories.</p>
          </div>

          <div className="category-grid">
            <Link to="/products" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1556821840-3a63f95609a7"
                alt="Hoodies"
              />
              <div>
                <h3>Hoodies</h3>
                <p>Comfort meets street style</p>
              </div>
            </Link>

            <Link to="/products" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
                alt="T-Shirts"
              />
              <div>
                <h3>T-Shirts</h3>
                <p>Clean everyday basics</p>
              </div>
            </Link>

            <Link to="/products" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1543076447-215ad9ba6923"
                alt="Jackets"
              />
              <div>
                <h3>Jackets</h3>
                <p>Layer your outfit better</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="products-section">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="section-heading flex-heading">
            <div>
              <span>Featured</span>
              <h2>Latest Products</h2>
              <p>Fresh styles added to your Closetly collection.</p>
            </div>

            <Link to="/products" className="view-all-link">
              View All
              <FaArrowRight />
            </Link>
          </div>

          {loading && (
            <div className="products-message">
              Loading products...
            </div>
          )}

          {errorMessage && !loading && (
            <div className="products-error">
              {errorMessage}
            </div>
          )}

          {!loading && !errorMessage && featuredProducts.length === 0 && (
            <div className="products-message">
              No products available yet.
            </div>
          )}

          {!loading && !errorMessage && featuredProducts.length > 0 && (
            <div className="products-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;