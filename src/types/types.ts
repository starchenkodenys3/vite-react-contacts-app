// Описываем структуру одного контакта
export interface Contact { 
    id: string;
    name: string;
    phone: string;
    email: string;
}

// Тип для создания нового контакта (у него еще нет id, его сгенерирует сервер)
// Omit<Contact, 'id'> означает: «возьми интерфейс Contact и убери из него поле id»
export type ContactInput = Omit<Contact, 'id'>;

// структура пользователя
export interface User { 
    id: string;
    email: string;
    name: string;
} 

// Для регистрации (имя и email)
export type UserInput = Omit<User, 'id'>;

// для входа (берем только email)
export type LoginInput = Pick<User, 'email'>;