import React from 'react';
import { PageId } from '../types';
import { EXPERIENCE_DATA, KEY_METRICS } from '../data/portfolioData';
import { renderHighlightedText } from '../utils/metricHighlighter';
import { Calendar, MapPin, TrendingUp, Cpu, Wrench, CheckCircle, ArrowRight } from 'lucide-react';

interface ExperiencePageProps {
  onNavigate: (page: PageId) => void;
}

export const ExperiencePage: React.FC<ExperiencePageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-12 py-4 md:py-8 font-sans max-w-5xl mx-auto">
      
      {/* Header Introduction */}
      <section className="space-y-4 pb-6 border-b border-[#34383C]">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#85857F]">
          <span>Professional Experience</span>
          <span>•</span>
          <span>DMS Consulting</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#F3F1EA]">
          Strategy & Management Consulting
        </h1>
        <p className="font-serif text-lg text-[#B8B6AE] max-w-3xl leading-relaxed">
          Driving measurable business outcomes through strategic analysis, corporate transformation, and applied AI automation.
        </p>
      </section>

      {/* Core Methodology Theme Flow */}
      <section className="bg-[#191C1F] border border-[#34383C] rounded-xl p-6 md:p-8 space-y-4">
        <span className="text-xs font-mono uppercase tracking-wider text-[#85857F]">
          Core Experience Methodology
        </span>
        <div className="flex flex-wrap items-center gap-2 md:gap-3 text-xs md:text-sm font-serif text-[#F3F1EA] font-medium">
          <span className="px-3 py-1.5 bg-[#202428] rounded border border-[#34383C]">Business Problem</span>
          <span className="text-[#85857F]">→</span>
          <span className="px-3 py-1.5 bg-[#202428] rounded border border-[#34383C]">Strategy</span>
          <span className="text-[#85857F]">→</span>
          <span className="px-3 py-1.5 bg-[#202428] rounded border border-[#34383C]">Data</span>
          <span className="text-[#85857F]">→</span>
          <span className="px-3 py-1.5 bg-[#202428] rounded border border-[#34383C]">Technology / AI</span>
          <span className="text-[#85857F]">→</span>
          <span className="px-3 py-1.5 bg-[#202428] rounded border border-[#34383C]">Process Improvement</span>
          <span className="text-[#85857F]">→</span>
          <span className="px-3 py-1.5 bg-[#D6B56E] text-[#111315] font-semibold rounded">Measurable Business Outcome</span>
        </div>
      </section>

      {/* Key Quantitative Impact Highlights Banner */}
      <section className="space-y-3">
        <span className="text-xs font-mono uppercase tracking-wider text-[#85857F] block">
          Key Measurable Outcomes at a Glance
        </span>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {KEY_METRICS.map((item, idx) => (
            <div key={idx} className="bg-[#191C1F] border border-[#34383C] rounded-xl p-4 space-y-1.5 shadow-2xs">
              <span className="text-[10px] font-mono text-[#85857F] uppercase block">{item.context}</span>
              <div className="font-serif text-xl sm:text-2xl font-bold text-[#D6B56E]">{item.metric}</div>
              <div className="text-xs font-semibold text-[#F3F1EA]">{item.label}</div>
              <div className="text-[11px] text-[#85857F] pt-1 border-t border-[#34383C]">{item.description}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Consulting Position Card */}
      <section className="bg-[#191C1F] border border-[#34383C] rounded-xl overflow-hidden shadow-xs space-y-8 p-6 md:p-10">
        
        {/* Role & Company Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#34383C]">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#85857F] uppercase tracking-wider">
              Management Consulting Role
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#F3F1EA]">
              {EXPERIENCE_DATA.role}
            </h2>
            <p className="text-base text-[#D6B56E] font-serif font-medium">
              {EXPERIENCE_DATA.company}
            </p>
          </div>
          
          <div className="space-y-1 text-xs text-[#85857F] md:text-right">
            <div className="flex items-center md:justify-end gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#85857F]" />
              <span className="font-mono text-[#F3F1EA] font-semibold">{EXPERIENCE_DATA.dates}</span>
            </div>
            <div className="flex items-center md:justify-end gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#85857F]" />
              <span>{EXPERIENCE_DATA.location}</span>
            </div>
          </div>
        </div>

        {/* Detailed Highlight Categories */}
        <div className="grid grid-cols-1 gap-10">
          
          {/* Category 1: Strategy & Transformation */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#202428] text-[#D6B56E] border border-[#34383C]">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[#F3F1EA]">
                Strategy & Business Transformation
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {EXPERIENCE_DATA.highlights[0].items.map((item, idx) => (
                <div key={idx} className="bg-[#202428] p-4 rounded-lg border border-[#34383C] flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-[#7FBF9A] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#B8B6AE] leading-relaxed">
                    {renderHighlightedText(item)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Category 2: AI Strategy & Automation */}
          <div className="space-y-4 pt-6 border-t border-[#34383C]">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#202428] text-[#D6B56E] border border-[#34383C]">
                <Cpu className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[#F3F1EA]">
                AI Strategy & Process Automation
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {EXPERIENCE_DATA.highlights[1].items.map((item, idx) => (
                <div key={idx} className="bg-[#202428] p-4 rounded-lg border border-[#34383C] flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-[#7FBF9A] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#B8B6AE] leading-relaxed">
                    {renderHighlightedText(item)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Category 3: Software / Business Tools */}
          <div className="space-y-4 pt-6 border-t border-[#34383C]">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#202428] text-[#D6B56E] border border-[#34383C]">
                <Wrench className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[#F3F1EA]">
                Software & Business Tools Development
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {EXPERIENCE_DATA.highlights[2].items.map((item, idx) => (
                <div key={idx} className="bg-[#202428] p-4 rounded-lg border border-[#34383C] flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-[#7FBF9A] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#B8B6AE] leading-relaxed">
                    {renderHighlightedText(item)}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </section>

      {/* Navigation Footer */}
      <div className="pt-4 flex flex-wrap justify-between items-center gap-4">
        <button
          onClick={() => onNavigate('work')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D6B56E] text-[#111315] text-xs font-semibold hover:bg-[#c4a35c] transition-colors"
        >
          <span>See Related Work & Tools</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          onClick={() => onNavigate('background')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#191C1F] border border-[#34383C] text-[#F3F1EA] text-xs font-semibold hover:border-[#D6B56E] transition-colors"
        >
          <span>View Background & Skills</span>
        </button>
      </div>

    </div>
  );
};
