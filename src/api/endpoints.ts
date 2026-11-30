// Запросы для контактов и пользователей 
import { apiClient } from './client';
import type { Contact, ContactInput, User, UserInput } from '../types/index';

//--- Пользователи (Эмуляция входа/регистрации) ---
// найти пользователя по e-mail
export const findUserByEmail = async (email: string): Promise<User | null> => { 
    const { data } = await apiClient.get<User[]>('/users', {
        params: { email }, // фильтрация ?email=...
    });
    return data[0] ?? null; // сли массив пустой (undefined), функция строго вернет null
}

// регистрация 
export const registerUser = async (newUser: UserInput) => { 
    const response = await apiClient.post<User>('/users', newUser);
    return response.data;
}

//--- Контакты ---
// получить все 
export const getContacts = async (): Promise<Contact[]> => { 
    const { data } = await apiClient.get('/contacts');
    return data;
}

// получить по id
export const getContactById = async (id: string) => { 
    const { data } = await apiClient.get<Contact>(`/contacts/${id}`);
    return data;
}

// создать контакт
export const createContact = async (newContact: ContactInput): Promise<Contact> => { 
    const { data } = await apiClient.post('/contacts', newContact);
    return data;
}

// обновить контакт 
export const updateContact = async (updatedContact: Contact): Promise<Contact> => { 
    const { data } = await apiClient.put(`/contacts/${updatedContact.id}`, updatedContact);
    return data;
}

// удалить контакт 
export const deleteContact = async (id: string): Promise<void> => { 
    await apiClient.delete(`/contacts/${id}`);
}