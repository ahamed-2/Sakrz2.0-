import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { CategoryPage } from './pages/CategoryPage';
import { Wishlist } from './pages/Wishlist'; // New Import
import { Profile } from './pages/Profile'; // New Import
import { StoreProvider } from './context/StoreContext';
import { CartDrawer } from './components/CartDrawer';
import { ScrollToTop } from './components/ScrollToTop'; // New Import

const App: React.FC = () => {
  return (
    <StoreProvider>
      <HashRouter>
        <ScrollToTop /> {/* Handles auto-scrolling */}
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
        <CartDrawer />
      </HashRouter>
    </StoreProvider>
  );
};

export default App;