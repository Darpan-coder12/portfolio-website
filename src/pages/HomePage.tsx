import React from 'react';
import { PageId } from '../types';
import { PERSONAL_INFO, WORK_PROJECTS, THINKING_REGISTRY, EXPERIENCE_DATA, KEY_METRICS, BACKGROUND_DATA } from '../data/portfolioData';
import { TechBadge } from '../components/TechBadge';
import { getDriveImageUrl } from '../utils/drive';
import { ArrowRight, FileText, Mail, ArrowUpRight, Compass, BarChart2, Cpu } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const featuredThinking = THINKING_REGISTRY.slice(0, 4);
  const capabilitySkills = BACKGROUND_DATA.skills;

  return (
    <div className="space-y-16 md:space-y-24 py-4 md:py-8 font-sans">
      
      {/* Hero Section */}
      <section className="relative space-y-8">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#202428] border border-[#34383C] rounded-full text-xs font-medium text-[#B8B6AE]">
            <span className="w-2 h-2 rounded-full bg-[#D6B56E]" />
            <span>{PERSONAL_INFO.location}</span>
            <span className="text-[#85857F]">•</span>
            <span>Strategy + Product + Business</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F3F1EA] tracking-tight leading-[1.12]">
            {PERSONAL_INFO.name}
          </h1>

          <p className="font-serif text-xl sm:text-2xl text-[#B8B6AE] font-normal leading-relaxed">
            "{PERSONAL_INFO.shortBio}"
          </p>

          <div className="pt-2 text-sm text-[#85857F] space-y-3 border-l-2 border-[#D6B56E] pl-4 italic">
            <p>
              {PERSONAL_INFO.keyPositioning}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={() => onNavigate('work')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D6B56E] text-[#111315] text-sm font-semibold hover:bg-[#c4a35c] transition-all shadow-sm"
            >
              <span>Explore Selected Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#191C1F] border border-[#34383C] text-[#F3F1EA] text-sm font-medium hover:border-[#D6B56E] hover:text-[#D6B56E] transition-all"
            >
              <FileText className="w-4 h-4 text-[#85857F]" />
              <span>View Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#85857F]" />
            </a>

            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm text-[#B8B6AE] hover:text-[#F3F1EA] font-medium transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Get in Touch</span>
            </button>
          </div>
        </div>
      </section>

      {/* Capabilities & Technical Orientation Section (Prominently placed immediately after Hero) */}
      <section className="space-y-6 pt-2 border-t border-[#34383C]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#85857F]">
              Capabilities Teardown
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#F3F1EA] mt-1">
              Capabilities & Technical Orientation
            </h2>
          </div>
          <button
            onClick={() => onNavigate('background')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6B56E] hover:underline shrink-0"
          >
            <span>View Full Background & Skills</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Capability Cards Grid (3 cards using exact BACKGROUND_DATA.skills and TechBadge) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          
          {/* 1. Strategy & Business */}
          <div className="bg-[#191C1F] p-6 rounded-xl border border-[#34383C] space-y-4 hover:border-[#D6B56E]/40 transition-colors">
            <div className="flex items-center gap-2 pb-3 border-b border-[#34383C]">
              <div className="p-2 rounded-lg bg-[#202428] text-[#D6B56E]">
                <Compass className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-base font-semibold text-[#F3F1EA]">
                {capabilitySkills[0].category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {capabilitySkills[0].items.map((skill) => (
                <TechBadge key={skill} name={skill} />
              ))}
            </div>
          </div>

          {/* 2. Analytics */}
          <div className="bg-[#191C1F] p-6 rounded-xl border border-[#34383C] space-y-4 hover:border-[#D6B56E]/40 transition-colors">
            <div className="flex items-center gap-2 pb-3 border-b border-[#34383C]">
              <div className="p-2 rounded-lg bg-[#202428] text-[#D6B56E]">
                <BarChart2 className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-base font-semibold text-[#F3F1EA]">
                {capabilitySkills[1].category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {capabilitySkills[1].items.map((skill) => (
                <TechBadge key={skill} name={skill} />
              ))}
            </div>
          </div>

          {/* 3. Technology (Conceptual) */}
          <div className="bg-[#191C1F] p-6 rounded-xl border border-[#34383C] space-y-4 hover:border-[#D6B56E]/40 transition-colors">
            <div className="flex items-center gap-2 pb-3 border-b border-[#34383C]">
              <div className="p-2 rounded-lg bg-[#202428] text-[#D6B56E]">
                <Cpu className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-base font-semibold text-[#F3F1EA]">
                {capabilitySkills[2].category}
              </h3>
            </div>
            {capabilitySkills[2].description && (
              <p className="text-[11px] text-[#85857F] leading-relaxed">
                {capabilitySkills[2].description}
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {capabilitySkills[2].items.map((skill) => (
                <TechBadge key={skill} name={skill} />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Measurable Impact & Experience Preview Section */}
      <section className="space-y-6 pt-4 border-t border-[#34383C]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#34383C]">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#85857F]">
              <span>Management Consulting</span>
              <span>•</span>
              <span>DMS Consulting</span>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#F3F1EA] mt-1">
              Measurable Impact & Professional Experience
            </h2>
          </div>
          <button
            onClick={() => onNavigate('experience')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6B56E] hover:underline shrink-0"
          >
            <span>View Full Experience</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quant Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {KEY_METRICS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#191C1F] border border-[#34383C] rounded-xl p-4 md:p-5 space-y-2 hover:border-[#D6B56E]/50 transition-colors shadow-2xs"
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#85857F] block">
                {item.context}
              </span>
              <div className="font-serif text-xl sm:text-2xl font-bold text-[#D6B56E]">
                {item.metric}
              </div>
              <div className="text-xs font-semibold text-[#F3F1EA]">
                {item.label}
              </div>
              <p className="text-[11px] text-[#85857F] leading-tight pt-1 border-t border-[#34383C]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Consulting Role Summary Card */}
        <div className="bg-[#191C1F] border border-[#34383C] rounded-xl p-6 md:p-8 space-y-4 hover:border-[#34383C] transition-all">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-[#34383C]">
            <div>
              <span className="text-xs font-mono text-[#85857F] uppercase tracking-wider">
                Management Consulting Role
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#F3F1EA]">
                {EXPERIENCE_DATA.role} — <span className="text-[#D6B56E]">{EXPERIENCE_DATA.company}</span>
              </h3>
            </div>
            <span className="text-xs font-mono font-medium text-[#85857F]">
              {EXPERIENCE_DATA.dates}
            </span>
          </div>

          <p className="text-xs text-[#B8B6AE] leading-relaxed font-sans">
            Led strategy consulting, corporate transformation, and AI-driven process optimization initiatives across manufacturing and enterprise clients — translating complex business problems into structured software tools, data pipelines, and measurable revenue growth.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              <TechBadge name="Strategy Consulting" />
              <TechBadge name="Product Vision & Strategy" />
              <TechBadge name="Data Analysis" />
              <TechBadge name="Python" />
              <TechBadge name="Microsoft Power BI" />
              <TechBadge name="MySQL" />
            </div>
            <button
              onClick={() => onNavigate('experience')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#D6B56E] hover:underline"
            >
              <span>Read Detailed Case Outcomes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Selected Work Preview Section */}
      <section className="space-y-8 pt-4 border-t border-[#34383C]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#34383C]">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#85857F]">Featured Projects</span>
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#F3F1EA] mt-1">
              Selected Work & Case Studies
            </h2>
          </div>
          <button
            onClick={() => onNavigate('work')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6B56E] hover:underline"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WORK_PROJECTS.map((project) => (
            <div
              key={project.id}
              onClick={() => onNavigate('work')}
              className="group bg-[#191C1F] border border-[#34383C] rounded-xl p-6 transition-all duration-200 hover:border-[#D6B56E]/60 hover:shadow-md cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#85857F] uppercase tracking-wider">
                    {project.evidenceType === 'video' ? 'Interactive Video Showcase' : 
                     project.evidenceType === 'prototype' ? 'Product Design Prototype' : 
                     project.evidenceType === 'nda-flow-diagram' ? 'Enterprise Solution (NDA)' : 'CLI Application Architecture'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#85857F] group-hover:text-[#D6B56E] group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-serif text-xl font-medium text-[#F3F1EA] group-hover:text-[#D6B56E] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-[#B8B6AE] leading-relaxed line-clamp-3 font-sans">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#34383C] flex flex-wrap gap-1.5">
                {project.technology.map((tech) => (
                  <TechBadge key={tech} name={tech} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Thinking Preview Section */}
      <section className="space-y-8 pt-4 border-t border-[#34383C]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#34383C]">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#85857F]">Perspectives & Analysis</span>
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#F3F1EA] mt-1">
              Strategy & Product Thinking
            </h2>
          </div>
          <button
            onClick={() => onNavigate('thinking')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6B56E] hover:underline"
          >
            <span>Explore All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredThinking.map((item) => {
            const thumbSrc = getDriveImageUrl(item.thumbnailUrl);
            return (
              <a
                key={item.id}
                href={item.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#191C1F] border border-[#34383C] rounded-xl overflow-hidden transition-all duration-200 hover:border-[#D6B56E]/60 hover:shadow-md flex flex-col justify-between"
              >
                <div className="aspect-16/10 bg-[#202428] overflow-hidden relative flex items-center justify-center p-2 border-b border-[#34383C]">
                  <img
                    src={thumbSrc}
                    alt={item.title}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <div className="absolute top-2 right-2 p-1 bg-[#191C1F]/90 backdrop-blur-xs rounded-full text-[#F3F1EA] shadow-xs group-hover:text-[#D6B56E]">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-mono text-[#85857F] uppercase tracking-wider block mb-1">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-base font-medium text-[#F3F1EA] leading-snug group-hover:text-[#D6B56E] transition-colors">
                      {item.title}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#85857F] pt-2 border-t border-[#34383C]">
                    <span>Original LinkedIn Post</span>
                    <span className="font-mono">{item.readTime}</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Navigation Callout Banner */}
      <section className="bg-[#191C1F] text-[#F3F1EA] border border-[#34383C] rounded-2xl p-8 md:p-12 space-y-6">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#85857F] font-mono">Overview & Story</span>
          <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug">
            Curious to learn more about my background, consulting experience, and methodology?
          </h2>
          <p className="text-sm text-[#B8B6AE] leading-relaxed">
            From business transformation projects at DMS Strategy & Management Consulting to academic background at PICT Pune, explore full details across dedicated sections.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={() => onNavigate('about')}
            className="px-4 py-2.5 rounded-lg bg-[#D6B56E] text-[#111315] text-xs font-semibold hover:bg-[#c4a35c] transition-colors"
          >
            About Me
          </button>
          <button
            onClick={() => onNavigate('experience')}
            className="px-4 py-2.5 rounded-lg bg-[#202428] border border-[#34383C] text-[#F3F1EA] text-xs font-semibold hover:border-[#D6B56E] transition-colors"
          >
            Consulting Experience
          </button>
          <button
            onClick={() => onNavigate('background')}
            className="px-4 py-2.5 rounded-lg bg-[#202428] border border-[#34383C] text-[#F3F1EA] text-xs font-semibold hover:border-[#D6B56E] transition-colors"
          >
            Education & Leadership
          </button>
        </div>
      </section>

    </div>
  );
};
