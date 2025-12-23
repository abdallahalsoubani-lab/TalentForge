import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import OrgDesignPage from './pages/OrgDesignPage';
import WorkforcePlanningPage from './pages/WorkforcePlanningPage';
import JobArchitectPage from './pages/JobArchitectPage';
import SkillSensePage from './pages/SkillSensePage';
import PathwayNavigatorPage from './pages/PathwayNavigatorPage';
import SettingsPage from './pages/SettingsPage';
import AIAssistantPage from './pages/AIAssistantPage';
import LoginPage from './pages/LoginPage';
import { useAuthStore } from './stores/authStore';

function App() {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </>
    );
  }

  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="org-design" element={<OrgDesignPage />} />
          <Route path="workforce-planning" element={<WorkforcePlanningPage />} />
          <Route path="job-architect" element={<JobArchitectPage />} />
          <Route path="skill-sense" element={<SkillSensePage />} />
          <Route path="pathway-navigator" element={<PathwayNavigatorPage />} />
          <Route path="ai-assistant" element={<AIAssistantPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="/login" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
