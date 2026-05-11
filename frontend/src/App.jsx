import { Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ActivitiesPage from './pages/ActivitiesPage';
import WorkoutPlayerPage from './pages/WorkoutPlayerPage';
import AchievementsPage from './pages/AchievementsPage';

export default function App() {
  return (
    <ToastProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/workout/:id" element={<WorkoutPlayerPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
        </Routes>
      </Layout>
    </ToastProvider>
  );
}
