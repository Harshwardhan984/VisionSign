import React from 'react';
import { Flame } from 'lucide-react';

interface StreakBadgeProps {
  streak: number;
  size?: 'sm' | 'md' | 'lg';
}

export const StreakBadge: React.FC<StreakBadgeProps> = ({ streak, size = 'md' }) => {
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
    <div className={`inline-flex items-center font-extrabold rounded-2xl bg-orange-50 text-[#FF9600] border-2 border-orange-200 select-none ${sizeClasses[size]}`}>
      <Flame size={iconSizes[size]} className="fill-[#FF9600] animate-bounce" />
      <span>{streak}</span>
    </div>
  );
};
