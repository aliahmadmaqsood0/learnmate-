import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { AuthProvider } from './context/AuthContext';
import { LearningProvider } from './context/LearningContext';
import { LiveRegion } from './components/common/LiveRegion';
import { useGlobalAccessibilityShortcuts } from './hooks/useKeyboardShortcuts';

import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { UploadPage } from './pages/UploadPage';
import { ConfigureTeachingPage } from './pages/ConfigureTeachingPage';
import { TeachingWorkspacePage } from './pages/TeachingWorkspacePage';
import { NotesPage } from './pages/NotesPage';
import { QuizPage } from './pages/QuizPage';
import { ProgressPage } from './pages/ProgressPage';
import { SettingsPage } from './pages/SettingsPage';

function AppRoutes() {
  const { prefs } = useAccessibility();
  useGlobalAccessibilityShortcuts();

  return (
    <MotionConfig reducedMotion={prefs.reducedMotion ? 'always' : 'user'}>
      <LiveRegion />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/configure" element={<ConfigureTeachingPage />} />
        <Route path="/teach" element={<TeachingWorkspacePage />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <AccessibilityProvider>
      <AuthProvider>
        <LearningProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </LearningProvider>
      </AuthProvider>
    </AccessibilityProvider>
  );
}
