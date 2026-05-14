import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LandingPage } from '../pages/LandingPage'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'
import { ProjectsListPage } from '../pages/ProjectsListPage'
import { ProjectCreatePage } from '../pages/ProjectCreatePage'
import { JobCreatePage } from '../pages/JobCreatePage'
import { ProtectedRoute } from './ProtectedRoute'

function Protected({ children }: { children: React.ReactNode }) {
  return <ProtectedRoute>{children}</ProtectedRoute>
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Protected><DashboardPage /></Protected>} />
        <Route path="/projects" element={<Protected><ProjectsListPage /></Protected>} />
        <Route path="/projects/new" element={<Protected><ProjectCreatePage /></Protected>} />
        <Route path="/projects/:projectId/jobs/new" element={<Protected><JobCreatePage /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
