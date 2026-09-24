import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../../services/auth';
import { Card } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import { LogIn, AlertCircle } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authService.login({ email, password });
      onLoginSuccess();
      navigate('/');
    } catch (err: any) {
      const msg = err.response?.data?.detail || 'Login failed. Please check your credentials.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-[#1CB0F6] text-white rounded-3xl mx-auto flex items-center justify-center font-black text-3xl shadow-[0_4px_0_0_#0A69C4] mb-3">
            V
          </div>
          <h1 className="text-2xl font-black text-[#3C3C3C]">Welcome Back!</h1>
          <p className="text-sm font-bold text-[#777777] mt-1">Log in to continue your ASL journey</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border-2 border-red-200 rounded-2xl flex items-center gap-2 text-red-600 text-sm font-bold">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-black uppercase text-[#777777] mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-4 py-3 border-2 border-[#E5E5E5] rounded-2xl font-bold focus:border-[#1CB0F6] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-[#777777] mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 border-2 border-[#E5E5E5] rounded-2xl font-bold focus:border-[#1CB0F6] focus:outline-none transition-colors"
            />
          </div>

          <Button type="submit" variant="primary" fullWidth disabled={loading} className="mt-4">
            <LogIn size={20} />
            <span>{loading ? 'Logging in...' : 'Log In'}</span>
          </Button>
        </form>

        <div className="mt-6 text-center text-sm font-bold text-[#777777]">
          Don't have an account?{' '}
          <Link to="/signup" className="text-[#1CB0F6] hover:underline font-black">
            Sign Up
          </Link>
        </div>
      </Card>
    </div>
  );
};
