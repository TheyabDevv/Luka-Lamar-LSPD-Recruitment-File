import React from 'react';
import {
  BadgeCheck,
  Briefcase,
  Building2,
  Calendar,
  Globe,
  User,
  Users,
  X,
} from 'lucide-react';
import { Language, RecruitmentLocaleContent } from '../data/recruitmentData';
import { StrengthIcon } from './StrengthIcon';
import { TalonBadge } from './TalonBadge';

interface CvDrawerProps {
  isOpen: boolean;
  lang: Language;
  content: RecruitmentLocaleContent;
  onChangeLang: (lang: Language) => void;
  onClose: () => void;
}

const SectionHeading: React.FC<{ index: string; title: string }> = ({ index, title }) => (
  <div className="mb-5 flex items-center gap-3">
    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#C5A45A] tabular-nums">
      {index}
    </span>
    <span className="text-[#C5A45A]/60" aria-hidden="true">
      —
    </span>
    <h3 className="font-display text-sm sm:text-base font-bold tracking-[0.18em] text-[#F1F3F7] uppercase whitespace-nowrap">
      {title}
    </h3>
    <div className="h-px flex-1 bg-gradient-to-r from-[#C5A45A]/45 to-transparent rtl:bg-gradient-to-l" />
  </div>
);

export const CvDrawer: React.FC<CvDrawerProps> = ({
  isOpen,
  lang,
  content,
  onChangeLang,
  onClose,
}) => {
  const { cv, strengths, nav } = content;

  const detailCards = [
    {
      label: cv.personalDetails.fullNameLabel,
      value: cv.personalDetails.fullNameValue,
      icon: <User className="w-4 h-4 text-[#C5A45A]" />,
      fullWidth: false,
    },
    {
      label: cv.personalDetails.ageLabel,
      value: cv.personalDetails.ageValue,
      icon: <Calendar className="w-4 h-4 text-[#C5A45A]" />,
      fullWidth: false,
    },
    {
      label: cv.personalDetails.nationLabel,
      value: cv.personalDetails.nationValue,
      icon: <Globe className="w-4 h-4 text-[#C5A45A]" />,
      fullWidth: false,
    },
    {
      label: cv.personalDetails.tribeLabel,
      value: cv.personalDetails.tribeValue,
      icon: <Users className="w-4 h-4 text-[#C5A45A]" />,
      fullWidth: false,
    },
    {
      label: cv.personalDetails.organizationLabel,
      value: cv.personalDetails.organizationValue,
      icon: <Building2 className="w-4 h-4 text-[#C5A45A]" />,
      fullWidth: false,
    },
    {
      label: cv.personalDetails.positionLabel,
      value: cv.personalDetails.positionValue,
      icon: <Briefcase className="w-4 h-4 text-[#C5A45A]" />,
      fullWidth: false,
    },
  ];

  return (
    <section
      aria-label={cv.title}
      aria-hidden={!isOpen}
      className={`talon-scroll overflow-y-auto bg-[#09090B]/96 border-[#C5A45A]/30 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpen
          ? 'opacity-100 pointer-events-auto lg:border-s border-t lg:border-t-0'
          : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="mx-auto max-w-4xl px-5 py-7 sm:px-8 sm:py-9">
        {/* CV Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#C5A45A]/35">
          <div className="flex items-center gap-4">
            <TalonBadge size={48} glow />
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#C5A45A] uppercase">
                {cv.organization}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.1em] text-[#F1F3F7] uppercase">
                {cv.title}
              </h2>
              <p className="text-[11px] tracking-[0.16em] text-[#A8B2C3] uppercase mt-0.5">
                {cv.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="inline-flex border border-[#C5A45A]/55 bg-[#0F0F12]">
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#C5A45A] text-[#050505]'
                    : 'text-[#F1F3F7]/85 hover:text-[#C5A45A]'
                }`}
              >
                {nav.english}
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
                {nav.arabic}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 border border-[#C5A45A]/55 bg-[#0F0F12] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#F1F3F7] uppercase transition-colors hover:bg-[#C5A45A] hover:text-[#050505] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{nav.close}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 space-y-10">
          {/* 01 — PERSONAL DETAILS */}
          <div className="animate-talon-fade-up">
            <SectionHeading index="01" title={cv.section01Title} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {detailCards.map((item) => (
                <div
                  key={item.label}
                  className={`border border-[#27272A]/90 bg-[#0F0F12]/95 px-4 py-3.5 transition-colors hover:border-[#C5A45A]/45 ${
                    item.fullWidth ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.15em] text-[#A8B2C3] uppercase">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#F1F3F7]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 02 — PROFESSIONAL PROFILE */}
          <div className="animate-talon-fade-up">
            <SectionHeading index="02" title={cv.section02Title} />
            <div className="border border-[#27272A]/90 bg-[#0F0F12]/95 p-5 sm:p-6 space-y-3.5">
              {cv.profileParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-[15px] leading-relaxed text-[#D7DEE9]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* 03 — PROFESSIONAL EXPERIENCE */}
          <div className="animate-talon-fade-up">
            <SectionHeading index="03" title={cv.section03Title} />
            <div className="border border-[#27272A]/90 bg-[#0F0F12]/95 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#27272A]/80">
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#C5A45A] uppercase">
                  {cv.experience.statusLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F1F3F7]">
                  <BadgeCheck className="w-4 h-4 text-[#C5A45A]" />
                  {cv.experience.statusValue}
                </span>
              </div>
              <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-[#A8B2C3]">
                {cv.experience.description}
              </p>
            </div>
          </div>

          {/* 04 — CORE STRENGTHS */}
          <div className="animate-talon-fade-up">
            <SectionHeading index="04" title={cv.section04Title} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {strengths.items.map((item) => (
                <div
                  key={item.number}
                  className="group border border-[#27272A]/90 bg-[#0F0F12]/95 p-4 transition-all duration-200 hover:border-[#C5A45A]/65 hover:bg-[#17171B]/95"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#C5A45A] tabular-nums">
                      {item.number}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center border border-[#C5A45A]/35 bg-[#050505] transition-colors group-hover:border-[#C5A45A]/75">
                      <StrengthIcon iconKey={item.icon} className="w-4 h-4 text-[#C5A45A]" />
                    </div>
                  </div>
                  <h4 className="font-display text-sm font-bold tracking-[0.1em] text-[#F1F3F7] uppercase">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#A8B2C3]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 05 — APPLICATION STATEMENT */}
          <div className="animate-talon-fade-up">
            <SectionHeading index="05" title={cv.section05Title} />
            <div className="border border-[#27272A]/90 bg-[#0F0F12]/95 p-5 sm:p-6">
              <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#D7DEE9]">
                {cv.statementParagraphs.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-[#C5A45A]/25 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-[10px] font-bold tracking-[0.18em] text-[#C5A45A] uppercase">
                    {cv.statementMeta.applicantLabel}
                  </span>
                  <span className="mt-1 block text-sm font-bold tracking-[0.06em] text-[#F1F3F7]">
                    {cv.statementMeta.applicantValue}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold tracking-[0.18em] text-[#C5A45A] uppercase">
                    {cv.statementMeta.applyingForLabel}
                  </span>
                  <span className="mt-1 block text-sm font-bold tracking-[0.06em] text-[#F1F3F7]">
                    {cv.statementMeta.applyingForValue}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 06 — APPLICANT DECLARATION */}
          <div className="animate-talon-fade-up pb-4">
            <SectionHeading index="06" title={cv.section06Title} />
            <div className="border border-[#27272A]/90 bg-[#0F0F12]/95 p-5 sm:p-6">
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#D7DEE9]">
                {cv.declaration.statement}
              </p>

              <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
                <div className="min-w-[200px]">
                  <p className="font-signature text-2xl sm:text-3xl italic text-[#F1F3F7]">
                    {cv.declaration.signatureName}
                  </p>
                  <div className="mt-1.5 h-px w-52 bg-[#C5A45A]/75" />
                  <p className="mt-2 text-[10px] font-bold tracking-[0.2em] text-[#C5A45A] uppercase">
                    {cv.declaration.signatureLabel}
                  </p>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <TalonBadge size={44} glow />
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#A8B2C3] uppercase">
                    {cv.declaration.sealLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
