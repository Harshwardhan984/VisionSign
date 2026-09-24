import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { learningService } from '../../services/learning';
import { Unit } from '../../types';
import { Roadmap } from '../../components/Roadmap/Roadmap';
import { Card } from '../../components/Card/Card';
import { BookOpen, RefreshCw } from 'lucide-react';

export const Learn: React.FC = () => {
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchRoadmap = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await learningService.getRoadmap();
      setUnits(data.units);
    } catch (err: any) {
      setError('Could not load learning roadmap. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const handleSelectLesson = (lessonId: number) => {
    navigate(`/learn/lesson/${lessonId}`);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-[#1CB0F6]">
          <RefreshCw size={36} className="animate-spin" />
          <span className="font-extrabold uppercase tracking-wide">Loading Roadmap...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto my-12 px-4">
        <Card className="text-center p-8">
          <BookOpen size={48} className="mx-auto text-[#777777] mb-3" />
          <h2 className="text-xl font-black text-[#3C3C3C] mb-2">Roadmap Offline</h2>
          <p className="text-sm font-bold text-[#777777] mb-4">{error}</p>
          <button onClick={fetchRoadmap} className="btn-duo-primary px-6 py-2.5">
            Retry Connection
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="px-4 py-6">
      <Roadmap units={units} onSelectLesson={handleSelectLesson} />
    </div>
  );
};
