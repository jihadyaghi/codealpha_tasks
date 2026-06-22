import { Routes, Route } from 'react-router-dom';
import './App.css';
import NavBar from './components/Navbar';
import Footer from './components/Footer';
import Home from "./pages/Home";
import Shop from './pages/Shop';
import Orders from './pages/Orders';
import ProductDetails from './pages/ProductDetails';
import { CartProvider } from "./context/CartContext";
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import { AuthProvider } from "./context/AuthContext";
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import AdminOrders from './pages/AdminOrders';
import AdminUsers from './pages/AdminUsers';
import ProtectedAdminRoute from './components/ProtectedAdminRoute';
function App() {
  return (
    <div>
      <AuthProvider>
        <CartProvider>
        <NavBar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home /> } />
          <Route path="/products" element={<Shop /> } />
          <Route path='/products/:id' element={<ProductDetails/>}/>
          <Route path='/orders' element={<Orders/>}/>
          <Route path="/cart" element={<Cart />} />
          <Route path='/checkout' element={<Checkout/>}/>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin"
                 element={
                   <ProtectedAdminRoute>
                    <AdminLayout />
                   </ProtectedAdminRoute>
  }
>
  <Route index element={<AdminDashboard />} />
  <Route path="products" element={<AdminProducts />} />
  <Route path="orders" element={<AdminOrders />} />
  <Route path="users" element={<AdminUsers/>} />
</Route>
        </Routes>
      </main>
      <Footer />
      </CartProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
