import React from 'react';
import { X } from 'lucide-react';
import { RecruitmentLocaleContent } from '../data/recruitmentData';
import { StrengthIcon } from './StrengthIcon';
import { TalonBadge } from './TalonBadge';

interface StrengthsModalProps {
  isOpen: boolean;
  content: RecruitmentLocaleContent;
  onClose: () => void;
}

export const StrengthsModal: React.FC<StrengthsModalProps> = ({
  isOpen,
  content,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="strengths-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050505]/88 backdrop-blur-sm animate-talon-fade-up"
      onClick={onClose}
    >
      <div
        className="talon-scroll relative w-full max-w-4xl max-h-[88vh] overflow-y-auto border border-[#C5A45A]/45 bg-[#09090B] p-5 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#C5A45A]/25">
          <div className="flex items-center gap-3.5">
            <TalonBadge size={40} glow />
            <div>
              <h2
                id="strengths-modal-title"
                className="font-display text-xl sm:text-2xl font-bold tracking-[0.12em] text-[#F1F3F7] uppercase"
              >
                {content.strengths.modalTitle}
              </h2>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C5A45A] uppercase">
                {content.strengths.modalSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 border border-[#C5A45A]/55 bg-[#0F0F12] px-3.5 py-2 text-[11px] font-bold tracking-[0.14em] text-[#F1F3F7] uppercase transition-colors hover:bg-[#C5A45A] hover:text-[#050505] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>{content.nav.close}</span>
          </button>
        </div>

        {/* 8 Strength Cards Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.strengths.items.map((item) => (
            <div
              key={item.number}
              className="group border border-[#27272A]/90 bg-[#0F0F12] p-4 sm:p-5 transition-all duration-200 hover:border-[#C5A45A]/70 hover:bg-[#17171B]"
            >
              <div className="flex items-center justify-between mb-3.5">
                <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#C5A45A] tabular-nums">
                  {item.number}
                </span>
                <div className="flex h-8 w-8 items-center justify-center border border-[#C5A45A]/35 bg-[#050505] group-hover:border-[#C5A45A]/75">
                  <StrengthIcon iconKey={item.icon} className="w-4 h-4 text-[#C5A45A]" />
                </div>
              </div>
              <h3 className="font-display text-sm sm:text-base font-bold tracking-[0.1em] text-[#F1F3F7] uppercase">
                {item.title}
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#A8B2C3]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
