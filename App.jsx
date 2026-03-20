import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Notification } from './components/Notification';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import { Login, Signup } from './pages/Auth';
import { Account, Wishlist } from './pages/Account';
import './index.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { 
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/account" element={<Account />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="*" element={
            <div className="page-wrapper animate-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '90vh', textAlign: 'center', paddingTop: 80 }}>
              <div style={{ maxWidth: 500, padding: 32 }}>
                <div style={{ fontSize: 120, marginBottom: 32, filter: 'drop-shadow(0 0 30px rgba(167,139,250,0.3))' }}>👻</div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 64, marginBottom: 12, letterSpacing: '-0.04em' }}>LOST IN SAUCE?</h1>
                <p style={{ color: 'var(--text3)', fontSize: 18, marginBottom: 40, lineHeight: 1.6, fontFamily: 'var(--font-mono)' }}>[ERROR_CODE_404] This drop doesn't exist yet, bestie. Let's get you back to the main vibe.</p>
                <a href="/" className="btn btn-primary btn-lg" style={{ borderRadius: 16, padding: '20px 48px' }}>BACK TO REALITY</a>
              </div>
            </div>
          } />
        </Routes>
        <Footer />
        <Notification />
      </BrowserRouter>
    </AppProvider>
  );
}
