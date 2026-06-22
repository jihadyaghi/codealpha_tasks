import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FaArrowLeft,
  FaArrowRight,
  FaLock,
  FaShoppingBag,
  FaCheckCircle,
  FaBoxOpen,
  FaMoneyBillWave,
} from "react-icons/fa";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import "../styles/checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cartItems, cartTotal, clearCart } = useCart();

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handlePlaceOrder = async () => {
    try {
      setLoading(true);
      setErrorMessage("");
      setSuccessMessage("");

      const token = localStorage.getItem("token");

      if (!user || !token) {
        setErrorMessage("Please login before placing your order.");
        setLoading(false);
        return;
      }

      if (cartItems.length === 0) {
        setErrorMessage("Your cart is empty.");
        setLoading(false);
        return;
      }

      const orderItems = cartItems.map((item) => ({
        product_id: item.product_id,
        quantity: item.quantity,
      }));

      await api.post(
        "/api/orders",
        {
          items: orderItems,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      clearCart();

      setSuccessMessage("Order placed successfully!");

      setTimeout(() => {
        navigate("/orders");
      }, 1200);
    } catch (error) {
      console.log("Place order error:", error);

      setErrorMessage(
        error.response?.data?.message ||
          "Failed to place order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <section className="checkout-hero">
        <div className="checkout-glow checkout-glow-one"></div>
        <div className="checkout-glow checkout-glow-two"></div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <span className="checkout-badge">Secure Checkout</span>
          <h1>Complete Your Order</h1>
          <p>
            Review your selected Closetly pieces and place your order securely.
          </p>
        </div>
      </section>

      <section className="checkout-content">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Link to="/cart" className="checkout-back-link">
            <FaArrowLeft />
            Back to Cart
          </Link>

          {cartItems.length === 0 ? (
            <div className="checkout-empty">
              <div className="checkout-empty-icon">
                <FaBoxOpen />
              </div>

              <h2>Your cart is empty</h2>
              <p>
                You need to add products to your cart before going to checkout.
              </p>

              <Link to="/products">
                Shop Products
                <FaArrowRight />
              </Link>
            </div>
          ) : (
            <div className="checkout-layout">
              <div className="checkout-left">
                <div className="checkout-card">
                  <div className="checkout-card-heading">
                    <FaShoppingBag />
                    <div>
                      <h2>Order Items</h2>
                      <p>Review products before placing your order.</p>
                    </div>
                  </div>

                  <div className="checkout-items">
                    {cartItems.map((item) => (
                      <div className="checkout-item" key={item.product_id}>
                        <img src={item.image_url} alt={item.name} />

                        <div className="checkout-item-info">
                          <p>{item.category}</p>
                          <h3>{item.name}</h3>
                          <span>
                            Size: {item.size || "N/A"} • Color:{" "}
                            {item.color || "N/A"}
                          </span>
                        </div>

                        <div className="checkout-item-price">
                          <strong>
                            ${(Number(item.price) * item.quantity).toFixed(2)}
                          </strong>
                          <span>
                            {item.quantity} × ${Number(item.price).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="checkout-card payment-card">
                  <div className="checkout-card-heading">
                    <FaMoneyBillWave />
                    <div>
                      <h2>Payment Method</h2>
                      <p>This sample store uses Cash on Delivery.</p>
                    </div>
                  </div>

                  <div className="cod-box">
                    <strong>Cash on Delivery</strong>
                    <span>Pay in cash when your order arrives.</span>
                  </div>
                </div>

                <div className="checkout-card checkout-note">
                  <div className="checkout-card-heading">
                    <FaLock />
                    <div>
                      <h2>Order Protection</h2>
                      <p>
                        Your order is calculated and validated by the backend.
                        Product prices and stock are checked again before saving
                        the order.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="checkout-summary">
                <div className="checkout-summary-card">
                  <div className="summary-lock">
                    <FaLock />
                  </div>

                  <h2>Checkout Summary</h2>

                  <div className="checkout-summary-row">
                    <span>Items</span>
                    <strong>{cartItems.length}</strong>
                  </div>

                  <div className="checkout-summary-row">
                    <span>Subtotal</span>
                    <strong>${cartTotal.toFixed(2)}</strong>
                  </div>

                  <div className="checkout-summary-row">
                    <span>Shipping</span>
                    <strong>Free</strong>
                  </div>

                  <div className="checkout-summary-total">
                    <span>Total</span>
                    <strong>${cartTotal.toFixed(2)}</strong>
                  </div>

                  {errorMessage && (
                    <div className="checkout-alert error">
                      {errorMessage}
                    </div>
                  )}

                  {successMessage && (
                    <div className="checkout-alert success">
                      <FaCheckCircle />
                      {successMessage}
                    </div>
                  )}

                  {!user && (
                    <div className="checkout-login-warning">
                      You need to login before placing an order.
                      <Link to="/login"> Login now</Link>
                    </div>
                  )}

                  <button
                    className="place-order-btn"
                    onClick={handlePlaceOrder}
                    disabled={loading}
                  >
                    {loading ? "Placing Order..." : "Place Order"}
                    {!loading && <FaArrowRight />}
                  </button>

                  <Link to="/products" className="checkout-continue-link">
                    Continue Shopping
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Checkout;