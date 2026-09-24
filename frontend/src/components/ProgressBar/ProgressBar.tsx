import React from 'react';

interface ProgressBarProps {
  progress: number; // 0 to 100
  color?: 'primary' | 'success' | 'gold';
  height?: string;
  showPercentage?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = 'primary',
  height = 'h-4',
  showPercentage = false,
}) => {
  const colorClasses = {
    primary: 'bg-[#1CB0F6]',
    success: 'bg-[#58CC02]',
    gold: 'bg-[#FFC800]',
  };

  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div className="w-full flex items-center gap-3">
      <div className={`w-full bg-[#E5E5E5] rounded-full overflow-hidden ${height}`}>
        <div
          className={`${colorClasses[color]} ${height} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showPercentage && (
        <span className="font-bold text-sm text-[#777777] min-w-[3rem] text-right">
          {Math.round(clamped)}%
        </span>
      )}
    </div>
  );
};
