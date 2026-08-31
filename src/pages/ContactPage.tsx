import React, { useState } from 'react';
import { PageId } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Linkedin, FileText, ArrowUpRight, Check, Copy, MapPin } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-12 py-4 md:py-8 font-sans max-w-4xl mx-auto">
      
      {/* Page Header */}
      <section className="space-y-4 pb-6 border-b border-[#34383C]">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#85857F]">
          <span>Professional Contact</span>
          <span>•</span>
          <span>Connect</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#F3F1EA]">
          Get in Touch
        </h1>
        <p className="font-serif text-lg text-[#B8B6AE] max-w-2xl leading-relaxed">
          Open for strategic discussions, product management roles, consulting inquiries, and professional collaboration.
        </p>
      </section>

      {/* Main Contact Card */}
      <section className="bg-[#191C1F] border border-[#34383C] rounded-2xl p-8 md:p-12 shadow-xs space-y-10">
        
        {/* Email Focus Box */}
        <div className="space-y-4 pb-8 border-b border-[#34383C]">
          <span className="text-xs font-mono text-[#85857F] uppercase tracking-wider block">
            Primary Email Channel
          </span>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 md:p-6 bg-[#202428] border border-[#34383C] rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#191C1F] border border-[#34383C] rounded-lg text-[#D6B56E]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-[#85857F] block">Email Address</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-serif text-xl sm:text-2xl font-semibold text-[#D6B56E] hover:underline"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D6B56E] text-[#111315] text-xs font-semibold hover:bg-[#c4a35c] transition-colors shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#111315]" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Link Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* LinkedIn Card */}
          <a
            href={PERSONAL_INFO.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 bg-[#202428] border border-[#34383C] rounded-xl flex items-center justify-between hover:border-[#D6B56E]/60 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#191C1F] border border-[#34383C] rounded-lg text-[#D6B56E]">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#F3F1EA] group-hover:text-[#D6B56E] transition-colors">
                  LinkedIn Profile
                </h3>
                <p className="text-xs text-[#85857F]">
                  Connect & View Professional Network
                </p>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-[#85857F] group-hover:text-[#D6B56E] transition-colors" />
          </a>

          {/* Resume Card (DOC-01) */}
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 bg-[#202428] border border-[#34383C] rounded-xl flex items-center justify-between hover:border-[#D6B56E]/60 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#191C1F] border border-[#34383C] rounded-lg text-[#D6B56E]">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#F3F1EA] group-hover:text-[#D6B56E] transition-colors">
                  Resume Document
                </h3>
                <p className="text-xs text-[#85857F]">
                  View & Download Curriculum Vitae (PDF)
                </p>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-[#85857F] group-hover:text-[#D6B56E] transition-colors" />
          </a>

        </div>

        {/* Location Note */}
        <div className="pt-4 border-t border-[#34383C] flex items-center gap-2 text-xs text-[#85857F]">
          <MapPin className="w-4 h-4 text-[#D6B56E]" />
          <span>Based in <strong className="text-[#F3F1EA]">{PERSONAL_INFO.location}</strong></span>
        </div>

      </section>

    </div>
  );
};
