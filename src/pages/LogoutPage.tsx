import { useEffect } from 'react';
import { Navigate } from 'react-router';
import { useAppDispatch  } from '../app/hooks'; 
import { ROUTES } from '../config/routes';
import { logoutUser } from '../redux/users/usersSlice';

export function LogoutPage() { 
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(logoutUser());
    }, [dispatch]);

    return <Navigate to={ ROUTES.login} replace />
}