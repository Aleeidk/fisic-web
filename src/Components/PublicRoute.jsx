import { Navigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import { PageSkeleton } from './PageSkeleton';

function PublicRoute({ children }) {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <PageSkeleton full />;
  }

  return currentUser ? <Navigate to="/Dashboard" replace /> : children;
}

export default PublicRoute;
