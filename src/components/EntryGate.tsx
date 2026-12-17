import React, { useState } from 'react';
import { Language, RecruitmentLocaleContent } from '../data/recruitmentData';
import { TalonBadge } from './TalonBadge';

interface EntryGateProps {
  lang: Language;
  content: RecruitmentLocaleContent;
  onChangeLang: (lang: Language) => void;
  onEnter: () => void;
}

export const EntryGate: React.FC<EntryGateProps> = ({
  lang,
  content,
  onChangeLang,
  onEnter,
}) => {
  const [exiting, setExiting] = useState(false);

  const handleTrigger = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => {
      onEnter();
    }, 680);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={content.entryGate.clickToView}
      onClick={handleTrigger}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTrigger();
        }
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center select-none cursor-pointer overflow-hidden ${
        exiting ? 'pointer-events-none' : ''
      }`}
    >
      {/* Top & Bottom Split Curtain Shutters */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 inset-x-0 h-1/2 bg-[#050505] border-b border-[#C5A45A]/30 transition-transform duration-650 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          exiting ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="absolute inset-0 talon-grid-bg opacity-80" />
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 inset-x-0 h-1/2 bg-[#050505] border-t border-[#C5A45A]/30 transition-transform duration-650 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          exiting ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="absolute inset-0 talon-grid-bg opacity-80" />
      </div>

      {/* Subtle Radial Vignette */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(197,164,90,0.08)_0%,rgba(5,5,5,0)_62%)] transition-opacity duration-400 ${
          exiting ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Horizontal Gold Seam Flash on Click */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#E4C77B] to-transparent transition-all duration-500 ease-out ${
          exiting ? 'scale-x-100 opacity-0' : 'scale-x-0 opacity-0'
        }`}
      />

      {/* Top-right Language Switcher (does not trigger entry) */}
      <div
        className={`absolute top-5 end-5 z-20 inline-flex border border-[#C5A45A]/55 bg-[#0C0C0E] transition-all duration-300 ${
          exiting ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onChangeLang('en')}
          className={`px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] transition-colors cursor-pointer ${
            lang === 'en'
              ? 'bg-[#C5A45A] text-[#050505]'
              : 'text-[#F1F3F7]/85 hover:text-[#C5A45A]'
          }`}
        >
          {content.nav.english}
        </button>
        <button
          type="button"
          onClick={() => onChangeLang('ar')}
          className={`px-3 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
            lang === 'ar'
              ? 'bg-[#C5A45A] text-[#050505]'
              : 'text-[#F1F3F7]/85 hover:text-[#C5A45A]'
          }`}
        >
          {content.nav.arabic}
        </button>
      </div>

      {/* Center Content */}
      <div
        className={`relative z-10 flex flex-col items-center transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          exiting
            ? 'opacity-0 scale-105 blur-[2px]'
            : 'opacity-100 scale-100 animate-talon-fade-up'
        }`}
      >
        <TalonBadge size={84} glow />

        <p className="mt-6 text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#C5A45A] uppercase">
          {content.entryGate.department}
        </p>

        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[0.14em] text-[#F1F3F7] uppercase">
          {content.entryGate.applicant}
        </h1>

        <div className="my-6 h-px w-44 bg-gradient-to-r from-transparent via-[#C5A45A]/65 to-transparent" />

        <span className="inline-flex items-center justify-center border border-[#C5A45A] bg-[#0C0C0E] px-8 py-3 text-xs sm:text-sm font-bold tracking-[0.22em] text-[#F1F3F7] uppercase transition-all duration-200 hover:bg-[#C5A45A] hover:text-[#050505]">
          {content.entryGate.clickToView}
        </span>
      </div>
    </div>
  );
};
