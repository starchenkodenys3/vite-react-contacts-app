import { Link } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getContacts, deleteContact } from '../api/endpoints';
import { ROUTES } from '../config/routes';
import styles from './ContactsPage.module.scss';

export const ContactsPage = () => { 
    const queryClient = useQueryClient();

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['contacts'],
        queryFn: getContacts,
    });

    const deleteMutation = useMutation({
        mutationFn: deleteContact,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['contacts'] }), 
        onError: () => alert('Failed to delete contact')
    });

    if (isLoading) return <p>Contacts is loading...</p>

    if (isError) return <p>Loading error! {error.message}</p>
 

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
                                    onClick={() => deleteMutation.mutate(item.id)}
                                    title="Delete"
                                    disabled={deleteMutation.isPending && deleteMutation.variables === item.id}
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