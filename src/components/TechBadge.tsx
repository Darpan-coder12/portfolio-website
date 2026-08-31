import React from 'react';
import { getDriveImageUrl } from '../utils/drive';
import {
  Target,
  Layout,
  Layers,
  Terminal,
  Sliders,
  Search,
  Settings,
  Compass,
  Lightbulb,
  BarChart2,
  BarChart3,
  Rocket,
  FlaskConical,
  Users,
  RefreshCw,
  FileText,
  Code2,
  Workflow,
  Sparkles,
  Database,
  Box,
  Globe,
  Monitor,
  Network
} from 'lucide-react';

interface TechBadgeProps {
  name: string;
  className?: string;
}

// Global registry mapping technology name to logo URL or icon component
export const TECH_REGISTRY: Record<string, { logoUrl?: string; Icon?: React.ComponentType<{ className?: string }> }> = {
  // Drive Logo Assets
  'Python': {
    logoUrl: 'https://drive.google.com/file/d/1fjSTkjkgdICvn0uftBMpvvxo3ja21zi4/view?usp=sharing',
  },
  'MySQL': {
    logoUrl: 'https://drive.google.com/file/d/18Aw1_XiBTkOi2y7Qigr66Oke548sVA1P/view?usp=sharing',
  },
  'CLI': {
    logoUrl: 'https://drive.google.com/file/d/1F_8UQfQfsgjLKbRUW9HTJzc-a_3zDpgw/view?usp=sharing',
  },
  'C++': {
    logoUrl: 'https://drive.google.com/file/d/1colwGjuNKY670W4tILA0yoW31fFAghyw/view?usp=sharing',
  },
  'Microsoft Power BI': {
    logoUrl: 'https://drive.google.com/file/d/1bSYdkvq-aicwFQ_rEQcaUg4Dewch33lj/view?usp=sharing',
  },
  'DBMS': {
    logoUrl: 'https://drive.google.com/file/d/1tOZXWAKpWhmJRmF90Ym4Trx8UggaLQRQ/view?usp=sharing',
  },
  'Figma': {
    logoUrl: 'https://drive.google.com/file/d/1x_txFPuCv0vUg8j7UyRB5gW3To-KlAq2/view?usp=sharing',
  },
  'Jira': {
    logoUrl: 'https://drive.google.com/file/d/12jCA4_tmezsQL-431XfFmJEyDzpr01k2/view?usp=sharing',
  },
  'Microsoft 365': {
    logoUrl: 'https://drive.google.com/file/d/1cUDAOekoQe_wKNQ8eTP5V--VshL_TlKY/view?usp=sharing',
  },
  'Microsoft Copilot': {
    logoUrl: 'https://drive.google.com/file/d/1I45IIz6MzQS0hf-y1RPpx66BMGhzOson/view?usp=sharing',
  },
  'Microsoft Excel': {
    logoUrl: 'https://drive.google.com/file/d/1QobxTVodky3SnU3vWswit3MKChLHrujN/view?usp=sharing',
  },
  'Notion': {
    logoUrl: 'https://drive.google.com/file/d/1KgoExsdpSjomQIGQXT6rFZIYRBl6mc_B/view?usp=sharing',
  },
  'Zoho Projects': {
    logoUrl: 'https://drive.google.com/file/d/1x8JnhPB9EHtvKYNWyeN4yUKOmpJ6mgjX/view?usp=sharing',
  },

  // Skill Icons (Lucide)
  'Business strategy': {
    Icon: Compass,
  },
  'Strategy Consulting': {
    Icon: Lightbulb,
  },
  'Business analysis': {
    Icon: BarChart2,
  },
  'Product thinking': {
    Icon: Target,
  },
  'Product Vision & Strategy': {
    Icon: Target,
  },
  'MVP Development': {
    Icon: Rocket,
  },
  'A/B Testing': {
    Icon: FlaskConical,
  },
  'Stakeholder Management': {
    Icon: Users,
  },
  'Agile': {
    Icon: RefreshCw,
  },
  'PRDs': {
    Icon: FileText,
  },
  'Data Analysis': {
    Icon: BarChart3,
  },
  'Applied Software Logic': {
    Icon: Code2,
  },
  'System Architecture & Flow Analysis': {
    Icon: Workflow,
  },
  'AI Workflows & Business Implications': {
    Icon: Sparkles,
  },
  'Data Structuring & Tooling': {
    Icon: Database,
  },
  'OOP': {
    Icon: Box,
  },
  'REST APIs': {
    Icon: Globe,
  },
  'Operating Systems (O.S)': {
    Icon: Monitor,
  },
  'Computer Networks': {
    Icon: Network,
  },
  'UX/UI Design': {
    Icon: Layout,
  },
  'Prototyping': {
    Icon: Layers,
  },
  '.exe Application': {
    Icon: Terminal,
  },
  'Rule-based Logic': {
    Icon: Sliders,
  },
  'Fuzzy Matching': {
    Icon: Search,
  },
  'Configuration-driven Processing': {
    Icon: Settings,
  },
};

export const TechBadge: React.FC<TechBadgeProps> = ({ name, className = '' }) => {
  const config = TECH_REGISTRY[name];
  const logoUrl = config?.logoUrl ? getDriveImageUrl(config.logoUrl) : null;
  const Icon = config?.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#202428] border border-[#34383C] text-[#B8B6AE] text-[11px] sm:text-xs rounded font-mono font-medium transition-colors hover:border-[#D6B56E]/50 hover:text-[#F3F1EA] ${className}`}
    >
      {logoUrl ? (
        <img
          src={logoUrl}
          alt=""
          className="w-3.5 h-3.5 object-contain shrink-0"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      ) : Icon ? (
        <Icon className="w-3.5 h-3.5 text-[#85857F] shrink-0" />
      ) : null}
      <span>{name}</span>
    </span>
  );
};
