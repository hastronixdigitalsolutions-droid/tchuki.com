import React, { Suspense, lazy, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';

import { CorporateHome } from './components/home/CorporateHome';

import { AboutPage } from './components/pages/AboutPage';
import { BusinessesPage } from './components/pages/BusinessesPage';
import { BusinessDetailPage } from './components/pages/BusinessDetailPage';
import { ServicesPage } from './components/pages/ServicesPage';
import { ProjectsPage } from './components/pages/ProjectsPage';
import { InsightsPage } from './components/pages/InsightsPage';
import { ContactPage } from './components/pages/ContactPage';

const AdminLogin = lazy(() => import('./components/admin/AdminLogin').then((module) => ({ default: module.AdminLogin })));
const AdminLayout = lazy(() => import('./components/admin/AdminLayout').then((module) => ({ default: module.AdminLayout })));

const AdminLoading = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#F5F7F5] text-sm font-medium text-[#69756D]">
    Loading administration…
  </div>
);

function MainApp() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [detailSlug, setDetailSlug] = useState<string>('tchuki-farms');
  const { isAuthenticated } = useAuth();

  const handleNavigate = (view: string, slug?: string) => {
    if (slug) {
      setDetailSlug(slug);
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If on admin view
  if (currentView === 'admin') {
    if (!isAuthenticated) {
      return (
        <Suspense fallback={<AdminLoading />}>
        <AdminLogin
          onSuccess={() => setCurrentView('admin')}
          onBackToPublic={() => setCurrentView('home')}
        />
        </Suspense>
      );
    }
    return (
      <Suspense fallback={<AdminLoading />}>
        <AdminLayout onBackToPublic={() => setCurrentView('home')} />
      </Suspense>
    );
  }

  if (currentView === 'admin-login') {
    return (
      <Suspense fallback={<AdminLoading />}>
      <AdminLogin
        onSuccess={() => setCurrentView('admin')}
        onBackToPublic={() => setCurrentView('home')}
      />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#18251E] flex flex-col font-sans selection:bg-[#C6A15B] selection:text-[#103D2B]">
      {/* Top Navigation */}
      <Navbar currentView={currentView} onNavigate={handleNavigate} />

      {/* Main Page Routing */}
      <main className="flex-1">
        {currentView === 'home' && (
          <CorporateHome onNavigate={handleNavigate} />
        )}

        {currentView === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {currentView === 'businesses' && <BusinessesPage onNavigate={handleNavigate} />}

        {currentView === 'business-detail' && (
          <BusinessDetailPage businessSlug={detailSlug} onNavigate={handleNavigate} />
        )}

        {currentView === 'services' && <ServicesPage onNavigate={handleNavigate} />}

        {currentView === 'projects' && <ProjectsPage onNavigate={handleNavigate} />}

        {currentView === 'insights' && (
          <InsightsPage initialSlug={detailSlug} onNavigate={handleNavigate} />
        )}

        {currentView === 'contact' && <ContactPage />}
      </main>

      {/* Corporate Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <MainApp />
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

