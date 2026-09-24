import React from 'react';
import { Card } from '../../components/Card/Card';
import { StreakBadge } from '../../components/StreakBadge/StreakBadge';
import { XPBadge } from '../../components/XPBadge/XPBadge';
import { User } from '../../types';
import { User as UserIcon, Calendar, Flame, Star, Award, Target, CheckCircle2 } from 'lucide-react';

interface ProfileProps {
  user: User | null;
}

export const Profile: React.FC<ProfileProps> = ({ user }) => {
  const username = user?.username || 'Harsh';
  const email = user?.email || 'harsh@example.com';
  const totalXp = user?.stats?.total_xp || 1240;
  const streak = user?.stats?.streak_count || 12;
  const longestStreak = user?.stats?.longest_streak || 15;
  const lessonsCompleted = user?.stats?.lessons_completed || 8;
  const accuracy = user?.stats?.total_accuracy || 94.5;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      
      {/* Profile Header Card */}
      <Card className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
        
        {/* Avatar */}
        <div className="w-24 h-24 rounded-full bg-[#1CB0F6] text-white flex items-center justify-center font-black text-4xl shadow-[0_6px_0_0_#0A69C4] border-4 border-[#0A69C4]">
          {username.charAt(0).toUpperCase()}
        </div>

        {/* User Info */}
        <div className="flex-1 space-y-2">
          <h1 className="text-3xl font-black text-[#3C3C3C]">{username}</h1>
          <p className="text-sm font-bold text-[#777777] flex items-center justify-center md:justify-start gap-2">
            <span>{email}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar size={14} /> Joined Sept 2026
            </span>
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
            <StreakBadge streak={streak} size="md" />
            <XPBadge xp={totalXp} size="md" />
          </div>
        </div>

      </Card>

      {/* Overview Statistics Grid */}
      <div>
        <h2 className="text-xl font-black text-[#3C3C3C] mb-4">Statistics Overview</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          
          <Card className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#FF9600] flex items-center justify-center">
              <Flame size={28} className="fill-[#FF9600]" />
            </div>
            <div>
              <div className="text-xs font-black uppercase text-[#777777]">Longest Streak</div>
              <div className="text-xl font-black text-[#3C3C3C]">{longestStreak} days</div>
            </div>
          </Card>

          <Card className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#FFC800] flex items-center justify-center">
              <Star size={28} className="fill-[#FFC800]" />
            </div>
            <div>
              <div className="text-xs font-black uppercase text-[#777777]">Total XP</div>
              <div className="text-xl font-black text-[#3C3C3C]">{totalXp} XP</div>
            </div>
          </Card>

          <Card className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#58CC02] flex items-center justify-center">
              <CheckCircle2 size={28} className="fill-[#58CC02] text-white" />
            </div>
            <div>
              <div className="text-xs font-black uppercase text-[#777777]">Completed</div>
              <div className="text-xl font-black text-[#3C3C3C]">{lessonsCompleted} lessons</div>
            </div>
          </Card>

          <Card className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#1CB0F6] flex items-center justify-center">
              <Target size={28} />
            </div>
            <div>
              <div className="text-xs font-black uppercase text-[#777777]">Avg Accuracy</div>
              <div className="text-xl font-black text-[#3C3C3C]">{accuracy}%</div>
            </div>
          </Card>

        </div>
      </div>

      {/* Badges & Achievements */}
      <Card className="p-6">
        <h2 className="text-xl font-black text-[#3C3C3C] mb-4 flex items-center gap-2">
          <Award size={22} className="text-[#FFC800]" />
          <span>Earned Badges</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          
          <div className="p-4 bg-[#F7F9FC] border-2 border-[#E5E5E5] rounded-2xl text-center space-y-1">
            <div className="text-3xl">🔥</div>
            <div className="text-sm font-black text-[#3C3C3C]">7 Day Streak</div>
            <div className="text-xs font-bold text-[#58CC02]">Unlocked</div>
          </div>

          <div className="p-4 bg-[#F7F9FC] border-2 border-[#E5E5E5] rounded-2xl text-center space-y-1">
            <div className="text-3xl">⭐</div>
            <div className="text-sm font-black text-[#3C3C3C]">1,000 XP Master</div>
            <div className="text-xs font-bold text-[#58CC02]">Unlocked</div>
          </div>

          <div className="p-4 bg-[#F7F9FC] border-2 border-[#E5E5E5] rounded-2xl text-center space-y-1">
            <div className="text-3xl">🤟</div>
            <div className="text-sm font-black text-[#3C3C3C]">First Sign</div>
            <div className="text-xs font-bold text-[#58CC02]">Unlocked</div>
          </div>

          <div className="p-4 bg-[#F7F9FC] border-2 border-[#E5E5E5] rounded-2xl text-center space-y-1 opacity-50">
            <div className="text-3xl">🏆</div>
            <div className="text-sm font-black text-[#3C3C3C]">League Winner</div>
            <div className="text-xs font-bold text-[#777777]">Locked</div>
          </div>

        </div>
      </Card>

    </div>
  );
};
