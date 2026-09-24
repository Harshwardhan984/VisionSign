import React from 'react';
import { Star } from 'lucide-react';

interface XPBadgeProps {
  xp: number;
  size?: 'sm' | 'md' | 'lg';
}

export const XPBadge: React.FC<XPBadgeProps> = ({ xp, size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-sm px-2.5 py-1 gap-1',
    md: 'text-base px-3.5 py-1.5 gap-1.5',
    lg: 'text-lg px-4 py-2 gap-2',
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  return (
    <div className={`inline-flex items-center font-extrabold rounded-2xl bg-amber-50 text-[#FFC800] border-2 border-amber-200 select-none ${sizeClasses[size]}`}>
      <Star size={iconSizes[size]} className="fill-[#FFC800]" />
      <span>{xp} XP</span>
    </div>
  );
};
