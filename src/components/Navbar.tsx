import React from 'react';
import { Shield, UserCheck } from 'lucide-react';
import { Language, RecruitmentLocaleContent } from '../data/recruitmentData';
import { TalonBadge } from './TalonBadge';

interface NavbarProps {
  lang: Language;
  content: RecruitmentLocaleContent;
  onChangeLang: (lang: Language) => void;
  onOpenStrengths: () => void;
  onOpenPersonnel: () => void;
  onResetHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  content,
  onChangeLang,
  onOpenStrengths,
  onOpenPersonnel,
  onResetHome,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#C5A45A]/20 bg-[#050505]/94 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8 lg:px-10">
        {/* LEFT: Los Santos Police Department Seal + Brand */}
        <button
          type="button"
          onClick={onResetHome}
          className="flex items-center gap-3 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45A] cursor-pointer shrink-0"
        >
          <TalonBadge size={38} glow />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm sm:text-base font-bold tracking-[0.16em] text-[#F1F3F7] whitespace-nowrap">
              {content.brand.organization}
            </span>
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#C5A45A] whitespace-nowrap">
              {content.brand.department}
            </span>
          </div>
        </button>

        {/* CENTER: File Classification */}
        <div className="hidden xl:flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-[#C5A45A]/90 uppercase whitespace-nowrap">
          <span>{content.nav.fileLabel}</span>
          <span className="text-[#C5A45A]/45" aria-hidden="true">
            ·
          </span>
          <span className="text-[#A8B2C3]">{content.nav.classification}</span>
        </div>

        {/* RIGHT: Language Switch + My Strengths + Personnel */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Segmented EN / AR Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex border border-[#C5A45A]/55 bg-[#0C0C0E]"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-3 py-2 text-[11px] font-bold tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              className={`px-3 py-2 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'ar'
                  ? 'bg-[#C5A45A] text-[#050505]'
                  : 'text-[#F1F3F7]/85 hover:text-[#C5A45A]'
              }`}
            >
              {content.nav.arabic}
            </button>
          </div>

          {/* MY STRENGTHS */}
          <button
            type="button"
            onClick={onOpenStrengths}
            className="inline-flex items-center gap-1.5 border border-[#C5A45A]/45 bg-[#0C0C0E]/85 px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#F1F3F7] uppercase transition-all duration-200 hover:border-[#C5A45A] hover:bg-[#1A1A1E] hover:text-[#E4C77B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5 text-[#C5A45A]" />
            <span>{content.nav.myStrengths}</span>
          </button>

          {/* PERSONNEL */}
          <button
            type="button"
            onClick={onOpenPersonnel}
            className="inline-flex items-center gap-1.5 border border-[#C5A45A]/45 bg-[#0C0C0E]/85 px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#F1F3F7] uppercase transition-all duration-200 hover:border-[#C5A45A] hover:bg-[#1A1A1E] hover:text-[#E4C77B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5 text-[#C5A45A]" />
            <span>{content.nav.personnel}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
