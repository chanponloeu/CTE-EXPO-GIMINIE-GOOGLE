import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './hooks/useLanguage';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ExpoDetailPage from './pages/ExpoDetailPage';
import ExhibitorsPage from './pages/ExhibitorsPage';
import ContactPage from './pages/ContactPage';
import VendorDashboardPage from './pages/VendorDashboardPage';
import SocialChatWidget from './components/SocialChatWidget';
import ConferencePage from './pages/ConferencePage';
import SponsorsPage from './pages/SponsorsPage';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <HashRouter>
        <div className="flex flex-col min-h-screen bg-neutral-100 text-neutral-800 font-sans">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/floor-plan/:expoId" element={<ExpoDetailPage />} />
              <Route path="/exhibitors" element={<ExhibitorsPage />} />
              <Route path="/conference" element={<ConferencePage />} />
              <Route path="/sponsors" element={<SponsorsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/vendor/dashboard" element={<VendorDashboardPage />} />
            </Routes>
          </main>
          <Footer />
          <SocialChatWidget />
        </div>
      </HashRouter>
    </LanguageProvider>
  );
};

export default App;