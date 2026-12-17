import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  const { pathname, search } = useLocation();
  if (loading) return <div role="status">Loading your account…</div>;
  if (!user) return <Navigate to="/login" replace state={{ from: pathname + search }} />;
  if (user.role !== 'admin') return <Navigate to="/customer-dashboard" replace />;
  return children;
}
