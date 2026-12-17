import React, { useEffect, useRef, useState } from 'react';
import { FileText } from 'lucide-react';
import { CharacterCutout } from './components/CharacterCutout';
import { CvDrawer } from './components/CvDrawer';
import { EntryGate } from './components/EntryGate';
import { Navbar } from './components/Navbar';
import { PersonnelModal } from './components/PersonnelModal';
import { StrengthsModal } from './components/StrengthsModal';
import { TalonBadge } from './components/TalonBadge';
import { Language, RECRUITMENT_CONTENT } from './data/recruitmentData';

const CHARACTER_ASSET_URL = '/src/assets/images/detective_luka_lamar_red_1797466734575.jpg';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [lang, setLang] = useState<Language>('en');
  const [cvOpen, setCvOpen] = useState(false);
  const [strengthsOpen, setStrengthsOpen] = useState(false);
  const [personnelOpen, setPersonnelOpen] = useState(false);
  const mobileCvRef = useRef<HTMLDivElement | null>(null);

  const content = RECRUITMENT_CONTENT[lang];

  // Keep <html lang> and <html dir> synchronized for full RTL Arabic layout
  useEffect(() => {
    document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Escape key closes open modal first, or CV panel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (strengthsOpen) {
        setStrengthsOpen(false);
      } else if (personnelOpen) {
        setPersonnelOpen(false);
      } else if (cvOpen) {
        setCvOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [strengthsOpen, personnelOpen, cvOpen]);

  const handleOpenCv = () => {
    setCvOpen(true);
    if (window.innerWidth < 1024) {
      setTimeout(() => {
        mobileCvRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  const handleCharacterClick = () => {
    if (cvOpen) {
      setCvOpen(false);
    } else {
      handleOpenCv();
    }
  };

  const handleResetHome = () => {
    setCvOpen(false);
    setStrengthsOpen(false);
    setPersonnelOpen(false);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#050505] text-[#F1F3F7] overflow-x-hidden">
      {!hasEntered && (
        <EntryGate
          lang={lang}
          content={content}
          onChangeLang={setLang}
          onEnter={() => setHasEntered(true)}
        />
      )}
      {/* Subtle Background Grid & Cinematic Lighting */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 talon-grid-bg" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 talon-spotlight" />

      {/* Thin Architectural Gold Horizontal Framing Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-20 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A45A]/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-16 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A45A]/15 to-transparent"
      />

      {/* Top Navigation Bar */}
      <div
        className={`transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
        }`}
      >
        <Navbar
          lang={lang}
          content={content}
          onChangeLang={setLang}
          onOpenStrengths={() => setStrengthsOpen(true)}
          onOpenPersonnel={() => setPersonnelOpen(true)}
          onResetHome={handleResetHome}
        />
      </div>

      {/* Main Interactive Stage */}
      <main
        className={`relative z-10 flex-1 flex flex-col transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hasEntered ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-[0.98] translate-y-3'
        }`}
      >
        <div className="mx-auto w-full max-w-[1440px] flex-1 flex flex-col lg:flex-row lg:items-stretch">
          {/* LEFT / PRIMARY STAGE: Landing Applicant Info + Interactive Character */}
          <div
            className={`relative flex flex-col justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] px-5 py-10 sm:px-10 lg:py-12 ${
              cvOpen
                ? 'w-full lg:w-[38%] xl:w-[36%] lg:items-center'
                : 'w-full lg:w-full'
            }`}
          >
            <div
              className={`w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-12 transition-all duration-500 ${
                cvOpen ? 'lg:flex-col lg:justify-center lg:gap-4' : ''
              }`}
            >
              {/* Applicant Hero Information (hidden gracefully on desktop when CV is open so character shifts left cleanly) */}
              <div
                className={`w-full max-w-xl transition-all duration-400 ${
                  cvOpen
                    ? 'lg:hidden opacity-100'
                    : 'opacity-100 animate-talon-fade-up'
                }`}
              >
                {/* Small gold kicker */}
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C5A45A] animate-talon-divider" aria-hidden="true" />
                  <span className="text-xs font-bold tracking-[0.22em] text-[#C5A45A] uppercase">
                    {content.hero.kicker}
                  </span>
                </div>

                {/* Large Applicant Name */}
                <h1 className="mt-4 font-display text-5xl sm:text-6xl xl:text-7xl font-bold tracking-[0.04em] leading-[0.96] text-[#F1F3F7] uppercase [text-wrap:balance]">
                  <span className="block">{content.hero.firstName}</span>
                  <span className="block mt-1">{content.hero.lastName}</span>
                </h1>

                {/* Organization & Application Role */}
                <div className="mt-4 space-y-1">
                  <p className="font-display text-sm sm:text-base font-semibold tracking-[0.18em] text-[#C5A45A] uppercase">
                    {content.hero.subtitleOrg}
                  </p>
                  <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#A8B2C3] uppercase">
                    {content.hero.subtitleRole}
                  </p>
                </div>

                {/* Thin gold divider */}
                <div className="my-6 h-px w-full max-w-md bg-gradient-to-r from-[#C5A45A]/50 via-[#C5A45A]/20 to-transparent rtl:bg-gradient-to-l" />

                {/* Personal Details Strip (Unboxed clean typography) */}
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
                  <div>
                    <dt className="text-[10px] font-bold tracking-[0.18em] text-[#A8B2C3] uppercase">
                      {content.hero.ageLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-bold tracking-[0.06em] text-[#F1F3F7]">
                      {content.hero.ageValue}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold tracking-[0.18em] text-[#A8B2C3] uppercase">
                      {content.hero.nationLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-bold tracking-[0.06em] text-[#F1F3F7]">
                      {content.hero.nationValue}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold tracking-[0.18em] text-[#A8B2C3] uppercase">
                      {content.hero.tribeLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-bold tracking-[0.06em] text-[#F1F3F7]">
                      {content.hero.tribeValue}
                    </dd>
                  </div>
                </dl>

                {/* Application Summary */}
                <p className="mt-6 max-w-lg text-sm sm:text-[15px] leading-relaxed text-[#A8B2C3]">
                  {content.hero.summary}
                </p>

                {/* Primary CTA: OPEN CURRICULUM VITAE */}
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleOpenCv}
                    className="group inline-flex items-center gap-2.5 border border-[#C5A45A] bg-[#0C0C0E]/90 px-6 py-3 text-xs sm:text-[13px] font-bold tracking-[0.16em] text-[#F1F3F7] uppercase transition-all duration-200 hover:bg-[#C5A45A] hover:text-[#050505] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45A] cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 text-[#C5A45A] group-hover:text-[#050505] transition-colors" />
                    <span>{content.hero.openCvButton}</span>
                  </button>
                </div>
              </div>

              {/* Interactive Transparent PNG Character */}
              <div
                className={`flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] animate-talon-fade-up ${
                  cvOpen ? 'lg:scale-95' : 'lg:scale-100'
                }`}
              >
                <CharacterCutout
                  src={CHARACTER_ASSET_URL}
                  alt={content.hero.characterAlt}
                  promptLabel={
                    cvOpen ? content.nav.close : content.hero.clickCharacterPrompt
                  }
                  caption={content.hero.officerBadgeCaption}
                  isCvOpen={cvOpen}
                  onSelect={handleCharacterClick}
                />
              </div>
            </div>
          </div>

          {/* RIGHT / SLIDING CURRICULUM VITAE PANEL (Desktop slide-in, Mobile/Tablet expandable below character) */}
          <div
            ref={mobileCvRef}
            className={`transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
              cvOpen
                ? 'w-full lg:w-[62%] xl:w-[64%] max-h-none opacity-100 translate-x-0'
                : 'w-full lg:w-0 max-h-0 lg:max-h-none opacity-0 ltr:lg:translate-x-10 rtl:lg:-translate-x-10 pointer-events-none'
            }`}
          >
            {cvOpen && (
              <div className="lg:h-[calc(100vh-124px)] lg:sticky lg:top-[65px] flex flex-col">
                <CvDrawer
                  isOpen={cvOpen}
                  lang={lang}
                  content={content}
                  onChangeLang={setLang}
                  onClose={() => setCvOpen(false)}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#C5A45A]/20 bg-[#050505]/95">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <TalonBadge size={24} />
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#A8B2C3] uppercase">
              <span className="text-[#F1F3F7]">{content.footer.organization}</span>
              <span className="text-[#C5A45A]/60" aria-hidden="true">
                ·
              </span>
              <span className="text-[#C5A45A]">{content.footer.department}</span>
            </div>
          </div>

          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-[#A8B2C3]/80 uppercase">
            {content.footer.portal}
          </span>
        </div>
      </footer>

      {/* Dedicated Modals */}
      <StrengthsModal
        isOpen={strengthsOpen}
        content={content}
        onClose={() => setStrengthsOpen(false)}
      />
      <PersonnelModal
        isOpen={personnelOpen}
        content={content}
        onClose={() => setPersonnelOpen(false)}
      />
    </div>
  );
}
