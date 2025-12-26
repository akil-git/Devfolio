import { Navigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

export function ProtectedRoute({ children }) {
  const { currentUser, isInitialized } = useApp();

  if (!isInitialized) {
    return null;
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}