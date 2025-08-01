
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Analysis from './pages/Analysis';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import CasesPage from './pages/Cases';
import { AppProvider } from './context/AppContext';
import { PlatformType } from './types';
import SocialNetworkPage from './pages/SocialNetworkPage';
import TrendsPage from './pages/Trends';
import NetworkPage from './pages/Network';
import Sources from './pages/Sources';


const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <Layout>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="analysis" element={<Analysis />} />
              <Route path="trends" element={<TrendsPage />} />
              <Route path="network" element={<NetworkPage />} />
              <Route path="telegram" element={<SocialNetworkPage platform={PlatformType.TELEGRAM} platformName="Telegram" />} />
              <Route path="facebook" element={<SocialNetworkPage platform={PlatformType.FACEBOOK} platformName="Facebook" />} />
              <Route path="youtube" element={<SocialNetworkPage platform={PlatformType.YOUTUBE} platformName="YouTube" />} />
              <Route path="tiktok" element={<SocialNetworkPage platform={PlatformType.TIKTOK} platformName="TikTok" />} />
              <Route path="instagram" element={<SocialNetworkPage platform={PlatformType.INSTAGRAM} platformName="Instagram" />} />
              <Route path="odnoklassniki" element={<SocialNetworkPage platform={PlatformType.ODNOKLASSNIKI} platformName="Odnoklassniki" />} />
              <Route path="cases" element={<CasesPage />} />
              <Route path="reports" element={<Reports />} />
              <Route path="sources" element={<Sources />} />
              <Route path="settings" element={<Settings />} />
            </Routes>
        </Layout>
      </HashRouter>
    </AppProvider>
  );
};

export default App;