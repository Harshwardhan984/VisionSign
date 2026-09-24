import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../../services/auth';
import { Card } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import { UserPlus, AlertCircle } from 'lucide-react';

interface SignupProps {
  onSignupSuccess: () => void;
}

export const Signup: React.FC<SignupProps> = ({ onSignupSuccess }) => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authService.signup({ email, username, password });
      // Auto login after signup
      await authService.login({ email, password });
      onSignupSuccess();
      navigate('/learn');
    } catch (err: any) {
      const msg = err.response?.data?.detail || 'Signup failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-[#58CC02] text-white rounded-3xl mx-auto flex items-center justify-center font-black text-3xl shadow-[0_4px_0_0_#46A302] mb-3">
            V
          </div>
          <h1 className="text-2xl font-black text-[#3C3C3C]">Create Profile</h1>
          <p className="text-sm font-bold text-[#777777] mt-1">Start learning ASL & translation for free</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border-2 border-red-200 rounded-2xl flex items-center gap-2 text-red-600 text-sm font-bold">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-black uppercase text-[#777777] mb-1">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="harsh_asl"
              className="w-full px-4 py-3 border-2 border-[#E5E5E5] rounded-2xl font-bold focus:border-[#1CB0F6] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-[#777777] mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="harsh@example.com"
              className="w-full px-4 py-3 border-2 border-[#E5E5E5] rounded-2xl font-bold focus:border-[#1CB0F6] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-[#777777] mb-1">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full px-4 py-3 border-2 border-[#E5E5E5] rounded-2xl font-bold focus:border-[#1CB0F6] focus:outline-none transition-colors"
            />
          </div>

          <Button type="submit" variant="success" fullWidth disabled={loading} className="mt-4">
            <UserPlus size={20} />
            <span>{loading ? 'Creating Profile...' : 'Create Account'}</span>
          </Button>
        </form>

        <div className="mt-6 text-center text-sm font-bold text-[#777777]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#1CB0F6] hover:underline font-black">
            Log In
          </Link>
        </div>
      </Card>
    </div>
  );
};
