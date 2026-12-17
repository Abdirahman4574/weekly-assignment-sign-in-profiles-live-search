import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './core/layout/AppShell';
import { CommunitiesPage } from './core/pages/CommunitiesPage';
import { CommunityPage } from './core/pages/CommunityPage';
import { LoginPage } from './core/pages/LoginPage';
import { RegisterPage } from './core/pages/RegisterPage';
import { ProfilePage } from './core/pages/ProfilePage';
import { NotFoundPage } from './core/pages/NotFoundPage';
import { RequireAuth } from './core/routing/RequireAuth';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/communities" replace />} />
        <Route path="communities" element={<CommunitiesPage />} />
        <Route path="communities/:id" element={<CommunityPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="profile" element={<RequireAuth><ProfilePage /></RequireAuth>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
