import React from 'react';
import { Lock, Check, Star, Play } from 'lucide-react';
import { Lesson } from '../../types';

interface LessonNodeProps {
  lesson: Lesson;
  onClick: (lessonId: number) => void;
  offsetIndex?: number;
}

export const LessonNode: React.FC<LessonNodeProps> = ({ lesson, onClick, offsetIndex = 0 }) => {
  const isLocked = lesson.status === 'locked';
  const isCompleted = lesson.status === 'completed';
  const isAvailable = lesson.status === 'available' || lesson.status === 'in_progress';

  // Winding horizontal offsets (left, center, right curve)
  const offsets = [
    'translate-x-0',
    'translate-x-12',
    'translate-x-20',
    'translate-x-12',
    'translate-x-0',
    '-translate-x-12',
    '-translate-x-20',
    '-translate-x-12',
  ];
  const offsetClass = offsets[Math.abs(offsetIndex) % offsets.length];

  return (
    <div className={`relative flex flex-col items-center my-5 transition-all duration-300 ${offsetClass}`}>
      {/* Floating XP Badge */}
      <div className="absolute -top-3.5 z-10 bg-[#FFC800] text-[#3C3C3C] text-xs font-black px-3 py-0.5 rounded-full shadow-[0_2px_0_0_#E5B200] border-2 border-amber-300 uppercase tracking-wider select-none">
        +{lesson.xp || 10} XP
      </div>

      {/* Circle Button Node */}
      <button
        disabled={isLocked}
        onClick={() => onClick(lesson.id)}
        className={`w-20 h-20 rounded-full flex items-center justify-center transition-all transform active:translate-y-1 active:shadow-none select-none ${
          isCompleted
            ? 'bg-[#58CC02] shadow-[0_6px_0_0_#46A302] border-4 border-[#46A302] text-white hover:brightness-110'
            : isAvailable
            ? 'bg-[#1CB0F6] shadow-[0_6px_0_0_#0A69C4] border-4 border-[#0A69C4] text-white hover:brightness-110 node-active-pulse'
            : 'bg-[#E5E5E5] shadow-[0_6px_0_0_#AFAFAF] border-4 border-[#AFAFAF] text-[#777777] cursor-not-allowed'
        }`}
      >
        {isCompleted && <Check size={40} className="stroke-[3.5]" />}
        {isAvailable && <Star size={38} className="fill-white stroke-[2.5]" />}
        {isLocked && <Lock size={32} className="stroke-[2.5]" />}
      </button>

      {/* Lesson Label */}
      <div className="mt-2 text-center max-w-[130px]">
        <span className={`text-xs font-extrabold uppercase tracking-wide block ${isLocked ? 'text-[#777777]' : 'text-[#3C3C3C]'}`}>
          {lesson.title}
        </span>
      </div>
    </div>
  );
};
