import { useEffect, useState } from 'react';
import type { SubmitEvent  } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getContactById, createContact, updateContact } from '../api/endpoints';
import { ROUTES } from '../config/routes';
import styles from './ContactFormPage.module.scss';

export const ContactFormPage = () => { 
    const { id } = useParams();
    const isEditMode = Boolean(id);  // режим редактирования

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    const navigate = useNavigate();
    const queryClient = useQueryClient();

    // чтение
    const {
        data,
        isLoading,
        isError: isLoadError,
        error: loadError
    } = useQuery({
        queryKey: ['contacts', id],
        queryFn: () => getContactById(id!),
        enabled: isEditMode
    });

    useEffect(() => {
        if (data) {
            setName(data.name);
            setEmail(data.email);
            setPhone(data.phone);
        }
    }, [data]);

    const handleMutationSucces = () => { 
        queryClient.invalidateQueries({ queryKey: ['contacts'] });
        navigate(ROUTES.contacts);
    }
    
    // создание
    const createMutation = useMutation({
        mutationFn: createContact,
        onSuccess: handleMutationSucces,
    });

    // редактирование
    const updateMutation = useMutation({
        mutationFn: updateContact,
        onSuccess: handleMutationSucces
    });



    // обработчик Submit 
    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => { 
        event.preventDefault();

        const trimmedData = {
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim()
        };

        if (!trimmedData.name || !trimmedData.phone || !trimmedData.email) return;

        if (isEditMode && id) {
            updateMutation.mutate({ id:id!, ...trimmedData });
        }
        else { 
            createMutation.mutate(trimmedData);
        }

    }

    const drawSubmitButtonText = () => {
        if (isEditMode) { 
            return isSubmitting ? "Saving..." : "Save";
        }
        return isSubmitting ? "Creating..." : "Create";
    };

    const isSubmitting = createMutation.isPending || updateMutation.isPending;
    const saveError = createMutation.error || updateMutation.error;


    if (isLoadError) return <p>Loading error! {loadError.message}</p>
    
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
                        {saveError && <p>Failed to save: {saveError.message}</p> }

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
