// Компонент защиты маршрутов
import { Navigate, Outlet } from 'react-router';
import { useAppSelector } from '../app/hooks';
import { ROUTES } from '../config/routes';

export function GuestRoute() { 
    const user = useAppSelector((state) => state.users.currentUser);

    // Если пользователь уже вошел — отправляем его к контактам
    if (user) { 
        return <Navigate to={ROUTES.contacts} replace />
    }

    return <Outlet />;
}