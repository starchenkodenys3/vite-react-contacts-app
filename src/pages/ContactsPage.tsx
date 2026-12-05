import { useEffect } from 'react';
import { Link } from 'react-router';
import { useAppDispatch, useAppSelector } from '../app/hooks'; 
import { fetchContacts, removeContactThunk } from '../redux/contacts/contactsSlice'
import { ROUTES } from '../config/routes';
import styles from './ContactsPage.module.scss';

export const ContactsPage = () => { 
    const dispatch = useAppDispatch();
    const { items: data, isLoading, isSubmitting, deletingId, error } = useAppSelector((state) => state.contacts);

    useEffect(() => { 
        dispatch(fetchContacts());
    }, [dispatch])
    
    if (isLoading) return <p>Contacts is loading...</p>

    if (error) return <p>Loading error! {error}</p>
 

    return (
        <div>
            <div className={styles.header}>
               <h2>My contacts</h2>
                <Link to={ROUTES.newContact} className={styles.addBtn}>Add new contact</Link>
            </div>
        
            {data && data.length > 0 ? (     
                <ul className={styles.list} >
                    {data.map((item) => (
                        <li className={styles.card} key={item.id}>
                            <div className={styles.info}>
                                <h3>{item.name}</h3>
                                <p>Phone: {item.phone}</p>
                                <p>e-mail: {item.email}</p>
                            </div>
                            <div className={styles.actions}>
                                <Link
                                    to={ROUTES.editContact(item.id)}
                                    className={styles.editBtn}
                                    title="Edit"
                                    aria-label={`Edit contact ${item.name}`}
                                >
                                    ✏️
                                </Link>
                                <button
                                    className={styles.deleteBtn}
                                    onClick={() => dispatch(removeContactThunk(item.id))}
                                    title="Delete"
                                    disabled={isSubmitting && deletingId === item.id}
                                >
                                    🗑️
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className={styles.empty}>List is empty...</p>
            )}
        </div>
    );
}