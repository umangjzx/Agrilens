import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Onboarding from './pages/Onboarding';
import ProtectedRoute from './components/ui/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

import Overview from './pages/dashboard/Overview';
import MyFarm from './pages/dashboard/MyFarm';
import CropRecommendation from './pages/dashboard/CropRecommendation';
import DiseaseDetection from './pages/dashboard/DiseaseDetection';
import SoilAnalysis from './pages/dashboard/SoilAnalysis';
import Weather from './pages/dashboard/Weather';
import Irrigation from './pages/dashboard/Irrigation';
import YieldPrediction from './pages/dashboard/YieldPrediction';
import Market from './pages/dashboard/Market';
import Schemes from './pages/dashboard/Schemes';
import Analytics from './pages/dashboard/Analytics';
import Settings from './pages/dashboard/Settings';
import Notifications from './pages/dashboard/Notifications';

function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 40 }}>404</h1>
      <p className="text-soft">This page doesn't exist.</p>
      <a href="/" className="btn btn-primary">Back to Home</a>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />

      <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<Overview />} />
        <Route path="farm" element={<MyFarm />} />
        <Route path="crops" element={<CropRecommendation />} />
        <Route path="disease-detection" element={<DiseaseDetection />} />
        <Route path="soil-analysis" element={<SoilAnalysis />} />
        <Route path="weather" element={<Weather />} />
        <Route path="irrigation" element={<Irrigation />} />
        <Route path="yield-prediction" element={<YieldPrediction />} />
        <Route path="market" element={<Market />} />
        <Route path="schemes" element={<Schemes />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
        <Route path="notifications" element={<Notifications />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
