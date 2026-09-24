import React from 'react';

interface ConfidenceBarProps {
  confidence: number; // 0 to 1 (e.g. 0.94)
  label?: string;
  showPercentage?: boolean;
}

export const ConfidenceBar: React.FC<ConfidenceBarProps> = ({
  confidence,
  label,
  showPercentage = true,
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round(confidence * 100)));

  let colorClass = 'bg-[#58CC02]';
  if (percentage < 40) {
    colorClass = 'bg-red-500';
  } else if (percentage < 75) {
    colorClass = 'bg-[#FFC800]';
  }

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-1 text-sm font-bold text-[#3C3C3C]">
          <span>{label}</span>
          {showPercentage && <span>{percentage}%</span>}
        </div>
      )}
      <div className="w-full bg-[#E5E5E5] h-3.5 rounded-full overflow-hidden">
        <div
          className={`${colorClass} h-full rounded-full transition-all duration-300 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
