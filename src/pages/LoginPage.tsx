import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { useMutation } from '@tanstack/react-query';
import { findUserByEmail, registerUser } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import styles from './LoginPage.module.scss';

export const LoginPage = () => { 
    const [isRegister, setIsRegister] = useState(false); // false = Вход, true = Регистрация
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    // мутация для входа (ищем пользователя по email) у нас действие разовое (по кнопке)
    // и удобные коллбэки поэтому мутация а не query 
    const loginMutation = useMutation({
        mutationFn: findUserByEmail,
        onSuccess: (foundUser) => {
            if (!foundUser) {
                setErrorMsg('User with entered e-mail is not found. Please register!');
                return;
            }
            login(foundUser);
            navigate('/contacts');
        },
        onError: () => setErrorMsg('Server connection error!'),
    });

    // Мутация для РЕГИСТРАЦИИ (проверяем, не занят ли email, и создаем пользователя)
    const regiterMutation = useMutation({
        mutationFn: async () => { 
            const isUserExist = await findUserByEmail(email);
            if (isUserExist) { 
                throw new Error('This e-mail already exists!');        
            }
            return registerUser({ email, name });
        },
        onSuccess: (createdUser) => { 
            login(createdUser);
            navigate('/contacts');
        },
        onError: (err: Error) => setErrorMsg(err.message),
    })

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => { 
        e.preventDefault();
        setErrorMsg('');

        if (isRegister) {
            regiterMutation.mutate();
        }
        else { 
            loginMutation.mutate(email);
        }
    }

    const isPending = loginMutation.isPaused || regiterMutation.isPending;

    return (
        <div className={styles.card}>
            <div className={styles.tabs}>
                <button
                    type="button"
                    className={`${styles.tab} ${!isRegister ? styles.activeTab : ''}`}
                    onClick={() => { setIsRegister(false); setErrorMsg(''); }}
                >
                    Вход
                </button>
                <button
                    type="button"
                    className={`${styles.tab} ${isRegister ? styles.activeTab : ''}`}
                    onClick={() => { setIsRegister(true); setErrorMsg(''); }}
                >
                    Регистрация
                </button>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
                {isRegister && (
                    <div className={styles.field}>
                        <label>Ваше имя</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Иван"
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
                        placeholder="admin@test.com"
                    />
                </div>

                {errorMsg && <p className={styles.error}>{errorMsg}</p>}

                <button type="submit" disabled={isPending} className={styles.submitBtn}>
                    {isPending ? 'Загрузка...' : isRegister ? 'Зарегистрироваться' : 'Войти'}
                </button>
            </form>
        </div>
    );
}