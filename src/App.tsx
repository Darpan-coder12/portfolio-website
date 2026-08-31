/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { WorkPage } from './pages/WorkPage';
import { ThinkingPage } from './pages/ThinkingPage';
import { BackgroundPage } from './pages/BackgroundPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');

  // Handle Hash Sync for URL & direct page sharing
  useEffect(() => {
    const parseHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
      const validPages: PageId[] = ['home', 'about', 'experience', 'work', 'thinking', 'background', 'contact'];
      if (validPages.includes(hash)) {
        setActivePage(hash);
      }
    };

    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'experience':
        return <ExperiencePage onNavigate={handleNavigate} />;
      case 'work':
        return <WorkPage onNavigate={handleNavigate} />;
      case 'thinking':
        return <ThinkingPage onNavigate={handleNavigate} />;
      case 'background':
        return <BackgroundPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#111315] text-[#F3F1EA] font-sans antialiased">
      {/* Editorial Navigation Bar */}
      <Header activePage={activePage} onNavigate={handleNavigate} />

      {/* Main Page Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <div className="animate-in fade-in duration-300">
          {renderPage()}
        </div>
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
