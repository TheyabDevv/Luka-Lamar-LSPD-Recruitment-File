import React from 'react';
import { Briefcase, Building2, FileText, ShieldCheck, User, X } from 'lucide-react';
import { RecruitmentLocaleContent } from '../data/recruitmentData';
import { TalonBadge } from './TalonBadge';

interface PersonnelModalProps {
  isOpen: boolean;
  content: RecruitmentLocaleContent;
  onClose: () => void;
}

export const PersonnelModal: React.FC<PersonnelModalProps> = ({
  isOpen,
  content,
  onClose,
}) => {
  if (!isOpen) return null;

  const { fields } = content.personnel;

  const rows = [
    {
      label: fields.nameLabel,
      value: fields.nameValue,
      icon: <User className="w-4 h-4 text-[#C5A45A]" />,
    },
    {
      label: fields.organizationLabel,
      value: fields.organizationValue,
      icon: <ShieldCheck className="w-4 h-4 text-[#C5A45A]" />,
    },
    {
      label: fields.departmentLabel,
      value: fields.departmentValue,
      icon: <Building2 className="w-4 h-4 text-[#C5A45A]" />,
    },
    {
      label: fields.applicationLabel,
      value: fields.applicationValue,
      icon: <Briefcase className="w-4 h-4 text-[#C5A45A]" />,
    },
    {
      label: fields.statusLabel,
      value: fields.statusValue,
      icon: <FileText className="w-4 h-4 text-[#C5A45A]" />,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="personnel-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050505]/88 backdrop-blur-sm animate-talon-fade-up"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl border border-[#C5A45A]/45 bg-[#09090B] p-5 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#C5A45A]/25">
          <div className="flex items-center gap-3.5">
            <TalonBadge size={40} glow />
            <div>
              <h2
                id="personnel-modal-title"
                className="font-display text-xl sm:text-2xl font-bold tracking-[0.12em] text-[#F1F3F7] uppercase"
              >
                {content.personnel.modalTitle}
              </h2>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C5A45A] uppercase">
                {content.personnel.modalSubtitle}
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

        {/* Personnel Record Rows */}
        <div className="mt-6 space-y-3">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex flex-wrap items-center justify-between gap-3 border border-[#27272A]/90 bg-[#0F0F12] px-4 py-3.5"
            >
              <div className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.16em] text-[#A8B2C3] uppercase">
                {row.icon}
                <span>{row.label}</span>
              </div>
              <span className="text-sm font-semibold text-[#F1F3F7]">
                {row.value}
              </span>
            </div>
          ))}
        </div>

        {/* Active Applicant Disclaimer */}
        <p className="mt-5 pt-4 border-t border-[#27272A]/80 text-xs leading-relaxed text-[#A8B2C3]">
          {content.personnel.disclaimer}
        </p>
      </div>
    </div>
  );
};
