import React from 'react';
import {
  Award,
  ClipboardCheck,
  Eye,
  HeartHandshake,
  MessageSquare,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { StrengthIconKey } from '../data/recruitmentData';

interface StrengthIconProps {
  iconKey: StrengthIconKey;
  className?: string;
}

export const StrengthIcon: React.FC<StrengthIconProps> = ({
  iconKey,
  className = 'w-4 h-4 text-[#C5A45A]',
}) => {
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'heartHandshake':
      return <HeartHandshake className={className} />;
    case 'messageSquare':
      return <MessageSquare className={className} />;
    case 'clipboardCheck':
      return <ClipboardCheck className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'scale':
      return <Scale className={className} />;
    case 'eye':
      return <Eye className={className} />;
    case 'award':
      return <Award className={className} />;
  }
};
