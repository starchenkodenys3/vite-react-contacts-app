import { Routes, Route, Navigate } from 'react-router';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from './pages/LoginPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  return (
    <div>
      <Navbar />
      <main style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
        <Routes>
          {/* Публичные маршруты */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/about" element={<AboutPage />} />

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

