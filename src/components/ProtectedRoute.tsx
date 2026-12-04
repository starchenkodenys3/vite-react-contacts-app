// Компонент защиты маршрутов
import { Navigate, Outlet } from 'react-router';
import { useAppSelector } from '../app/hooks';
import { ROUTES } from '../config/routes';

export function ProtectedRoute() { 
    const user = useAppSelector((state) => state.users.currentUser);

    if (!user) { 
        return <Navigate to={ROUTES.login} replace />
    }

    return <Outlet />;
}