import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  FaArrowLeft,
  FaShoppingBag,
  FaCheckCircle,
  FaTruck,
  FaShieldAlt,
  FaHeart,
} from "react-icons/fa";
import api from "../api/axios";
import "../styles/product-details.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const { addToCart } = useCart();
  const getProduct = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const res = await api.get(`/api/products/${id}`);

      setProduct(res.data.product);
    } catch (error) {
      console.log("Error getting product:", error);
      setErrorMessage("Product not found or failed to load.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, [id]);

  const increaseQuantity = () => {
    if (!product) return;

    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
  if (!product) return;

  addToCart(product, quantity);

  alert("Product added to cart!");
};

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="details-loading">
          Loading product details...
        </div>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="product-details-page">
        <div className="details-error">
          <h2>Oops!</h2>
          <p>{errorMessage}</p>
          <Link to="/products">Back to Shop</Link>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="product-details-page">
      <section className="product-details-hero">
        <div className="details-glow details-glow-one"></div>
        <div className="details-glow details-glow-two"></div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <Link to="/products" className="back-link">
            <FaArrowLeft />
            Back to Shop
          </Link>

          <div className="details-grid">
            <div className="details-image-wrap">
              <img
                src={product.image_url}
                alt={product.name}
                className="details-image"
              />

              {product.stock <= 0 && (
                <span className="details-stock-badge">Out of Stock</span>
              )}
            </div>

            <div className="details-content">
              <span className="details-category">{product.category}</span>

              <h1>{product.name}</h1>

              <p className="details-description">
                {product.description}
              </p>

              <div className="details-price-row">
                <h2>${Number(product.price).toFixed(2)}</h2>

                <span
                  className={
                    product.stock > 0
                      ? "details-stock available"
                      : "details-stock unavailable"
                  }
                >
                  <FaCheckCircle />
                  {product.stock > 0
                    ? `${product.stock} in stock`
                    : "Out of stock"}
                </span>
              </div>

              <div className="details-meta">
                <div>
                  <span>Size</span>
                  <strong>{product.size || "N/A"}</strong>
                </div>

                <div>
                  <span>Color</span>
                  <strong>{product.color || "N/A"}</strong>
                </div>

                <div>
                  <span>Category</span>
                  <strong>{product.category || "N/A"}</strong>
                </div>
              </div>

              <div className="quantity-section">
                <p>Quantity</p>

                <div className="quantity-control">
                  <button onClick={decreaseQuantity}>-</button>
                  <span>{quantity}</span>
                  <button onClick={increaseQuantity}>+</button>
                </div>
              </div>

              <div className="details-actions">
                <button
                  className="add-cart-btn"
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                >
                  <FaShoppingBag />
                  Add to Cart
                </button>

                <button className="wishlist-btn">
                  <FaHeart />
                </button>
              </div>

              <div className="details-benefits">
                <div>
                  <FaTruck />
                  <span>Fast shopping flow</span>
                </div>

                <div>
                  <FaShieldAlt />
                  <span>Secure order process</span>
                </div>

                <div>
                  <FaCheckCircle />
                  <span>Modern Closetly style</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetails;