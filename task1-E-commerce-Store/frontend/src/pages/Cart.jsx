import { Link } from "react-router-dom";
import {
  FaTrash,
  FaMinus,
  FaPlus,
  FaShoppingBag,
  FaArrowRight,
  FaBoxOpen,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import "../styles/cart.css";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    cartTotal,
  } = useCart();

  return (
    <div className="cart-page">
      <section className="cart-hero">
        <div className="cart-glow cart-glow-one"></div>
        <div className="cart-glow cart-glow-two"></div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <span className="cart-badge-title">Your Closetly Bag</span>
          <h1>Shopping Cart</h1>
          <p>
            Review your selected pieces, update quantities, and continue to
            checkout when you're ready.
          </p>
        </div>
      </section>

      <section className="cart-content">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">
                <FaBoxOpen />
              </div>

              <h2>Your cart is empty</h2>
              <p>
                Looks like you have not added any products yet. Start exploring
                Closetly and build your outfit.
              </p>

              <Link to="/products">
                Start Shopping
                <FaArrowRight />
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                <div className="cart-list-header">
                  <div>
                    <h2>Cart Items</h2>
                    <p>{cartItems.length} product(s) in your cart</p>
                  </div>

                  <button onClick={clearCart} className="clear-cart-btn">
                    Clear Cart
                  </button>
                </div>

                {cartItems.map((item) => (
                  <div className="cart-item" key={item.product_id}>
                    <div className="cart-product">
                      <img src={item.image_url} alt={item.name} />

                      <div>
                        <p className="cart-product-category">
                          {item.category}
                        </p>

                        <h3>{item.name}</h3>

                        <div className="cart-product-meta">
                          <span>Size: {item.size || "N/A"}</span>
                          <span>Color: {item.color || "N/A"}</span>
                        </div>

                        <p className="cart-product-stock">
                          Stock: {item.stock}
                        </p>
                      </div>
                    </div>

                    <div className="cart-quantity">
                      <button onClick={() => decreaseQuantity(item.product_id)}>
                        <FaMinus />
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => increaseQuantity(item.product_id)}>
                        <FaPlus />
                      </button>
                    </div>

                    <div className="cart-price">
                      <p>${Number(item.price).toFixed(2)}</p>
                      <span>
                        Subtotal: $
                        {(Number(item.price) * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    <button
                      className="remove-item-btn"
                      onClick={() => removeFromCart(item.product_id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))}
              </div>

              <aside className="cart-summary">
                <div className="summary-card">
                  <div className="summary-icon">
                    <FaShoppingBag />
                  </div>

                  <h2>Order Summary</h2>

                  <div className="summary-row">
                    <span>Subtotal</span>
                    <strong>${cartTotal.toFixed(2)}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Shipping</span>
                    <strong>Free</strong>
                  </div>

                  <div className="summary-row">
                    <span>Tax</span>
                    <strong>$0.00</strong>
                  </div>

                  <div className="summary-total">
                    <span>Total</span>
                    <strong>${cartTotal.toFixed(2)}</strong>
                  </div>

                  <Link to="/checkout" className="checkout-btn">
                    Proceed to Checkout
                    <FaArrowRight />
                  </Link>

                  <Link to="/products" className="continue-shopping-link">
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

export default Cart;