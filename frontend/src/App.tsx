import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { authService } from './services/auth';
import { User } from './types';
import { Navbar } from './components/Navbar/Navbar';
import { Home } from './pages/Home/Home';
import { Learn } from './pages/Learn/Learn';
import { LessonPage } from './pages/Lesson/Lesson';
import { Translate } from './pages/Translate/Translate';
import { Profile } from './pages/Profile/Profile';
import { Leaderboard } from './pages/Leaderboard/Leaderboard';
import { Login } from './pages/Login/Login';
import { Signup } from './pages/Signup/Signup';

export const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    if (authService.isAuthenticated()) {
      try {
        const u = await authService.getMe();
        setUser(u);
      } catch (err) {
        setUser(null);
      }
    } else {
      // Fallback default demo user object for smooth unauthenticated browsing
      setUser({
        id: 1,
        email: 'harsh@example.com',
        username: 'Harsh',
        created_at: new Date().toISOString(),
        stats: {
          total_xp: 1240,
          streak_count: 12,
          longest_streak: 15,
          lessons_completed: 8,
          total_accuracy: 94.5
        }
      });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleLogout = async () => {
    await authService.logout();
    setUser(null);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[#F7F9FC]">
        <Navbar user={user} onLogout={handleLogout} />
        
        <main className="flex-1 pb-12">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/lesson/:id" element={<LessonPage onProgressUpdate={fetchUser} />} />
            <Route path="/translate" element={<Translate />} />
            <Route path="/profile" element={<Profile user={user} />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/login" element={<Login onLoginSuccess={fetchUser} />} />
            <Route path="/signup" element={<Signup onSignupSuccess={fetchUser} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
