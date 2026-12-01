// Компонент защиты маршрутов
import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../config/routes';

export function ProtectedRoute() { 
    const { user } = useAuth();

    if (!user) { 
        return <Navigate to={ROUTES.login} replace />
    }

    return <Outlet />;
}