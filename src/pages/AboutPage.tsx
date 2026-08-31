import React from 'react';
import { PageId } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { BookOpen, Compass, Cpu, MessageSquare, Lightbulb, ArrowRight, MapPin, GraduationCap } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-4 md:py-8 font-sans max-w-5xl mx-auto">
      
      {/* Header Introduction */}
      <section className="space-y-4 pb-6 border-b border-[#34383C]">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#85857F]">
          <span>About Darpan</span>
          <span>•</span>
          <span>Story & Philosophy</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#F3F1EA]">
          Bridging Strategy, Product Thinking & Analysis
        </h1>
        <p className="font-serif text-lg md:text-xl text-[#B8B6AE] leading-relaxed max-w-3xl">
          Understanding who I am professionally, what I genuinely care about, and how I approach complex business problems.
        </p>
      </section>

      {/* Main Narrative & Sidebar Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Sidebar Info Card (No Profile Photo) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#191C1F] p-6 rounded-2xl border border-[#34383C] space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#85857F]">
                Professional Identity
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#F3F1EA]">{PERSONAL_INFO.name}</h3>
              <p className="text-xs text-[#D6B56E] font-medium">{PERSONAL_INFO.primaryIdentity}</p>
            </div>

            <div className="pt-3 border-t border-[#34383C] space-y-2 text-xs text-[#B8B6AE]">
              <div className="flex items-center gap-2 text-[#85857F]">
                <MapPin className="w-3.5 h-3.5 text-[#D6B56E]" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2 text-[#85857F]">
                <GraduationCap className="w-3.5 h-3.5 text-[#D6B56E]" />
                <span>PICT Pune (Computer Engineering, 2025)</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#34383C] flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 bg-[#202428] text-[#B8B6AE] text-[11px] font-mono rounded border border-[#34383C]">Strategy</span>
              <span className="px-2.5 py-1 bg-[#202428] text-[#B8B6AE] text-[11px] font-mono rounded border border-[#34383C]">Product</span>
              <span className="px-2.5 py-1 bg-[#202428] text-[#B8B6AE] text-[11px] font-mono rounded border border-[#34383C]">Analytics</span>
            </div>
          </div>

          <div className="bg-[#191C1F] border border-[#34383C] rounded-xl p-5 space-y-3 text-xs text-[#B8B6AE]">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#F3F1EA] font-semibold">
              Academic Background
            </h4>
            <p className="font-medium text-[#F3F1EA]">
              Bachelor of Engineering — Computer Engineering
            </p>
            <p className="text-[#85857F]">
              Pune Institute of Computer Technology (PICT), Pune (Graduated 2025).
            </p>
          </div>
        </div>

        {/* Story & Thinking Content */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Underlying Trait Loop Visual */}
          <div className="bg-[#191C1F] border border-[#34383C] rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#85857F] uppercase tracking-wider">
              <Lightbulb className="w-4 h-4 text-[#D6B56E]" />
              <span>Underlying Mental Model</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm font-serif font-medium text-[#F3F1EA]">
              <span className="px-3 py-1.5 bg-[#202428] rounded-md border border-[#34383C]">Curiosity</span>
              <span className="text-[#85857F]">→</span>
              <span className="px-3 py-1.5 bg-[#202428] rounded-md border border-[#34383C]">Learn Broadly</span>
              <span className="text-[#85857F]">→</span>
              <span className="px-3 py-1.5 bg-[#202428] rounded-md border border-[#34383C]">Connect Information</span>
              <span className="text-[#85857F]">→</span>
              <span className="px-3 py-1.5 bg-[#202428] rounded-md border border-[#34383C]">Understand Big Picture</span>
              <span className="text-[#85857F]">→</span>
              <span className="px-3 py-1.5 bg-[#D6B56E] text-[#111315] font-semibold rounded-md">Form View & Articulate</span>
            </div>
          </div>

          {/* Broad Curiosity & Learning */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#F3F1EA]">
              <BookOpen className="w-5 h-5 text-[#D6B56E]" />
              <h3 className="font-serif text-xl font-medium">Broad Curiosity & Interdisciplinary Learning</h3>
            </div>
            <p className="text-sm text-[#B8B6AE] leading-relaxed">
              I read widely across business, economics, finance, demographics, technology, policies, and management. I genuinely enjoy learning across disciplines rather than remaining limited to one narrow domain. My natural inclination is to understand why things work the way they do, uncovering the structural drivers behind industries and decisions.
            </p>
          </div>

          {/* Business & Strategic Thinking */}
          <div className="space-y-3 pt-6 border-t border-[#34383C]">
            <div className="flex items-center gap-2 text-[#F3F1EA]">
              <Compass className="w-5 h-5 text-[#D6B56E]" />
              <h3 className="font-serif text-xl font-medium">Business & Strategic Thinking</h3>
            </div>
            <p className="text-sm text-[#B8B6AE] leading-relaxed">
              I enjoy studying companies, sectors, and economies. By connecting economics, geography, history, and demographics, I aim to understand why firms and sectors succeed or fail. I am naturally curious about how large organizations operate across sales, finance, corporate business strategy, and new ventures.
            </p>
          </div>

          {/* Technology Curiosity */}
          <div className="space-y-3 pt-6 border-t border-[#34383C]">
            <div className="flex items-center gap-2 text-[#F3F1EA]">
              <Cpu className="w-5 h-5 text-[#D6B56E]" />
              <h3 className="font-serif text-xl font-medium">Applied Technology Curiosity</h3>
            </div>
            <p className="text-sm text-[#B8B6AE] leading-relaxed">
              Rather than aspiring to be a deep technical software practitioner, I view technology through a strategic lens. I enjoy conceptually understanding how software, AI, technology stacks, and data architectures function — specifically evaluating their business implications, operational leverage, and product viability.
            </p>
          </div>

          {/* Communication */}
          <div className="space-y-3 pt-6 border-t border-[#34383C]">
            <div className="flex items-center gap-2 text-[#F3F1EA]">
              <MessageSquare className="w-5 h-5 text-[#D6B56E]" />
              <h3 className="font-serif text-xl font-medium">Communication & Debating</h3>
            </div>
            <p className="text-sm text-[#B8B6AE] leading-relaxed">
              With a background in competitive parliamentary debate and public speaking (serving as Operations & Marketing Head of PICT Debate Society), I am comfortable forming well-reasoned viewpoints and articulating them clearly to leadership teams and stakeholders.
            </p>
          </div>

          {/* Action Call */}
          <div className="pt-6 border-t border-[#34383C] flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('experience')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D6B56E] text-[#111315] text-xs font-semibold hover:bg-[#c4a35c] transition-colors"
            >
              <span>View Consulting Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('thinking')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#191C1F] border border-[#34383C] text-[#F3F1EA] text-xs font-semibold hover:border-[#D6B56E] transition-colors"
            >
              <span>Read Strategy Thinking Posts</span>
            </button>
          </div>

        </div>

      </section>

    </div>
  );
};
