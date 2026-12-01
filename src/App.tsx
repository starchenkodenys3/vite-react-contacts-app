import { Routes, Route, Navigate } from 'react-router';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from './pages/LoginPage';
import { ContactsPage } from './pages/ContactsPage';
import { AboutPage } from './pages/AboutPage';
import { ROUTES } from './config/routes';

export default function App() {
  return (
    <div>
      <Navbar />
      <main style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
        <Routes>
          {/* Публичные маршруты */}
          <Route path={ROUTES.login} element={<LoginPage />} />
          <Route path={ROUTES.about} element={<AboutPage />} />

          {/* Приватные маршруты (доступны только после входа) */}
          <Route element={<ProtectedRoute />}>
            <Route path={ ROUTES.contacts} element={<ContactsPage />} />
            <Route path={ROUTES.newContact} element={<h2>Добавление контакта</h2>} />
            <Route path={ ROUTES.editContactPattern } element={<h2>Редактирование контакта</h2>} />
          </Route>

          {/* Редирект со всех остальных адресов */}
          <Route path="*" element={<Navigate to={ROUTES.contacts} replace />} />
        </Routes>
      </main>
    </div>
  );
}

