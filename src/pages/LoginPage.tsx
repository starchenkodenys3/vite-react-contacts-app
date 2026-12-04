import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { useNavigate } from 'react-router';
//import { useMutation } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from '../app/hooks'; 
//import { findUserByEmail, registerUser } from '../api/endpoints';
import { fetchUserByEmail, registerUserThunk, clearUserError } from '../redux/users/usersSlice';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../config/routes';
import styles from './LoginPage.module.scss';

export const LoginPage = () => { 
    const [isRegister, setIsRegister] = useState(false); // false = Вход, true = Регистрация
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');

    const dispatch = useAppDispatch();
    const { isLoading, error } = useAppSelector((state) => state.users);

    const { login } = useAuth();
    const navigate = useNavigate();

    const tabSwitch = (registerMode: boolean) => { 
        setIsRegister(registerMode);
        dispatch(clearUserError());
    }
    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => { 
        e.preventDefault();
        const trimmedEmail = email.trim();
        const trimmedName = name.trim();

        try {
            const user = isRegister
                ? await dispatch(registerUserThunk({ email: trimmedEmail, name: trimmedName })).unwrap()
                : await dispatch(fetchUserByEmail({ email: trimmedEmail })).unwrap();   

            login(user);
            navigate(ROUTES.contacts);
        }
        catch { 
            // Ошибка уже сохранена в state.users.error и отобразится под формой
        }
    }

    return (
        <div className={styles.card}>
            <div className={styles.tabs}>
                <button
                    type="button"
                    className={`${styles.tab} ${!isRegister ? styles.activeTab : ''}`}
                    onClick={() => tabSwitch(false)}
                >
                    Sign in
                </button>
                <button
                    type="button"
                    className={`${styles.tab} ${isRegister ? styles.activeTab : ''}`}
                    onClick={() => tabSwitch(true)}
                >
                    Sign up
                </button>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
                {isRegister && (
                    <div className={styles.field}>
                        <label>Your name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name here"
                        />
                    </div>
                )}

                <div className={styles.field}>
                    <label>Email</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your e-mail here"
                    />
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit" disabled={isLoading} className={styles.submitBtn}>
                    {isLoading ? 'Loading...' : isRegister ? 'Sign up' : 'Sign in'}
                </button>
            </form>
        </div>
    );
}