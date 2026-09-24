import React, { useEffect, useState } from 'react';
import { learningService } from '../../services/learning';
import { LeaderboardEntry } from '../../types';
import { Card } from '../../components/Card/Card';
import { Trophy, Medal, Star, Flame, RefreshCw } from 'lucide-react';

export const Leaderboard: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const data = await learningService.getWeeklyLeaderboard();
      setLeaderboard(data.leaderboard);
    } catch (err) {
      // Fallback mock leaderboard data for preview/demonstration
      setLeaderboard([
        { rank: 1, user_id: 101, name: 'Harsh', xp: 1250, streak: 12 },
        { rank: 2, user_id: 102, name: 'Sarah_ASL', xp: 1120, streak: 9 },
        { rank: 3, user_id: 103, name: 'Alex_Sign', xp: 980, streak: 7 },
        { rank: 4, user_id: 104, name: 'Emma_W', xp: 840, streak: 5 },
        { rank: 5, user_id: 105, name: 'David_K', xp: 710, streak: 4 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-[#FFC800] text-[#3C3C3C] p-6 rounded-3xl shadow-[0_6px_0_0_#E5B200] border-2 border-[#E5B200] text-center">
        <div className="w-16 h-16 bg-white rounded-full mx-auto flex items-center justify-center text-[#FFC800] mb-2 shadow-sm">
          <Trophy size={36} className="fill-[#FFC800]" />
        </div>
        <h1 className="text-3xl font-black uppercase tracking-wide">Weekly Diamond League</h1>
        <p className="text-sm font-bold opacity-90 mt-1">Top 3 learners advance to next week's Champions Division!</p>
      </div>

      {loading ? (
        <div className="py-12 flex justify-center text-[#1CB0F6]">
          <RefreshCw size={36} className="animate-spin" />
        </div>
      ) : (
        <Card className="p-4 md:p-6 space-y-2">
          {leaderboard.map((item) => {
            const isTop3 = item.rank <= 3;
            const rankColors = {
              1: 'bg-amber-100 text-[#FFC800] border-amber-300',
              2: 'bg-slate-100 text-slate-500 border-slate-300',
              3: 'bg-orange-100 text-orange-600 border-orange-300',
            };

            return (
              <div
                key={item.user_id}
                className={`flex items-center justify-between p-3.5 rounded-2xl border-2 transition-all ${
                  item.name === 'Harsh'
                    ? 'bg-[#84D8FF]/15 border-[#1CB0F6]'
                    : 'bg-white border-[#E5E5E5] hover:border-gray-300'
                }`}
              >
                {/* Rank & User Info */}
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-lg border ${
                    rankColors[item.rank as keyof typeof rankColors] || 'bg-gray-50 text-[#777777] border-gray-200'
                  }`}>
                    {item.rank === 1 ? '🥇' : item.rank === 2 ? '🥈' : item.rank === 3 ? '🥉' : item.rank}
                  </div>

                  <div>
                    <h3 className="text-base font-black text-[#3C3C3C] flex items-center gap-2">
                      <span>{item.name}</span>
                      {item.name === 'Harsh' && (
                        <span className="text-xs bg-[#1CB0F6] text-white px-2 py-0.5 rounded-md font-bold uppercase">You</span>
                      )}
                    </h3>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#777777]">
                      <span className="flex items-center gap-0.5 text-[#FF9600]">
                        <Flame size={12} className="fill-[#FF9600]" /> {item.streak}d streak
                      </span>
                    </div>
                  </div>
                </div>

                {/* XP Score */}
                <div className="flex items-center gap-1 text-base font-black text-[#FFC800]">
                  <Star size={18} className="fill-[#FFC800]" />
                  <span>{item.xp} XP</span>
                </div>

              </div>
            );
          })}
        </Card>
      )}

    </div>
  );
};
