// Шапка навигации 
import { NavLink, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.scss';

export function Navbar() { 
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => { 
        logout();
        navigate('/login');
    }

    // Типизируем параметр isActive от NavLink
    const getLinkClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? `${styles.link} ${styles.active}`: styles.link;


    return (
        <header className={styles.header}>
            <nav className={styles.nav}>
                {user && (
                    <>
                        <NavLink to="/contacts" className={getLinkClass}>
                            Contacts
                        </NavLink>
                        <NavLink to="/contacts/new" className={getLinkClass}>
                            Add contact
                        </NavLink>
                    </>
                )}
                <NavLink to="/about" className={getLinkClass}>
                    About
                </NavLink>                
            </nav>

            <div className={styles.userBlock}>
                {user ? (
                    <>
                        <span>Привет, {user.name}!</span>
                        <button onClick={handleLogout} className={styles.logoutBtn}>
                            Выйти
                        </button>
                    </>
                ) : (
                    <NavLink to="/login" className={getLinkClass}>
                        Войти
                    </NavLink>
                 )}
            </div>           
        </header>
    )
    
}