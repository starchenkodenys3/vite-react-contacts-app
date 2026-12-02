import { useEffect } from 'react';
import { Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../config/routes';

export function LogoutPage() { 
    const { logout } = useAuth();

    useEffect(() => {
        logout();
    }, [logout]);

    return <Navigate to={ ROUTES.login} replace />
}