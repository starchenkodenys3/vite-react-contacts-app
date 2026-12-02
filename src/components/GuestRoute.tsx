// Компонент защиты маршрутов
import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../config/routes';

export function GuestRoute() { 
    const { user } = useAuth();

    // Если пользователь уже вошел — отправляем его к контактам
    if (user) { 
        return <Navigate to={ROUTES.contacts} replace />
    }

    return <Outlet />;
}