import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { FileText, Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'thinking', label: 'Thinking' },
  { id: 'background', label: 'Background' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#111315]/95 backdrop-blur-md border-b border-[#34383C] shadow-xs py-3.5'
          : 'bg-[#111315] border-b border-[#34383C]/70 py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Identity Brand */}
        <button
          onClick={() => handleNavClick('home')}
          className="group flex flex-col text-left focus:outline-none focus:ring-2 focus:ring-[#D6B56E] rounded-sm p-0.5"
        >
          <span className="font-serif text-xl md:text-2xl font-semibold text-[#F3F1EA] tracking-tight group-hover:text-[#D6B56E] transition-colors">
            {PERSONAL_INFO.name}
          </span>
          <span className="text-[11px] uppercase tracking-widest text-[#85857F] font-sans font-medium">
            {PERSONAL_INFO.primaryIdentity}
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-1.5 text-xs font-sans font-medium transition-all rounded-md ${
                  isActive
                    ? 'text-[#F3F1EA] font-semibold bg-[#202428] border border-[#34383C]'
                    : 'text-[#B8B6AE] hover:text-[#F3F1EA] hover:bg-[#191C1F]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop Action (Resume Direct Link) */}
        <div className="hidden lg:flex items-center space-x-3">
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F3F1EA] bg-[#191C1F] border border-[#34383C] rounded-md hover:border-[#D6B56E] hover:text-[#D6B56E] transition-all shadow-2xs"
          >
            <FileText className="w-3.5 h-3.5 text-[#85857F]" />
            <span>Resume</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-xs text-[#F3F1EA] bg-[#191C1F] border border-[#34383C] rounded-md hover:bg-[#202428]"
            title="Resume"
          >
            <FileText className="w-4 h-4" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#F3F1EA] hover:bg-[#202428] rounded-md transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#191C1F] border-b border-[#34383C] px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-sans font-medium transition-colors ${
                    isActive
                      ? 'bg-[#D6B56E] text-[#111315] font-semibold'
                      : 'text-[#B8B6AE] hover:bg-[#202428] hover:text-[#F3F1EA]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="pt-3 border-t border-[#34383C] flex items-center justify-between">
            <span className="text-xs text-[#85857F]">{PERSONAL_INFO.location}</span>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#D6B56E] font-semibold underline"
            >
              <span>View Resume (PDF)</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
