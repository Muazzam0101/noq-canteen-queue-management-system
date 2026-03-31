import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { playTap } from '../utils/tactileSound';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    playTap();
    try {
      const response = await fetch('http://localhost:5000/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/dashboard');
      } else {
        setError(data.error || 'Registration Failed');
      }
    } catch (err) {
      setError('Connection to Kitchen Lost');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="min-h-[90vh] flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_bottom_right,var(--color-surface-bright)_0%,var(--color-surface)_100%)]">
      <div className="mb-10 text-center">
        <Link to="/home" onClick={() => playTap('soft')} className="text-6xl font-black text-primary tracking-tighter font-headline italic skeuo-embossed block mb-2">
          No<span className="text-on-surface">Q</span>
        </Link>
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-on-surface-variant/40 skeuo-letterpress">Join the Culinary Hub</p>
      </div>

      <div className="w-full max-w-xl bg-surface-container-low rounded-[3rem] p-10 skeuo-raised relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary/20 via-primary to-primary/20 opacity-30"></div>
        
        <header className="mb-10 text-center">
          <h1 className="font-headline font-black text-4xl text-on-surface skeuo-embossed">Create Account</h1>
          <p className="text-on-surface-variant font-medium mt-2 text-sm">Join NoQ and experience premium dining at your fingertips.</p>
        </header>

        {error && (
          <div className="mb-8 p-4 bg-error/10 border border-error/20 rounded-2xl text-error text-xs font-black uppercase tracking-widest skeuo-inset flex items-center justify-center gap-3">
             <span className="material-symbols-outlined text-sm">warning</span>
             {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-4 skeuo-letterpress">Full Name</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/30 group-focus-within:text-primary transition-colors">person</span>
              <input
                type="text"
                name="name"
                required
                className="w-full bg-surface-container-high skeuo-inset border-none rounded-2xl py-4 pl-14 pr-6 text-on-surface font-bold placeholder:text-on-surface-variant/20 focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-4 skeuo-letterpress">Email Address</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/30 group-focus-within:text-primary transition-colors">alternate_email</span>
              <input
                type="email"
                name="email"
                required
                className="w-full bg-surface-container-high skeuo-inset border-none rounded-2xl py-4 pl-14 pr-6 text-on-surface font-bold placeholder:text-on-surface-variant/20 focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-4 skeuo-letterpress">Phone Number</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/30 group-focus-within:text-primary transition-colors">call</span>
              <input
                type="tel"
                name="phone"
                required
                className="w-full bg-surface-container-high skeuo-inset border-none rounded-2xl py-4 pl-14 pr-6 text-on-surface font-bold placeholder:text-on-surface-variant/20 focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-4 skeuo-letterpress">Choose Password</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/30 group-focus-within:text-primary transition-colors">key</span>
              <input
                type="password"
                name="password"
                required
                className="w-full bg-surface-container-high skeuo-inset border-none rounded-2xl py-4 pl-14 pr-6 text-on-surface font-bold placeholder:text-on-surface-variant/20 focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <button
            type="submit"
            className="md:col-span-2 w-full btn-skeuo py-5 rounded-2xl flex items-center justify-center gap-4 group mt-6"
          >
            <span className="font-headline font-black text-xl text-white">Join the Community</span>
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">restaurant</span>
          </button>
        </form>

        <footer className="mt-10 pt-8 border-t border-outline-variant/10 text-center">
          <p className="text-xs font-bold text-on-surface-variant/50">
            Already a Guest? <Link to="/login" onClick={() => playTap('soft')} className="text-primary hover:underline ml-1">Log In Here</Link>
          </p>
        </footer>
      </div>
    </main>
  );
};

export default Signup;
