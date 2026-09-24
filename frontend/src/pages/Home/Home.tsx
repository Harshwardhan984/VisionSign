import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import { ProgressBar } from '../../components/ProgressBar/ProgressBar';
import { StreakBadge } from '../../components/StreakBadge/StreakBadge';
import { XPBadge } from '../../components/XPBadge/XPBadge';
import { User } from '../../types';
import { ArrowRight, Camera, BookOpen, Flame, Star, Trophy } from 'lucide-react';

interface HomeProps {
  user: User | null;
}

export const Home: React.FC<HomeProps> = ({ user }) => {
  const navigate = useNavigate();

  const streak = user?.stats?.streak_count || 12;
  const xp = user?.stats?.total_xp || 1240;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-[#3C3C3C]">
            Welcome back, <span className="text-[#1CB0F6]">{user?.username || 'Learner'}</span>!
          </h1>
          <p className="text-base font-bold text-[#777777] mt-1">
            Ready to continue mastering American Sign Language?
          </p>
        </div>
      </div>

      {/* Main Grid Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Continue Learning Card */}
        <Card className="flex flex-col justify-between hover:border-[#1CB0F6]">
          <div>
            <div className="flex items-center gap-2 text-xs font-black uppercase text-[#1CB0F6] tracking-wider mb-2">
              <BookOpen size={16} />
              <span>Continue Learning</span>
            </div>
            <h2 className="text-2xl font-black text-[#3C3C3C] mb-1">Unit 1: Basic Greetings</h2>
            <p className="text-sm font-bold text-[#777777] mb-6">Master essential signs for Hello, Thank You, Yes & No.</p>
            
            <div className="mb-6">
              <div className="flex justify-between items-center text-xs font-black uppercase text-[#777777] mb-2">
                <span>Unit Progress</span>
                <span>72%</span>
              </div>
              <ProgressBar progress={72} color="primary" height="h-4" />
            </div>
          </div>

          <Button
            variant="primary"
            fullWidth
            onClick={() => navigate('/learn')}
          >
            <span>Continue</span>
            <ArrowRight size={20} />
          </Button>
        </Card>

        {/* Real-Time Translation Card */}
        <Card className="flex flex-col justify-between hover:border-[#FFC800]">
          <div>
            <div className="flex items-center gap-2 text-xs font-black uppercase text-[#FFC800] tracking-wider mb-2">
              <Camera size={16} />
              <span>Real-Time Translation</span>
            </div>
            <h2 className="text-2xl font-black text-[#3C3C3C] mb-1">ASL Live Camera</h2>
            <p className="text-sm font-bold text-[#777777] mb-6">Translate your sign language gestures into text instantly using computer vision.</p>
            
            <div className="h-28 bg-[#F7F9FC] rounded-2xl border-2 border-dashed border-[#E5E5E5] flex items-center justify-center mb-6">
              <div className="text-center text-[#777777]">
                <Camera size={36} className="mx-auto text-[#1CB0F6] mb-1" />
                <span className="text-xs font-bold uppercase tracking-wider">Live Camera Ready</span>
              </div>
            </div>
          </div>

          <Button
            variant="gold"
            fullWidth
            onClick={() => navigate('/translate')}
          >
            <span>Start Translating</span>
            <ArrowRight size={20} />
          </Button>
        </Card>

      </div>

      {/* Your Progress Section */}
      <div>
        <h3 className="text-xl font-black text-[#3C3C3C] mb-4">Your Progress</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <Card className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center text-[#FF9600]">
              <Flame size={32} className="fill-[#FF9600]" />
            </div>
            <div>
              <div className="text-xs font-black uppercase text-[#777777]">Streak</div>
              <div className="text-2xl font-black text-[#3C3C3C]">{streak} days</div>
            </div>
          </Card>

          <Card className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-[#FFC800]">
              <Star size={32} className="fill-[#FFC800]" />
            </div>
            <div>
              <div className="text-xs font-black uppercase text-[#777777]">Total XP</div>
              <div className="text-2xl font-black text-[#3C3C3C]">{xp} XP</div>
            </div>
          </Card>

          <Card className="flex items-center gap-4 cursor-pointer" onClick={() => navigate('/leaderboard')}>
            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-[#1CB0F6]">
              <Trophy size={32} className="fill-[#1CB0F6]" />
            </div>
            <div>
              <div className="text-xs font-black uppercase text-[#777777]">League Rank</div>
              <div className="text-2xl font-black text-[#3C3C3C]">#1 Weekly</div>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
};
