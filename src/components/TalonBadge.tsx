import React from 'react';

interface TalonBadgeProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

const LSPD_SEAL_SRC = '/assets/aistudio/1c774a0c-1251-4439-a33e-b0ca0fe030d1__1__34a235a6.png';

export const TalonBadge: React.FC<TalonBadgeProps> = ({
  className = '',
  size = 44,
  glow = false,
}) => {
  return (
    <img
      src={LSPD_SEAL_SRC}
      alt="Los Santos Police Department Seal"
      width={size}
      height={size}
      referrerPolicy="no-referrer"
      draggable={false}
      style={{ width: size, height: size }}
      className={`shrink-0 rounded-full object-contain ${
        glow ? 'animate-badge-glow' : ''
      } ${className}`}
    />
  );
};
