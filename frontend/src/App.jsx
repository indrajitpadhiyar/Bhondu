import React, { Suspense, lazy, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollProgressBar from './components/ScrollProgressBar';
import BackToTop from './components/BackToTop';
import QuickViewModal from './components/QuickViewModal';
import Loader from './components/Loader';
import { AnimatePresence } from 'framer-motion';

// Admin Context (lightweight provider)
import { AdminProvider } from './context/AdminContext';

// Protection Guards
import PersistLogin from './components/common/PersistLogin';
import AdminRoute from './components/common/AdminRoute';
import ProtectedRoute from './components/common/ProtectedRoute';
import ScrollToTop from './components/common/ScrollToTop';

// Lazy-loaded Storefront & Secondary Pages
const Man = lazy(() => import('./pages/Man'));
const Women = lazy(() => import('./pages/Women'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const CustomDesigner = lazy(() => import('./pages/CustomDesigner'));
const Profile = lazy(() => import('./pages/Profile'));
const Contact = lazy(() => import('./pages/Contact'));
const SizeGuide = lazy(() => import('./pages/SizeGuide'));
const Careers = lazy(() => import('./pages/Careers'));
const Sustainability = lazy(() => import('./pages/Sustainability'));
const Privacy = lazy(() => import('./pages/Privacy'));

// Lazy-loaded Auth & Admin Pages
const AdminAuth = lazy(() => import('./pages/admin/AdminAuth'));
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'));
const AdminCustomers = lazy(() => import('./pages/admin/AdminCustomers'));
const AdminInventory = lazy(() => import('./pages/admin/AdminInventory'));
const AdminMarketing = lazy(() => import('./pages/admin/AdminMarketing'));
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'));
const AdminCMS = lazy(() => import('./pages/admin/AdminCMS'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));
const AdminMedia = lazy(() => import('./pages/admin/AdminMedia'));

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-7 h-7 border-2 border-zinc-300 dark:border-zinc-700 border-t-[#e8fc08] rounded-full animate-spin" />
  </div>
);

function App() {
  const [isLoading, setIsLoading] = useState(() => {
    return !sessionStorage.getItem('bhondu_loaded');
  });
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isAdmin = location.pathname.startsWith('/admin');
  const isAuth = location.pathname === '/login';
  const isAdminLogin = location.pathname === '/admin/login';
  const isHideGlobalUI = isAdmin || isAuth || isAdminLogin || location.pathname.startsWith('/designer');

  return (
    <AdminProvider>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader
            finishLoading={() => {
              sessionStorage.setItem('bhondu_loaded', 'true');
              setIsLoading(false);
            }}
          />
        )}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col transition-colors duration-300 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        {/* Premium UI Overlay components */}
        {!isHideGlobalUI && <ScrollProgressBar />}
        <CustomCursor />
        
        {/* Sticky glassmorphic navbar */}
        {!isHome && !isHideGlobalUI && <Navbar />}

        {/* Main content body */}
        <main className="flex-grow">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route element={<PersistLogin />}>
                {/* Storefront Routes (Accessible to everyone) */}
                <Route path="/" element={<Home />} />
                <Route path="/man" element={<Man />} />
                <Route path="/women" element={<Women />} />
                <Route path="/about" element={<About />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/designer/:productId" element={<CustomDesigner />} />
                <Route path="/login" element={<AdminAuth />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/size-guide" element={<SizeGuide />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/sustainability" element={<Sustainability />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />

                {/* Admin Panel Routes */}
                <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <AdminLayout />
                    </AdminRoute>
                  }
                >
                  <Route index element={<AdminDashboard />} />
                  <Route path="products" element={<AdminProducts />} />
                  <Route path="orders" element={<AdminOrders />} />
                  <Route path="customers" element={<AdminCustomers />} />
                  <Route path="inventory" element={<AdminInventory />} />
                  <Route path="marketing" element={<AdminMarketing />} />
                  <Route path="analytics" element={<AdminAnalytics />} />
                  <Route path="cms" element={<AdminCMS />} />
                  <Route path="settings" element={<AdminSettings />} />
                  <Route path="media" element={<AdminMedia />} />
                </Route>
              </Route>
            </Routes>
          </Suspense>
        </main>

        {/* Global storefront footer: Hide only on admin panel routes */}
        {!isAdmin && <Footer />}

        {/* Interactive global utilities */}
        {!isHideGlobalUI && <QuickViewModal />}
        {!isHideGlobalUI && <BackToTop />}
      </div>
    </AdminProvider>
  );
}

export default App;

