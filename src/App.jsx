import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import ScrollToTop from './components/ui/ScrollToTop';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';

function RouteChangeScroll() {
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-cafe-bg dark:bg-dark-bg text-cafe-text dark:text-dark-text transition-colors duration-300">
      <RouteChangeScroll />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <ScrollToTop />
    </div>
  );
}
