import { Routes, Route, Navigate } from 'react-router';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { GuestRoute } from './components/GuestRoute';
import { LoginPage } from './pages/LoginPage';
import { ContactsPage } from './pages/ContactsPage'; 
import { ContactFormPage } from './pages/ContactFormPage';
import { AboutPage } from './pages/AboutPage';
import { LogoutPage } from './pages/LogoutPage';
import { ROUTES } from './config/routes';

export default function App() {
  return (
    <div>
      <Navbar />
      <main style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
        <Routes>
          {/* Доступно только не авторизировнным */}
          <Route element={<GuestRoute />}>
            <Route path={ROUTES.login} element={<LoginPage />} />
          </Route>

          {/* Приватные маршруты (доступны только после входа) */}
          <Route element={<ProtectedRoute />}>
            <Route path={ ROUTES.contacts} element={<ContactsPage />} />
            <Route path={ROUTES.newContact} element={<ContactFormPage />} />
            <Route path={ROUTES.editContactPattern} element={<ContactFormPage />} />
            <Route path={ROUTES.logout} element={ <LogoutPage /> } />
          </Route>

          {/* Досткпно всем */}
          <Route path={ROUTES.about} element={<AboutPage />} />

          {/* Редирект со всех остальных адресов */}
          <Route path="*" element={<Navigate to={ROUTES.contacts} replace />} />
        </Routes>
      </main>
    </div>
  );
}

