import { Navigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import { PageSkeleton } from './PageSkeleton';

const PrivateRoute = ({ children }) => {
  const { currentUser, loading, isAuthConfigured } = useAuth();

  if (!isAuthConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <p className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-6 py-4 rounded-lg text-center">
          Autenticación no configurada. Define las variables de entorno de Firebase para
          iniciar sesión y acceder al panel.
        </p>
      </div>
    );
  }

  if (loading) {
    return <PageSkeleton full />;
  }

  if (!currentUser) {
    return <Navigate to="/Login" replace />;
  }

  return children;
};

export default PrivateRoute;
