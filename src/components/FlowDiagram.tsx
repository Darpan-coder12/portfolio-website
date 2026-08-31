import React from 'react';
import { ArrowRight, Lock, Server } from 'lucide-react';

interface Step {
  title: string;
  subtitle?: string;
}

interface FlowDiagramProps {
  steps: Step[];
  title?: string;
  isNda?: boolean;
}

export const FlowDiagram: React.FC<FlowDiagramProps> = ({ steps, title, isNda }) => {
  return (
    <div className="w-full bg-[#191C1F] border border-[#34383C] rounded-xl p-6 md:p-8 font-sans transition-all shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#34383C]/70">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-[#85857F]" />
          <span className="text-xs uppercase tracking-wider text-[#85857F] font-semibold">
            {isNda ? 'NDA Architecture Logic Flow' : 'System Architecture Flow'}
          </span>
        </div>
        {isNda && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#202428] border border-[#34383C] text-[#D6B56E] text-xs rounded-full">
            <Lock className="w-3 h-3 text-[#D6B56E]" />
            <span>Proprietary System — Conceptual View</span>
          </div>
        )}
      </div>

      {title && (
        <h4 className="font-serif text-lg font-medium text-[#F3F1EA] mb-6">
          {title}
        </h4>
      )}

      {/* Logic Flow Nodes */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <div className="group relative bg-[#202428] border border-[#34383C] rounded-lg p-4 flex flex-col justify-between transition-all duration-200 hover:border-[#D6B56E]/60 hover:shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#191C1F] text-[#85857F] text-[11px] font-mono font-bold">
                  0{idx + 1}
                </span>
                {idx === steps.length - 1 && (
                  <span className="w-2 h-2 rounded-full bg-[#7FBF9A] animate-pulse" />
                )}
              </div>
              <div>
                <h5 className="text-sm font-semibold text-[#F3F1EA] leading-snug group-hover:text-[#D6B56E] transition-colors">
                  {step.title}
                </h5>
                {step.subtitle && (
                  <p className="text-xs text-[#B8B6AE] mt-1 font-sans">
                    {step.subtitle}
                  </p>
                )}
              </div>
            </div>

            {/* Desktop Connector Arrow */}
            {idx < steps.length - 1 && (
              <div className="hidden md:flex items-center justify-center -mx-2 z-10 text-[#85857F]">
                <ArrowRight className="w-4 h-4 text-[#85857F]" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-[#34383C]/70 flex items-center justify-between text-xs text-[#85857F]">
        <span>Conceptual system logic diagram</span>
        <span className="font-mono text-[11px]">Core Architecture</span>
      </div>
    </div>
  );
};
