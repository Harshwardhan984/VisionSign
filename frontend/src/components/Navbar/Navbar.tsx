import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, BookOpen, Camera, Trophy, User as UserIcon, LogOut } from 'lucide-react';
import { StreakBadge } from '../StreakBadge/StreakBadge';
import { XPBadge } from '../XPBadge/XPBadge';
import { User } from '../../types';

interface NavbarProps {
  user: User | null;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Learn', path: '/learn', icon: BookOpen },
    { label: 'Translate', path: '/translate', icon: Camera },
    { label: 'Leaderboard', path: '/leaderboard', icon: Trophy },
    { label: 'Profile', path: '/profile', icon: UserIcon },
  ];

  const streak = user?.stats?.streak_count || 0;
  const xp = user?.stats?.total_xp || 0;

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-[#E5E5E5] px-4 md:px-8 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 text-2xl font-black text-[#1CB0F6] tracking-wide hover:opacity-90 transition-opacity">
          <div className="w-10 h-10 rounded-2xl bg-[#1CB0F6] text-white flex items-center justify-center font-extrabold text-xl shadow-[0_3px_0_0_#0A69C4]">
            V
          </div>
          <span>VisionSign</span>
        </Link>

        {/* Navigation Items */}
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold uppercase text-sm transition-all ${
                  isActive
                    ? 'bg-[#84D8FF]/20 text-[#1CB0F6] border-2 border-[#1CB0F6]'
                    : 'text-[#777777] hover:bg-gray-100 border-2 border-transparent'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Badges & Actions */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <StreakBadge streak={streak} size="sm" />
              <XPBadge xp={xp} size="sm" />
              <button
                onClick={onLogout}
                title="Logout"
                className="p-2 rounded-2xl text-[#777777] hover:bg-gray-100 hover:text-red-500 border-2 border-transparent transition-all"
              >
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/login')}
                className="btn-duo-outline text-sm px-4 py-2"
              >
                Log In
              </button>
              <button
                onClick={() => navigate('/signup')}
                className="btn-duo-primary text-sm px-4 py-2"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex justify-around border-t border-[#E5E5E5] mt-3 pt-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-bold uppercase ${
                isActive ? 'text-[#1CB0F6]' : 'text-[#777777]'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
};
