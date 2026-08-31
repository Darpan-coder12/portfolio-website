import React from 'react';
import { PageId } from '../types';
import { BACKGROUND_DATA } from '../data/portfolioData';
import { TechBadge } from '../components/TechBadge';
import { GraduationCap, Users, Award, Compass, BarChart2, Cpu } from 'lucide-react';

interface BackgroundPageProps {
  onNavigate: (page: PageId) => void;
}

export const BackgroundPage: React.FC<BackgroundPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-4 md:py-8 font-sans max-w-5xl mx-auto">
      
      {/* Header Introduction */}
      <section className="space-y-4 pb-6 border-b border-[#34383C]">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#85857F]">
          <span>Academic & Personal Context</span>
          <span>•</span>
          <span>Background</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#F3F1EA]">
          Education, Leadership & Capabilities
        </h1>
        <p className="font-serif text-lg text-[#B8B6AE] max-w-3xl leading-relaxed">
          Complementing strategic and product orientation with structured engineering foundations, debate leadership, and analytical skill sets.
        </p>
      </section>

      {/* Grid Layout for Education & Leadership */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Education Section */}
        <div className="bg-[#191C1F] border border-[#34383C] rounded-2xl p-6 md:p-8 space-y-6 shadow-2xs">
          <div className="flex items-center gap-3 pb-4 border-b border-[#34383C]">
            <div className="p-2.5 bg-[#202428] rounded-xl text-[#D6B56E] border border-[#34383C]">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-[#85857F] uppercase tracking-wider">Academic Foundation</span>
              <h2 className="font-serif text-xl font-semibold text-[#F3F1EA]">Education</h2>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg font-medium text-[#F3F1EA]">
              {BACKGROUND_DATA.education.institution}
            </h3>
            <p className="text-sm font-medium text-[#B8B6AE]">
              {BACKGROUND_DATA.education.degree}
            </p>
            <div className="flex items-center gap-4 text-xs text-[#85857F] pt-1">
              <span className="font-mono bg-[#202428] px-2.5 py-1 rounded border border-[#34383C] font-medium text-[#D6B56E]">
                {BACKGROUND_DATA.education.gradYear}
              </span>
              <span>{BACKGROUND_DATA.education.location}</span>
            </div>
          </div>
        </div>

        {/* Leadership Section */}
        <div className="bg-[#191C1F] border border-[#34383C] rounded-2xl p-6 md:p-8 space-y-6 shadow-2xs">
          <div className="flex items-center gap-3 pb-4 border-b border-[#34383C]">
            <div className="p-2.5 bg-[#202428] rounded-xl text-[#D6B56E] border border-[#34383C]">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-[#85857F] uppercase tracking-wider">Team Leadership</span>
              <h2 className="font-serif text-xl font-semibold text-[#F3F1EA]">Debate Society Leadership</h2>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg font-medium text-[#F3F1EA]">
              {BACKGROUND_DATA.leadership.title} — {BACKGROUND_DATA.leadership.organization}
            </h3>
            <ul className="space-y-2 text-xs text-[#B8B6AE]">
              {BACKGROUND_DATA.leadership.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D6B56E] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Speaking & MUN Awards Section */}
      <section className="bg-[#191C1F] border border-[#34383C] rounded-2xl p-6 md:p-8 space-y-6 shadow-xs">
        <div className="flex items-center gap-3 pb-4 border-b border-[#34383C]">
          <div className="p-2.5 bg-[#202428] rounded-xl text-[#D6B56E] border border-[#34383C]">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-mono text-[#85857F] uppercase tracking-wider">Communication & Articulation</span>
            <h2 className="font-serif text-xl font-semibold text-[#F3F1EA]">Speaking & MUN Accomplishments</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BACKGROUND_DATA.speakingMUN.map((item, idx) => (
            <div key={idx} className="bg-[#202428] p-4 rounded-xl border border-[#34383C] space-y-1">
              <span className="text-xs font-mono font-bold text-[#F3F1EA]">{item.event}</span>
              <p className="text-xs text-[#D6B56E] font-serif font-medium">{item.award}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills & Capabilities Section */}
      <section className="space-y-8">
        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#85857F]">Capabilities</span>
          <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#F3F1EA]">
            Skills & Technical Orientation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          
          {/* Strategy & Business */}
          <div className="bg-[#191C1F] p-6 rounded-xl border border-[#34383C] space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#D6B56E]" />
              <h3 className="font-serif text-base font-semibold text-[#F3F1EA]">{BACKGROUND_DATA.skills[0].category}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {BACKGROUND_DATA.skills[0].items.map((skill) => (
                <TechBadge key={skill} name={skill} />
              ))}
            </div>
          </div>

          {/* Analytics */}
          <div className="bg-[#191C1F] p-6 rounded-xl border border-[#34383C] space-y-4">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-[#D6B56E]" />
              <h3 className="font-serif text-base font-semibold text-[#F3F1EA]">{BACKGROUND_DATA.skills[1].category}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {BACKGROUND_DATA.skills[1].items.map((skill) => (
                <TechBadge key={skill} name={skill} />
              ))}
            </div>
          </div>

          {/* Technology (Conceptual) */}
          <div className="bg-[#191C1F] p-6 rounded-xl border border-[#34383C] space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#D6B56E]" />
              <h3 className="font-serif text-base font-semibold text-[#F3F1EA]">{BACKGROUND_DATA.skills[2].category}</h3>
            </div>
            <p className="text-[11px] text-[#85857F] leading-relaxed">
              {BACKGROUND_DATA.skills[2].description}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {BACKGROUND_DATA.skills[2].items.map((skill) => (
                <TechBadge key={skill} name={skill} />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Navigation Footer */}
      <div className="pt-4 flex justify-between items-center">
        <button
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D6B56E] text-[#111315] text-xs font-semibold hover:bg-[#c4a35c] transition-colors"
        >
          <span>Get in Touch</span>
        </button>
      </div>

    </div>
  );
};
