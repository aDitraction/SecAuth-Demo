import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/UI/ProtectedRoute';
import DashboardLayout from './components/Layout/DashboardLayout';

// Public pages
import Landing from './pages/Landing';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

// Protected pages
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import MfaSettings from './pages/MfaSettings';
import SecurityCenter from './pages/SecurityCenter';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected Routes with Dashboard Layout */}
      <Route element={
        <ProtectedRoute>
          <DashboardLayout />
        </ProtectedRoute>
      }>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/mfa-settings" element={<MfaSettings />} />
        <Route path="/security" element={<SecurityCenter />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={
        <div className="min-h-screen bg-surface-950 mesh-bg flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-6xl font-bold gradient-text mb-4">404</h1>
            <p className="text-surface-400 mb-6">Page not found</p>
            <a href="/" className="btn-primary inline-block px-6 py-3">Go Home</a>
          </div>
        </div>
      } />
    </Routes>
  );
}

export default App;
