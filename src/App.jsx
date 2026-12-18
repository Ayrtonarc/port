import React, { lazy, Suspense } from 'react';
import { HashRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import useDocumentTitle from './utils/useDocumentTitle';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));
const Services = lazy(() => import('./pages/Services'));
const NotFound = lazy(() => import('./pages/NotFound'));

const RouteFallback = () => {
  const { t } = useTranslation();
  return (
    <div className="page-shell" style={{ paddingTop: '4rem', textAlign: 'center', color: 'var(--muted)' }}>
      {t('common.loading')}
    </div>
  );
};

function AppRoutes() {
  const location = useLocation();
  useDocumentTitle();

  return (
    <ErrorBoundary key={location.pathname}>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="app-shell">
          <Navbar />
          <div className="app-content">
            <AppRoutes />
          </div>
          <Footer />
      </div>
    </Router>
  );
}

export default App;
