import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import { CartProvider } from './context/CartContext';
import Landing from './pages/Landing';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import OrderStatus from './pages/OrderStatus';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import OrderHistory from './pages/OrderHistory';

import { Link } from 'react-router-dom';

// Placeholder Pages
const Payment = () => (
  <div className="p-12 max-w-2xl mx-auto space-y-8">
    <h1 className="font-headline font-black text-4xl text-on-surface">Secure Checkout</h1>
    <div className="bg-surface-container-low p-10 rounded-[2rem] skeuo-raised space-y-6">
      <div className="flex justify-between items-center text-on-surface-variant font-bold border-b border-outline-variant pb-4">
        <span>Payment Method</span>
        <span className="text-primary flex items-center gap-2">
          <span className="material-symbols-outlined">account_balance_wallet</span>
          Active Workbench Wallet
        </span>
      </div>
      <p className="text-on-surface-variant leading-relaxed">
        Your culinary selection is being prepared for the workbench. Please confirm your order to begin the session.
      </p>
      <Link 
        to="/status" 
        className="block w-full py-5 rounded-2xl bg-gradient-to-br from-primary to-primary-container text-white font-headline font-extrabold text-xl text-center skeuo-raised tactile-button"
      >
        Complete Order & Track
      </Link>
    </div>
  </div>
);

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-background text-on-surface">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/home" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/status" element={<OrderStatus />} />
              <Route path="/orders" element={<OrderHistory />} />
              <Route path="/profile" element={<div className="p-10 font-headline text-2xl">Profile Workbench Details...</div>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <BottomNav />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
