import { useEffect, useState } from 'react';
import type { SubmitEvent  } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useAppDispatch, useAppSelector } from '../app/hooks'; 
import { editContactThunk, fetchContacts, addContactThunk, clearContactsError } from '../redux/contacts/contactsSlice'
import { ROUTES } from '../config/routes';
import styles from './ContactFormPage.module.scss';

export const ContactFormPage = () => { 
    const { id } = useParams();
    const isEditMode = Boolean(id);  // режим редактирования

    const dispatch = useAppDispatch();
    const { items, isLoading, isSubmitting,  error } = useAppSelector((state) => state.contacts);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    const navigate = useNavigate();

    // ддля очистик ошибки, если она была и нажали
    useEffect(() => {
        dispatch(clearContactsError());

        return () => {
            dispatch(clearContactsError());
        };
    }, [dispatch]);

    useEffect(() => {
        if (isEditMode) { // попробуем найти контакт без запроса на сервер
            const editContact = items.find((item) => item.id === id);

            if (editContact) {
                setName(editContact.name);
                setPhone(editContact.phone);
                setEmail(editContact.email);
            }
            else if (items.length === 0) {
                // если пользователь обновил страницу (F5) прямо на /contacts/edit/:id
                // и массив items в Redux еще пустой — подгрузим контакты с сервера!
                dispatch(fetchContacts());
            }
            else if (items.length > 0) { // если в списке есть, но ид нет (/contacts/999999/edit)
                navigate(ROUTES.contacts, { replace: true });
            }
        }
    }, [isEditMode, id, items, dispatch]);

    // обработчик Submit 
    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => { 
        event.preventDefault();

        const trimmedData = {
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim()
        };

        if (!trimmedData.name || !trimmedData.phone || !trimmedData.email) return;

        try {
            if (isEditMode && id) {
                await dispatch(editContactThunk({ id, ...trimmedData })).unwrap();
            }
            else {
                await dispatch(addContactThunk(trimmedData)).unwrap();
            }
            navigate(ROUTES.contacts);
        }
        catch { 

        }
    }

    const drawSubmitButtonText = () => {
        if (isEditMode) { 
            return isSubmitting ? "Saving..." : "Save";
        }
        return isSubmitting ? "Creating..." : "Create";
    };
    
    return (
        <div className={styles.card}>
            {isLoading ? (
                <p>Loading...</p>
            ) : (
                <form className={ styles.form} onSubmit={handleSubmit}>
                    <h3>{isEditMode?"Edit contact":"New contact"}</h3>
                    <div className={styles.field}>
                        <label htmlFor="inputName">Name:</label>
                        <input
                            type="text"
                            id="inputName"
                            name="inputName"
                            value={name}
                            required
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Name"
                        />
                    </div>
                    <div className={styles.field}>
                        <label htmlFor="inputPhone">Phone:</label>
                        <input
                            type="tel"
                            id="inputPhone"
                            name="inputPhone"
                            value={phone}
                            required
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Phone"
                        />
                    </div>
                    <div className={styles.field}>
                        <label htmlFor="inputEmail">E-mail:</label>
                        <input
                            type="email"
                            id="inputEmail"
                            name="inputEmail"
                            value={email}
                            required
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email"
                        />
                    </div>

                    <div className={styles.buttonGroup}>
                        {error && <p>Failed to save: {error}</p> }

                        <button className={styles.cancelButton}
                            type="button"
                            onClick={() => navigate(ROUTES.contacts)}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                        <button className={styles.saveButton}
                            type="submit"
                            disabled={isSubmitting}
                        >
                            {drawSubmitButtonText()}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
} 
