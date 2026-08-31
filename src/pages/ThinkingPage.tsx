import React from 'react';
import { PageId } from '../types';
import { THINKING_REGISTRY, PERSONAL_INFO } from '../data/portfolioData';
import { getDriveImageUrl } from '../utils/drive';
import { ArrowUpRight, BookOpen, Linkedin } from 'lucide-react';

interface ThinkingPageProps {
  onNavigate: (page: PageId) => void;
}

export const ThinkingPage: React.FC<ThinkingPageProps> = () => {
  return (
    <div className="space-y-12 py-4 md:py-8 font-sans max-w-6xl mx-auto">
      
      {/* Editorial Page Header & Introduction */}
      <section className="space-y-4 pb-8 border-b border-[#34383C]">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#85857F]">
          <span>Strategy & Product Editorial</span>
          <span>•</span>
          <span>Published Insights</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#F3F1EA]">
          Perspectives & Thinking
        </h1>
        <p className="font-serif text-lg md:text-xl text-[#B8B6AE] leading-relaxed max-w-3xl">
          A curated collection of observations, business case teardowns, and analytical perspectives across business strategy, product management, technology adoption, and industrial policy.
        </p>
        <div className="pt-2 flex items-center gap-3 text-xs text-[#85857F]">
          <BookOpen className="w-4 h-4 text-[#D6B56E]" />
          <span>Curated editorial presentation layer linking directly to original posts on LinkedIn.</span>
        </div>
      </section>

      {/* Thinking Posts Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {THINKING_REGISTRY.map((item) => {
          const thumbSrc = getDriveImageUrl(item.thumbnailUrl);

          return (
            <a
              key={item.id}
              href={item.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#191C1F] border border-[#34383C] rounded-xl overflow-hidden transition-all duration-300 hover:border-[#D6B56E]/60 hover:shadow-lg flex flex-col justify-between"
            >
              {/* Thumbnail Container */}
              <div className="aspect-16/10 bg-[#202428] overflow-hidden relative border-b border-[#34383C] flex items-center justify-center p-2">
                <img
                  src={thumbSrc}
                  alt={item.title}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                
                {/* Index & External Badge */}
                <div className="absolute top-3 left-3 px-2 py-0.5 bg-[#191C1F]/90 backdrop-blur-xs border border-[#34383C] rounded text-[10px] font-mono font-bold text-[#F3F1EA]">
                  {item.id}
                </div>
                
                <div className="absolute top-3 right-3 p-1.5 bg-[#191C1F]/90 backdrop-blur-xs rounded-full text-[#F3F1EA] shadow-xs group-hover:bg-[#D6B56E] group-hover:text-[#111315] transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#85857F] block">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-[#F3F1EA] leading-snug group-hover:text-[#D6B56E] transition-colors">
                    {item.title}
                  </h3>
                </div>

                <div className="pt-4 border-t border-[#34383C] flex items-center justify-between text-xs text-[#85857F]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#B8B6AE] group-hover:text-[#F3F1EA]">
                    <Linkedin className="w-3.5 h-3.5 text-[#D6B56E]" />
                    <span>Read on LinkedIn</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#85857F]">{item.readTime}</span>
                </div>
              </div>
            </a>
          );
        })}
      </section>

      {/* External Profile Banner */}
      <section className="bg-[#191C1F] border border-[#34383C] rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h3 className="font-serif text-xl font-semibold text-[#F3F1EA]">
            Follow Darpan on LinkedIn
          </h3>
          <p className="text-xs text-[#B8B6AE] max-w-xl leading-relaxed">
            I regularly publish strategic teardowns, product analysis, and observations on market trends. Connect directly on LinkedIn to stay updated.
          </p>
        </div>
        <a
          href={PERSONAL_INFO.linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D6B56E] text-[#111315] text-xs font-semibold hover:bg-[#c4a35c] transition-colors shrink-0"
        >
          <Linkedin className="w-4 h-4" />
          <span>Visit LinkedIn Profile</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </section>

    </div>
  );
};
