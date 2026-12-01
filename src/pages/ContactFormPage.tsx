import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getContactById, createContact, updateContact } from '../api/endpoints';
import { ROUTES } from '../config/routes';
import styles from './LoginPage.module.scss';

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
        if (isEditMode) {
            setName(data!?.name);
            setEmail(data!?.email);
            setPhone(data!?.phone);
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
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => { 
        event.preventDefault();
        if (isEditMode) {
            updateMutation.mutate()
        }
        else { 

        }

    }

    const drawSubmitButtonText = () => {
        if (isEditMode) { 
            return isSubmitting ? "Saving..." : "Save";
        }
        return isSubmitting ? "Creating..." : "Create";
    };

    const isSubmitting = createMutation.isPending || updateMutation.isPending;
    
    return (
        <form className={ styles.formCard} onSubmit={handleSubmit}>
            <h3>{isEditMode?"Edit contact":"New contact"}</h3>
            <div className={styles.fieldGroup}>
                <label className={ styles.label} htmlFor="inputName">Name:</label>
                <input
                    className={styles.input}
                    type="text"
                    name="inputName"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                />
            </div>

            <div className={styles.buttonGroup}>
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
    );
} 
