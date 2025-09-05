import { Routes, Route, Navigate, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Checkout from './pages/Checkout.jsx';
import Dashboard from './pages/AdminDashboard.jsx';
import { useAuth } from './context/AuthContext.jsx';

function NavBar() {
  const { user, logout } = useAuth();
  return (
    <nav className="bg-white border-b">
      <div className="container py-3 flex items-center gap-4">
        <Link to="/" className="font-semibold">Shop</Link>
        <Link to="/cart" className="ml-auto">Cart</Link>
        {user ? (
          <>
            {user.isAdmin && <Link to="/admin" className="ml-4">Admin</Link>}
            <button onClick={logout} className="ml-4 text-sm">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="ml-4">Login</Link>
            <Link to="/register" className="ml-2">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default function App() {
  const { user } = useAuth();
  return (
    <div>
      <NavBar />
      <main className="container py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
          <Route path="/admin" element={user && user.isAdmin ? <Dashboard /> : <Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}
