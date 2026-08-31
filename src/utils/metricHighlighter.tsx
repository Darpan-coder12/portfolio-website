import React from 'react';

const METRIC_PATTERNS = [
  '₹100 Cr to ₹125 Cr',
  '50 hours/week to 30 hours/week',
  '49 days to approximately 35–40 days',
  '7–9 business days to 5–7 hours',
  '₹100 Cr',
  '₹125 Cr',
  '30 hours/week',
  '50 hours/week',
  '35–40 days',
  '49 days',
  '5–7 hours',
  '7–9 business days',
  '70% of users',
  '70%',
  '20-member team',
  '80+ active participants'
];

export function renderHighlightedText(text: string): React.ReactNode {
  const regexString = `(${METRIC_PATTERNS.map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`;
  const regex = new RegExp(regexString, 'gi');

  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, idx) => {
        const isMatch = METRIC_PATTERNS.some(
          p => p.toLowerCase() === part.toLowerCase()
        );
        if (isMatch) {
          return (
            <span
              key={idx}
              className="inline-block font-semibold text-[#D6B56E] bg-[#202428] px-1.5 py-0.5 mx-0.5 rounded border border-[#34383C] font-mono text-[11px] leading-tight"
            >
              {part}
            </span>
          );
        }
        return part;
      })}
    </span>
  );
}
