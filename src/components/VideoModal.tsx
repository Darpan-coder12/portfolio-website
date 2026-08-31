import React, { useState } from 'react';
import { Play, ExternalLink, X, Film, Maximize2 } from 'lucide-react';
import { getDriveFileId } from '../utils/drive';

interface VideoModalProps {
  videoUrl: string;
  title: string;
}

export const VideoShowcase: React.FC<VideoModalProps> = ({ videoUrl, title }) => {
  const [isOpen, setIsOpen] = useState(false);
  const fileId = getDriveFileId(videoUrl);
  const embedUrl = fileId ? `https://drive.google.com/file/d/${fileId}/preview` : videoUrl;

  return (
    <div className="w-full font-sans">
      {/* Visual Video Showcase Container */}
      <div className="relative group bg-[#191C1F] rounded-xl overflow-hidden shadow-lg border border-[#34383C]">
        {/* Subtle Decorative Video Frame Header */}
        <div className="px-4 py-3 bg-[#202428] border-b border-[#34383C] flex items-center justify-between text-xs text-[#B8B6AE]">
          <div className="flex items-center gap-2">
            <Film className="w-3.5 h-3.5 text-[#D6B56E]" />
            <span className="font-mono text-[11px] tracking-wide text-[#F3F1EA]">{title} — Dashboard Walkthrough</span>
          </div>
          <span className="bg-[#191C1F] text-[#D6B56E] px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider border border-[#34383C]">
            Power BI Preview
          </span>
        </div>

        {/* Embedded Video / Preview Container */}
        <div className="relative aspect-video w-full bg-[#111315] flex flex-col items-center justify-center p-6 text-center">
          <iframe
            src={embedUrl}
            title={title}
            className="w-full h-full rounded border-0"
            allow="autoplay; fullscreen"
            loading="lazy"
          />
        </div>

        {/* Video Actions Footer */}
        <div className="px-5 py-3.5 bg-[#111315] border-t border-[#34383C] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="text-[#85857F] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D6B56E]" />
            <span>Interactive Power BI dashboard video showcase</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#202428] border border-[#34383C] text-[#F3F1EA] hover:border-[#D6B56E] transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#85857F]" />
              <span>Full Screen Modal</span>
            </button>
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#D6B56E] text-[#111315] hover:bg-[#c4a35c] font-medium transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Original Video</span>
            </a>
          </div>
        </div>
      </div>

      {/* Full Modal Player */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-8 animate-in fade-in duration-200">
          <div className="relative w-full max-w-5xl bg-[#191C1F] rounded-xl overflow-hidden border border-[#34383C] shadow-2xl flex flex-col">
            <div className="px-5 py-4 bg-[#202428] border-b border-[#34383C] flex items-center justify-between text-white">
              <h3 className="font-serif text-lg text-[#F3F1EA]">{title}</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#34383C] text-[#85857F] hover:text-[#F3F1EA] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={embedUrl}
                title={title}
                className="w-full h-full border-0"
                allow="autoplay; fullscreen"
              />
            </div>
            <div className="px-5 py-3 bg-[#111315] border-t border-[#34383C] flex justify-between items-center text-xs text-[#85857F]">
              <span>Power BI E-commerce Sales Analysis Video</span>
              <a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#D6B56E] underline hover:text-[#F3F1EA]"
              >
                <span>Google Drive Direct Link</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
