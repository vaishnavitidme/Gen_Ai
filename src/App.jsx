import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import { CartProvider } from '@/lib/cart';
import { WishlistProvider } from '@/lib/wishlist';
import SiteLayout from '@/components/layout/SiteLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import AccountDisabled from '@/components/AccountDisabled';
// Add page imports here
import Home from '@/pages/Home';
import InfoPage from '@/pages/InfoPage';
import NewBooks from '@/pages/NewBooks';
import UsedBooks from '@/pages/UsedBooks';
import Categories from '@/pages/Categories';
import BookDetail from '@/pages/BookDetail';
import Cart from '@/pages/Cart';
import Checkout from '@/pages/Checkout';
import OrderTracking from '@/pages/OrderTracking';
import MyOrders from '@/pages/MyOrders';
import AiFinder from '@/pages/AiFinder';
import SellBook from '@/pages/SellBook';
import Dashboard from '@/pages/Dashboard';
import Admin from '@/pages/Admin';
import Account from '@/pages/Account';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import Mfa from '@/pages/Mfa';
import AdminLogin from '@/pages/AdminLogin';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin, user, logout } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  if (user?.account_status === 'disabled') {
    return <AccountDisabled email={user.email} onLogout={() => logout()} />;
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/mfa" element={<Mfa />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/new-books" element={<NewBooks />} />
        <Route path="/used-books" element={<UsedBooks />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/book/:id" element={<BookDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:orderNumber" element={<OrderTracking />} />
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/ai-finder" element={<AiFinder />} />
        <Route path="/sell" element={<SellBook />} />
        <Route
          element={
            <ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/account" element={<Account />} />
        </Route>
        <Route path="/admin" element={<Admin />} />
        <Route path="/about" element={<InfoPage />} />
        <Route path="/contact" element={<InfoPage />} />
        <Route path="/faqs" element={<InfoPage />} />
        <Route path="/privacy" element={<InfoPage />} />
        <Route path="/terms" element={<InfoPage />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <WishlistProvider>
          <CartProvider>
            <Router>
              <ScrollToTop />
              <AuthenticatedApp />
            </Router>
            <Toaster />
          </CartProvider>
        </WishlistProvider>
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App