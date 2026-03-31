import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { playTap } from '../utils/tactileSound';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
    } else {
      setUser(JSON.parse(userStr));
    }
  }, [navigate]);

  if (!user) return null;

  return (
    <main className="max-w-7xl mx-auto px-6 py-10 pb-32">
      <header className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-3 skeuo-letterpress">Guest Control Panel</p>
          <h1 className="font-headline font-black text-6xl text-on-surface leading-tight tracking-tighter skeuo-embossed">
            Canteen <span className="text-primary italic">Hub</span>
          </h1>
        </div>
        <div className="bg-surface-container-low px-8 py-4 rounded-[2rem] skeuo-raised flex items-center gap-4 border-t border-white/40">
          <div className="w-3 h-3 rounded-full bg-secondary shadow-[0_0_8px_rgba(102,102,0,0.6)] animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-widest text-secondary skeuo-letterpress">Kitchen Live</span>
        </div>
      </header>

      {/* Skeuomorphic Chips (Categories) */}
      <section className="mb-16 overflow-x-auto pb-6 hide-scrollbar">
        <div className="flex gap-6 min-w-max px-2">
          <Link 
            to="/menu" 
            onClick={() => playTap()}
            className="flex items-center gap-4 px-8 py-4 btn-skeuo text-white rounded-2xl transition-all"
          >
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>grid_view</span>
            <span className="font-black tracking-widest uppercase text-xs">All Modules</span>
          </Link>
          {['Italian', 'Asian', 'Burgers', 'Bakery', 'Coffee'].map((cat) => (
            <Link 
              key={cat} 
              to="/menu" 
              onClick={() => playTap('soft')}
              className="flex items-center gap-4 px-8 py-4 btn-skeuo-secondary rounded-2xl group transition-all"
            >
              <span className="material-symbols-outlined text-2xl text-primary/40 group-hover:text-primary transition-colors">restaurant_menu</span>
              <span className="font-bold tracking-tight text-on-surface-variant group-hover:text-on-surface">{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <div className="space-y-12">
        <div className="flex items-center gap-4 mb-4">
          <h2 className="font-headline font-black text-xl text-on-surface-variant uppercase tracking-widest skeuo-letterpress">Trending Workbench</h2>
          <div className="h-px flex-1 bg-outline-variant/20"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div className="md:col-span-2 group">
            <div className="bg-surface-container-low rounded-[3rem] overflow-hidden skeuo-raised skeuo-tactile hover:scale-[1.02] p-4 transition-all duration-500">
              <div className="relative h-80 rounded-[2.5rem] overflow-hidden">
                <img 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ2yUiKdQEJDFGFihfUgWnkKebnCoFptghx3aXNR47g3OhqEetoBRbkQHFv3UndwXrRibmPiJ4BAdmezFVRmYjDPPYWpO8th6lJ6tquL7hSHAOqfw1p9qiZX2nNQGSx3QQVXJukAtMrdkbOyw3k9qwdK2oJ2iCJFvjF4dloDtsqNNaZFr_GPus4juvQxw_2GQuioJfFk8D4y0RHrUKy1O-oUOTJtst-oo2YPdfd3mVozdMxb6ku5S0-5xvp5JpwNgGAIqWSKSF8RxE" 
                  alt="Trending" 
                />
                <div className="absolute top-6 right-6 bg-primary px-5 py-2 rounded-full font-black text-white text-[10px] uppercase tracking-widest skeuo-raised animate-pulse">
                  Live Feed
                </div>
              </div>
              
              <div className="p-8 flex flex-col md:flex-row justify-between items-center md:items-end gap-6 text-center md:text-left">
                <div className="space-y-3">
                  <h3 className="font-headline text-4xl font-black text-on-surface tracking-tight skeuo-embossed">Hearth & Ember</h3>
                  <div className="flex items-center justify-center md:justify-start gap-6 font-bold text-xs uppercase tracking-widest text-on-surface-variant/60">
                    <span className="flex items-center gap-2 skeuo-letterpress">
                      <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> 
                      4.9 Rating
                    </span>
                    <span className="flex items-center gap-2 skeuo-letterpress">
                      <span className="material-symbols-outlined text-primary text-xl">speed</span> 
                      20m Wait
                    </span>
                  </div>
                </div>
                
                <Link 
                  to="/menu" 
                  onClick={() => playTap()}
                  className="btn-skeuo !p-6 rounded-full flex items-center justify-center w-20 h-20 group active:scale-90"
                >
                  <span className="material-symbols-outlined text-3xl font-black group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-high rounded-[3rem] skeuo-raised p-8 flex flex-col items-center justify-center text-center space-y-6">
             <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center skeuo-inset">
               <span className="material-symbols-outlined text-4xl text-primary">analytics</span>
             </div>
             <div>
               <h4 className="font-headline font-black text-on-surface tracking-tight">Active Analytics</h4>
               <p className="text-sm text-on-surface-variant font-medium mt-2">Monitor your culinary performance and efficiency metrics.</p>
             </div>
             <button onClick={() => playTap('soft')} className="btn-skeuo-secondary text-xs uppercase font-black tracking-widest w-full">View Logs</button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
