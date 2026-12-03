import { createContext, useCallback, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { User } from '../types/types';

// Описываем, какие данные и методы будут доступны в нашем контексте
interface AuthContextType { 
    user: User | null;
    login: (userData: User) => void;
    logout: () => void;
}

// Создаем контекст (по умолчанию undefined, пока не обернули в Provider)
const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'contacts_app_user';

export function AuthProvider({ children }: { children: ReactNode }) { 
  const queryClient = useQueryClient();

    // Инициализируем состояние из localStorage (передаем функцию, чтобы читать 1 раз при старте)
  const [user, setUser] = useState<User | null>(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? (JSON.parse(saved) as User) : null;
      }
      catch { 
        localStorage.removeItem(STORAGE_KEY);
        return null;
      }
    });

  const login = useCallback((userData: User) => {
    setUser(userData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
    queryClient.clear(); // очищаем кеш запросов
  }, [queryClient]);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Удобный кастомный хук для использования в компонентах
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider');
  }
  return context;
}