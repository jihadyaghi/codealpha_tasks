import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import{
    FaBoxOpen,
    FaShoppingBag,
    FaCalendarAlt,
    FaDollarSign,
    FaArrowRight,
    FaMoneyBillWave
} from "react-icons/fa";
import api from "../api/axios";
import "../styles/orders.css";
function Orders(){
    const [orders, setOrders] = useState([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const getOrders = async ()=> {
        try{
            setLoading(true);
            setErrorMessage("");
            const token = localStorage.getItem("token");
            if (!token){
                setIsLoggedIn(false);
                setOrders([]);
                return;
            }
            setIsLoggedIn(true);
            const res = await api.get("/api/orders/my-orders", {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });
            setOrders(res.data.orders || []);
        }
        catch (error){
            setErrorMessage("Failed to load your orders. Please try again.");
        }
        finally{
            setLoading(false);
        }
    };
    useEffect(()=>{
        getOrders();
    }, []);
    const getStatusClass = (status)=>{
        if (status === "pending") return "status-pending";
        if (status === "processing") return "status-processing";
        if (status === "shipped") return "status-shipped";
        if (status === "delivered") return "status-delivered";
        if (status === "cancelled") return "status-cancelled";
        return "status-pending";
    };
    return(
        <div className="orders-page">
            <section className="orders-hero">
                <div className="orders-glow orders-glow-one"></div>
                <div className="orders-glow orders-glow-two"></div>
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
                    <span className="orders-badge">My Closetly</span>
                    <h1>Your Orders</h1>
                    <p>Track your purchases, check order status, and review your Closetly shopping history.</p>
                </div>
            </section>
            <section className="orders-content">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="orders-header">
                        <div>
                            <h2>Order History</h2>
                            <p>{orders.length >0 ? `You have ${orders.length} order${orders.length > 1 ? "s" : ""}.`: "Your order history will appear here."}</p>
                        </div>
                        <Link to="/products" className="orders-shop-btn">Continue Shopping <FaArrowRight /></Link>
                    </div>
                    {loading && (
                        <div className="orders-message">Loading your orders...</div>
                    )}
                    {!loading && errorMessage && (
                        <div className="orders-error">{errorMessage}</div>
                    )}
                    {!loading && !errorMessage && !isLoggedIn && (
                        <div className="orders-empty">
                            <div className="orders-empty-icon"><FaBoxOpen /></div>
                            <h3>You are not logged in</h3>
                            <p>Please login to view your orders.</p>
                            <Link to="/login">Login Now</Link>
                        </div>
                    )}
                    {!loading && !errorMessage && isLoggedIn && orders.length === 0 && (
                        <div className="orders-empty">
                            <div className="orders-empty-icon">
                                <FaShoppingBag />
                            </div>
                            <h3>No orders yet</h3>
                            <p>You have not placed any orders yet. start shopping and build your Closetly collection.</p>
                            <Link to="/products">Shop Now</Link>
                        </div>
                    )}
                    {!loading && !errorMessage && orders.length > 0 && (
                        <div className="orders-list">
                            {orders.map((order)=>(
                                <div className="order-card" key={order.id}>
                                    <div className="order-card-top">
                                        <div>
                                            <p className="order-label">Order ID</p>
                                            <h3>#{order.id.slice(0,8)}</h3>
                                        </div>
                                        <span className={`order-status ${getStatusClass(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <div className="order-info-grid">
                                        <div className="order-info-box">
                                            <FaCalendarAlt />
                                            <div>
                                                <p>Date</p>
                                                <h4> {new Date(order.created_at).toLocaleDateString()}</h4>
                                            </div>
                                        </div>
                                        <div className="order-info-box">
                                            <FaDollarSign />
                                            <div>
                                                <p>Total</p>
                                                <h4>${Number(order.total_price).toFixed(2)}</h4>
                                            </div>
                                        </div>
                                        <div className="order-info-box">
                                            <FaShoppingBag />
                                            <div>
                                                <p>Items</p>
                                                <h4>{order.order_items?.length || 0} item  {(order.order_items?.length || 0) !== 1 ? "s" : ""}</h4>
                                            </div>
                                        </div>
                                        <div className="order-info-box">
                                            <FaMoneyBillWave />
                                            <div>
                                                <p>Payment</p>
                                                <h4>{order.payment_method === "cash_on_delivery" ? "Cash on Delivery" : order.payment_method || "Cash on Delivery"}</h4>
                                            </div>
                                        </div>
                                    </div>
                                    {order.order_items && order.order_items.length > 0 && (
                                        <div className="order-items">
                                            {order.order_items.map((item)=>(
                                                <div className="order-item" key={item.id}>
                                                    <div className="order-product-info">
                                                        {item.products?.image_url && (
                                                            <img src={item.products.image_url} alt={item.products.name}/>
                                                        )}
                                                        <div>
                                                            <h4>{item.products?.name || "Product"}</h4>
                                                            <p>
                                                                Quantity: {item.quantity} × $
                                                                 {Number(item.price).toFixed(2)}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <strong>
                                                        ${(Number(item.price) * item.quantity).toFixed(2)}
                                                    </strong>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
export default Orders;