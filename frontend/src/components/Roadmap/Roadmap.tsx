import React from 'react';
import { Unit } from '../../types';
import { LessonNode } from '../LessonNode/LessonNode';
import { BookOpen } from 'lucide-react';

interface RoadmapProps {
  units: Unit[];
  onSelectLesson: (lessonId: number) => void;
}

export const Roadmap: React.FC<RoadmapProps> = ({ units, onSelectLesson }) => {
  let globalLessonIndex = 0;

  return (
    <div className="flex flex-col items-center max-w-xl mx-auto py-6">
      {units.map((unit) => (
        <div key={unit.id} className="w-full mb-12 flex flex-col items-center">
          
          {/* Unit Banner Header */}
          <div className="w-full bg-[#1CB0F6] text-white p-5 rounded-3xl shadow-[0_6px_0_0_#0A69C4] border-2 border-[#0A69C4] mb-8 text-center relative overflow-hidden">
            <div className="flex items-center justify-center gap-3 mb-1">
              <BookOpen size={24} className="stroke-[2.5]" />
              <h2 className="text-xl font-extrabold uppercase tracking-wide">
                {unit.title}
              </h2>
            </div>
            {unit.description && (
              <p className="text-sm font-medium opacity-90 max-w-md mx-auto">
                {unit.description}
              </p>
            )}
          </div>

          {/* Vertical Winding Path of Lesson Nodes */}
          <div className="flex flex-col items-center relative w-full">
            {unit.lessons.map((lesson) => {
              const node = (
                <LessonNode
                  key={lesson.id}
                  lesson={lesson}
                  onClick={onSelectLesson}
                  offsetIndex={globalLessonIndex}
                />
              );
              globalLessonIndex++;
              return node;
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
