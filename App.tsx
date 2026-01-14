import React, { Suspense } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { SellerLayout } from './components/layout/SellerLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { useAuthStore } from './lib/store';
import { Loading } from './components/ui/Loading';

// Lazy Load Pages for Performance
const Home = React.lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const ProductDetails = React.lazy(() => import('./pages/ProductDetails').then(module => ({ default: module.ProductDetails })));
const Search = React.lazy(() => import('./pages/Search').then(module => ({ default: module.Search })));
const Cart = React.lazy(() => import('./pages/Cart').then(module => ({ default: module.Cart })));
const Checkout = React.lazy(() => import('./pages/Checkout').then(module => ({ default: module.Checkout })));
const OrderSuccess = React.lazy(() => import('./pages/OrderSuccess').then(module => ({ default: module.OrderSuccess })));
const Orders = React.lazy(() => import('./pages/Orders').then(module => ({ default: module.Orders })));
const OrderDetails = React.lazy(() => import('./pages/OrderDetails').then(module => ({ default: module.OrderDetails })));
const Login = React.lazy(() => import('./pages/auth/Login').then(module => ({ default: module.Login })));
const Register = React.lazy(() => import('./pages/auth/Register').then(module => ({ default: module.Register })));
const ForgotPassword = React.lazy(() => import('./pages/auth/ForgotPassword').then(module => ({ default: module.ForgotPassword })));
const Profile = React.lazy(() => import('./pages/profile/Profile').then(module => ({ default: module.Profile })));
const NotFound = React.lazy(() => import('./pages/NotFound').then(module => ({ default: module.NotFound })));

// Seller Pages
const SellerDashboard = React.lazy(() => import('./pages/seller/Dashboard').then(module => ({ default: module.SellerDashboard })));
const SellerProducts = React.lazy(() => import('./pages/seller/Products').then(module => ({ default: module.SellerProducts })));
const SellerProductForm = React.lazy(() => import('./pages/seller/ProductForm').then(module => ({ default: module.SellerProductForm })));
const SellerOrders = React.lazy(() => import('./pages/seller/Orders').then(module => ({ default: module.SellerOrders })));
const StoreSettings = React.lazy(() => import('./pages/seller/StoreSettings').then(module => ({ default: module.StoreSettings })));

// Admin Pages
const AdminDashboard = React.lazy(() => import('./pages/admin/Dashboard').then(module => ({ default: module.AdminDashboard })));
const AdminSellers = React.lazy(() => import('./pages/admin/Sellers').then(module => ({ default: module.AdminSellers })));
const AdminProducts = React.lazy(() => import('./pages/admin/Products').then(module => ({ default: module.AdminProducts })));
const AdminCategories = React.lazy(() => import('./pages/admin/Categories').then(module => ({ default: module.AdminCategories })));
const AdminOrders = React.lazy(() => import('./pages/admin/Orders').then(module => ({ default: module.AdminOrders })));

interface RouteProps {
  children: React.ReactNode;
}

// Higher Order Component for Seller Role Check
const SellerRoute: React.FC<RouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>; 
};

// Higher Order Component for Admin Role Check
const AdminRoute: React.FC<RouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const App = () => {
  return (
    <Router>
      <Suspense fallback={<Loading />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Buyer Layout Routes */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="search" element={<Search />} />
            <Route path="category/:categoryId" element={<Search />} />
            <Route path="product/:id" element={<ProductDetails />} />
            <Route path="cart" element={<Cart />} />
            
            <Route path="checkout" element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            } />
            <Route path="orders" element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            } />
            <Route path="order/:id" element={
              <ProtectedRoute>
                <OrderDetails />
              </ProtectedRoute>
            } />
            <Route path="order/success/:id" element={
              <ProtectedRoute>
                <OrderSuccess />
              </ProtectedRoute>
            } />
            <Route path="profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
          </Route>

          {/* Seller Layout Routes */}
          <Route path="/seller" element={
            <SellerRoute>
              <SellerLayout />
            </SellerRoute>
          }>
            <Route index element={<SellerDashboard />} />
            <Route path="products" element={<SellerProducts />} />
            <Route path="products/new" element={<SellerProductForm />} />
            <Route path="products/edit/:id" element={<SellerProductForm />} />
            <Route path="orders" element={<SellerOrders />} />
            <Route path="store" element={<StoreSettings />} />
          </Route>

          {/* Admin Layout Routes */}
          <Route path="/admin" element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="sellers" element={<AdminSellers />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="orders" element={<AdminOrders />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<MainLayout><NotFound /></MainLayout>} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default App;