import { Routes, Route, Navigate } from 'react-router';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';

export default function App() {
  return (
    <div>
      <Navbar />
      <main style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
        <Routes>
          {/* Публичные маршруты */}
          <Route path="/login" element={<h2>Страница входа и регистрации</h2>} />
          <Route path="/about" element={<h2>О программе</h2>} />

          {/* Приватные маршруты (доступны только после входа) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/contacts" element={<h2>Список контактов</h2>} />
            <Route path="/contacts/new" element={<h2>Добавление контакта</h2>} />
            <Route path="/contacts/:id/edit" element={<h2>Редактирование контакта</h2>} />
          </Route>

          {/* Редирект со всех остальных адресов */}
          <Route path="*" element={<Navigate to="/contacts" replace />} />
        </Routes>
      </main>
    </div>
  );
}

