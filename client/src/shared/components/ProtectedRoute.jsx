import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../shared/context/useAuth';

/**
 * Route guard for customer-area pages (customer dashboard, saved properties):
 * signed-in customers only. Guests go to /login; admins never see the
 * customer area — they are sent straight to the agency admin dashboard.
 */
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="auth-loading">Loading your account…</div>;
  }
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }
  if (user.role === 'admin') {
    return <Navigate to="/agency-admin-dashboard" replace />;
  }
  return children;
}




