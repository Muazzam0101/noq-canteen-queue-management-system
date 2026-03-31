import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { playTap } from '../utils/tactileSound';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) navigate('/dashboard');
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    playTap();

    // Hardcoded fallback for demonstration/frontend-only deployment
    if (email === 'test@noq.com' && password === 'test123') {
      const mockUser = { id: 999, name: 'Test Guest', email: 'test@noq.com' };
      localStorage.setItem('user', JSON.stringify(mockUser));
      navigate('/dashboard');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/dashboard');
      } else {
        setError(data.error || 'Access Denied');
      }
    } catch (err) {
      setError('System Connection Offline. Try test@noq.com / test123');
    }
  };

  return (
    <main className="min-h-[90vh] flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top_left,var(--color-surface-bright)_0%,var(--color-surface)_100%)]">
      <div className="mb-12 text-center animate-fade-in">
        <Link to="/home" onClick={() => playTap('soft')} className="text-7xl font-black text-primary tracking-tighter font-headline italic skeuo-embossed block mb-2">
          No<span className="text-on-surface">Q</span>
        </Link>
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-on-surface-variant/40 skeuo-letterpress">Digital Dining Hub</p>
      </div>

      <div className="w-full max-w-md bg-surface-container-low rounded-[3rem] p-10 skeuo-raised relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary/20 via-primary to-primary/20 opacity-30"></div>
        
        <header className="mb-10">
          <h1 className="font-headline font-black text-4xl text-on-surface skeuo-embossed">Welcome Back</h1>
          <p className="text-on-surface-variant font-medium mt-2 text-sm">Sign in to access your gourmet menu.</p>
        </header>

        {error && (
          <div className="mb-8 p-4 bg-error/10 border border-error/20 rounded-2xl text-error text-xs font-black uppercase tracking-widest skeuo-inset flex items-center gap-3">
             <span className="material-symbols-outlined text-sm">warning</span>
             {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-4 skeuo-letterpress">Email Address</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/30 group-focus-within:text-primary transition-colors">alternate_email</span>
              <input
                type="email"
                required
                className="w-full bg-surface-container-high skeuo-inset border-none rounded-2xl py-5 pl-14 pr-6 text-on-surface font-bold placeholder:text-on-surface-variant/20 focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="guest@noq.hub"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center px-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 skeuo-letterpress">Password</label>
              <button type="button" className="text-[9px] font-black uppercase tracking-widest text-primary/60 hover:text-primary transition-colors">Forgot?</button>
            </div>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/30 group-focus-within:text-primary transition-colors">key</span>
              <input
                type="password"
                required
                className="w-full bg-surface-container-high skeuo-inset border-none rounded-2xl py-5 pl-14 pr-6 text-on-surface font-bold placeholder:text-on-surface-variant/20 focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full btn-skeuo py-5 rounded-2xl flex items-center justify-center gap-4 group mt-10"
          >
            <span className="font-headline font-black text-xl">Enter Kitchen</span>
            <span className="material-symbols-outlined text-2xl group-hover:translate-x-1 transition-transform">power_settings_new</span>
          </button>
        </form>

        <footer className="mt-10 pt-8 border-t border-outline-variant/10 text-center">
          <p className="text-xs font-bold text-on-surface-variant/50">
            New Guest? <Link to="/signup" onClick={() => playTap('soft')} className="text-primary hover:underline ml-1">Create Account</Link>
          </p>
        </footer>
      </div>
    </main>
  );
};

export default Login;
