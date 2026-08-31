import React from 'react';
import { PageId } from '../types';
import { WORK_PROJECTS } from '../data/portfolioData';
import { TechBadge } from '../components/TechBadge';
import { FlowDiagram } from '../components/FlowDiagram';
import { VideoShowcase } from '../components/VideoModal';
import { ArrowUpRight, ShieldAlert, Monitor } from 'lucide-react';

interface WorkPageProps {
  onNavigate: (page: PageId) => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-4 md:py-8 font-sans max-w-5xl mx-auto">
      
      {/* Page Introduction */}
      <section className="space-y-4 pb-6 border-b border-[#34383C]">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#85857F]">
          <span>Portfolio Work</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#F3F1EA]">
          Product & Strategy Projects
        </h1>
        <p className="font-serif text-lg text-[#B8B6AE] max-w-3xl leading-relaxed">
          Detailed case studies across Power BI analytics, EdTech product management, enterprise business automation, and more.
        </p>
      </section>

      {/* Projects Showcase Stack */}
      <div className="space-y-16">
        {WORK_PROJECTS.map((project, index) => (
          <article
            key={project.id}
            id={project.id}
            className="bg-[#191C1F] border border-[#34383C] rounded-2xl p-6 md:p-10 shadow-xs space-y-8 transition-all hover:border-[#34383C]"
          >
            {/* Project Header & Metadata */}
            <div className="space-y-3 pb-6 border-b border-[#34383C]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-[#85857F] uppercase tracking-wider">
                  Project 0{index + 1}
                </span>
                <span className="px-3 py-1 bg-[#202428] border border-[#34383C] text-[#D6B56E] text-xs rounded-full font-mono">
                  {project.evidenceType === 'flow-diagram' ? 'CLI System Architecture' :
                   project.evidenceType === 'video' ? 'Interactive Video Showcase' :
                   project.evidenceType === 'prototype' ? 'Product Design Prototype' : 'Enterprise Tool (NDA Protected)'}
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F3F1EA]">
                {project.title}
              </h2>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 pt-1">
                {project.technology.map((tech) => (
                  <TechBadge key={tech} name={tech} />
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#85857F]">
                Project Background & Overview
              </h3>
              <div className="text-sm text-[#B8B6AE] leading-relaxed whitespace-pre-line font-sans">
                {project.description}
              </div>
            </div>

            {/* Evidence Rendering */}
            <div className="space-y-4 pt-4 border-t border-[#34383C]">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#85857F]">
                Project Evidence & Verification
              </h3>

              {/* Case 1: Flow Diagram (EaseData) */}
              {project.evidenceType === 'flow-diagram' && project.flowSteps && (
                <FlowDiagram
                  steps={project.flowSteps}
                  title="EaseData CLI Logic & Data Management Architecture"
                />
              )}

              {/* Case 2: Video Showcase (Power BI E-commerce) */}
              {project.evidenceType === 'video' && project.evidenceUrl && (
                <VideoShowcase
                  videoUrl={project.evidenceUrl}
                  title={project.title}
                />
              )}

              {/* Case 3: Prototype Showcase (Learnify) */}
              {project.evidenceType === 'prototype' && project.evidenceUrl && (
                <div className="bg-[#202428] border border-[#34383C] rounded-xl p-6 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Monitor className="w-4 h-4 text-[#D6B56E]" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#F3F1EA]">
                        Interactive Product Prototype & UX Journey
                      </span>
                    </div>
                    <a
                      href={project.evidenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#D6B56E] text-[#111315] rounded-md text-xs font-semibold hover:bg-[#c4a35c] transition-colors"
                    >
                      <span>Launch Interactive Prototype</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Embedded Iframe Preview */}
                  <div className="relative aspect-video w-full bg-[#111315] rounded-lg overflow-hidden border border-[#34383C] shadow-inner">
                    <iframe
                      src={project.evidenceUrl}
                      title="Learnify Prototype Preview"
                      className="w-full h-full border-0"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-xs text-[#85857F]">
                    Live interactive prototype hosted on Vercel: <a href={project.evidenceUrl} target="_blank" rel="noopener noreferrer" className="underline font-mono text-[#D6B56E]">{project.evidenceUrl}</a>
                  </p>
                </div>
              )}

              {/* Case 4: NDA Flow Diagram (Customer Grading Tool) */}
              {project.evidenceType === 'nda-flow-diagram' && project.flowSteps && (
                <div className="space-y-4">
                  <div className="p-4 bg-[#202428] border border-[#34383C] rounded-lg text-xs text-[#D6B56E] flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-[#D6B56E] shrink-0 mt-0.5" />
                    <span>{project.ndaNote}</span>
                  </div>
                  <FlowDiagram
                    steps={project.flowSteps}
                    title="Customer Grading & Risk Processing System Logic"
                    isNda={true}
                  />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Navigation Footer */}
      <div className="pt-8 border-t border-[#34383C] flex flex-wrap justify-between items-center gap-4">
        <button
          onClick={() => onNavigate('thinking')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D6B56E] text-[#111315] text-xs font-semibold hover:bg-[#c4a35c] transition-colors"
        >
          <span>Explore Thinking & Articles</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
        <button
          onClick={() => onNavigate('experience')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#191C1F] border border-[#34383C] text-[#F3F1EA] text-xs font-semibold hover:border-[#D6B56E] transition-colors"
        >
          <span>Review Consulting Work</span>
        </button>
      </div>

    </div>
  );
};
