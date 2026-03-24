import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Clear any existing session to start fresh
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }, []);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await loginWithGoogle();
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    setError('');
    try {
      // Direct call to login with demo credentials
      await login('demo@greentracker.com', 'demo123');
      // Use replace: true to avoid going back to login
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError('Demo login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen sky-bg flex items-center justify-center p-6 overflow-hidden">
      <div className="grid grid-cols-1 gap-8 items-center max-w-md w-full">
        {/* Login Card */}
        <div className="max-w-md w-full bg-white/70 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-10 border border-white/50 relative z-10 animate-in fade-in zoom-in duration-700">
        <div className="flex flex-col items-center mb-10">
          <div className="bg-primary-600/20 p-4 rounded-3xl mb-4 shadow-inner">
            <Leaf className="text-primary-700" size={56} />
          </div>
          <h2 className="text-4xl font-black text-primary-950 tracking-tight">GreenTracker</h2>
          <p className="text-primary-800/80 font-black uppercase tracking-[0.2em] text-[10px] mt-2">Environment Warrior</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-2xl text-sm border border-red-100 font-bold animate-in fade-in slide-in-from-top-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="block text-xs font-black text-primary-900 uppercase tracking-widest ml-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-4 bg-white/50 border border-primary-100 rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium"
              placeholder="you@example.com"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-black text-primary-900 uppercase tracking-widest ml-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-4 bg-white/50 border border-primary-100 rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-primary-100 hover:bg-primary-700 hover:shadow-xl transform hover:-translate-y-1 transition-all disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Log In'}
          </button>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full bg-white text-gray-700 py-4 rounded-2xl font-black text-lg border border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-3 shadow-sm transform hover:-translate-y-1 transition-all disabled:opacity-50 mt-4"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
            Sign in with Google
          </button>
        </form>

        

        <button
          onClick={handleDemoLogin}
          disabled={loading}
          className="w-full bg-white text-primary-700 py-4 rounded-2xl font-black text-lg hover:bg-primary-50 border border-primary-100 transition-all transform hover:-translate-y-1 shadow-sm"
        >
          {loading ? 'Entering Dashboard...' : 'Demo Login (Quick Preview)'}
        </button>

        <p className="mt-10 text-center text-sm text-gray-500 font-bold">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-600 font-black hover:underline">
            Sign up
          </Link>
        </p>
        </div>

        
      </div>
    </div>
  );
};

export default Login;
