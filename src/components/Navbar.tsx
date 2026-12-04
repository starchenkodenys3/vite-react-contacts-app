// Шапка навигации 
import { NavLink } from 'react-router';
import { useAppSelector } from '../app/hooks';
import { ROUTES } from '../config/routes';
import styles from './Navbar.module.scss';

export function Navbar() { 
    const user = useAppSelector((state) => state.users.currentUser);

    // Типизируем параметр isActive от NavLink
    const getLinkClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? `${styles.link} ${styles.active}`: styles.link;

    return (
        <header className={styles.header}>
            <nav className={styles.nav}>
                {user && (
                    <>
                        <NavLink to={ROUTES.contacts} className={getLinkClass}>
                            Contacts
                        </NavLink>
                        <NavLink to={ROUTES.newContact} className={getLinkClass}>
                            Add contact
                        </NavLink>
                    </>
                )}
                <NavLink to={ROUTES.about} className={getLinkClass}>
                    About
                </NavLink>                
            </nav>

            <div className={styles.userBlock}>
                {user ? (
                    <>
                        <span>Hi, {user.name}!</span>
                        <NavLink to={ROUTES.logout} className={styles.logoutBtn}>Sign out</NavLink>
                    </>
                ) : (
                    <NavLink to={ROUTES.login} className={getLinkClass}>
                        Sign in
                    </NavLink>
                 )}
            </div>           
        </header>
    )
    
}