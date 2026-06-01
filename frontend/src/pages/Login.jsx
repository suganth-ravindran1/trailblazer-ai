import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Plane, AlertTriangle, Loader2 } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const expired = searchParams.get('expired');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(''); // Clear error when typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    const result = await login(formData.email, formData.password);
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 bg-brand-dark overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-[10%] left-[30%] h-[350px] w-[350px] rounded-full bg-brand-accent/20 blur-[130px]" />
        <div className="absolute bottom-[10%] right-[30%] h-[350px] w-[350px] rounded-full bg-brand-primary/20 blur-[130px]" />
      </div>

      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl glass-panel shadow-glass">
        
        {/* Form Logo */}
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="flex items-center gap-2 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-primary to-brand-accent text-brand-dark font-extrabold shadow-neon-glow hover:scale-105 transition-all">
              <Plane className="h-5.5 w-5.5 rotate-45" />
            </div>
            <span className="font-display font-extrabold text-sm tracking-widest text-slate-100">
              SOLOTRAVEL AI
            </span>
          </Link>
          <p className="text-xs text-brand-muted font-medium">Welcome back, Solo Traveler!</p>
        </div>

        {/* Expired session warning */}
        {expired && (
          <div className="mb-4 flex items-center gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 font-semibold">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>Your session has expired. Please sign in again.</span>
          </div>
        )}

        {/* Auth Error block */}
        {error && (
          <div className="mb-4 flex items-center gap-2 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 font-semibold">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Email input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-4 w-4 text-brand-muted" />
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full glass-input pl-10 text-sm"
                required
              />
            </div>
          </div>

          {/* Password input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 h-4 w-4 text-brand-muted" />
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full glass-input pl-10 text-sm"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 px-6 py-3.5 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark font-extrabold text-xs uppercase tracking-wider hover:scale-[1.01] hover:brightness-105 active:scale-95 transition-all shadow-glass-glow flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-brand-dark" />
                Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="mt-8 border-t border-white/5 pt-6 text-center">
          <span className="text-xs text-brand-muted">
            New to SoloTravel AI?{' '}
            <Link to="/register" className="font-semibold text-brand-primary hover:text-brand-secondary transition-all">
              Create an Account
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
