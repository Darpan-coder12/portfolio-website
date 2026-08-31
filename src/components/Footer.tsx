import React, { useState } from 'react';
import { PageId } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Linkedin, FileText, ArrowUpRight, Check, Copy, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const navPages: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'thinking', label: 'Thinking' },
    { id: 'background', label: 'Background' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="w-full bg-[#191C1F] text-[#F3F1EA] pt-16 pb-12 font-sans border-t border-[#34383C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#34383C]">
          
          {/* Main Info Branding */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-[#F3F1EA]">
              {PERSONAL_INFO.name}
            </h3>
            <p className="text-xs uppercase tracking-widest text-[#85857F] font-medium">
              {PERSONAL_INFO.primaryIdentity}
            </p>
            <p className="text-sm text-[#B8B6AE] font-serif leading-relaxed max-w-sm">
              {PERSONAL_INFO.shortBio}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#85857F] pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#85857F]" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          {/* Quick Page Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-wider text-[#85857F] font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {navPages.map((page) => (
                <li key={page.id}>
                  <button
                    onClick={() => {
                      onNavigate(page.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-[#B8B6AE] hover:text-[#D6B56E] transition-colors"
                  >
                    {page.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Channels */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-wider text-[#85857F] font-semibold">
              Connect & Profile
            </h4>
            
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2 text-sm text-[#D6B56E] hover:underline decoration-[#34383C] underline-offset-4 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#85857F]" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
                <button
                  onClick={copyEmail}
                  className="p-1.5 text-[#85857F] hover:text-[#F3F1EA] hover:bg-[#202428] rounded transition-colors"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#7FBF9A]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div>
                <a
                  href={PERSONAL_INFO.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#B8B6AE] hover:text-[#D6B56E] transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#85857F]" />
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#85857F]" />
                </a>
              </div>

              <div>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#B8B6AE] hover:text-[#D6B56E] transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#85857F]" />
                  <span>Resume (PDF Document)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#85857F]" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Sub Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#85857F] gap-4">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="font-serif italic text-[#B8B6AE]">
            Strategy + Product + Business — Pune, India
          </p>
        </div>
      </div>
    </footer>
  );
};
