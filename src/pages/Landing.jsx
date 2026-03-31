import React from 'react';
import { Link } from 'react-router-dom';
import { playTap } from '../utils/tactileSound';

const Landing = () => {
  return (
    <main className="relative min-h-screen bg-surface flex flex-col overflow-hidden">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(#944a00_1px,transparent_1px)] [background-size:32px_32px]"></div>
      
      {/* Hero Section */}
      <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center py-20">
        <div className="mb-8 animate-bounce-slow">
           <span className="material-symbols-outlined text- primary text-7xl skeuo-embossed">restaurant</span>
        </div>
        
        <h1 className="font-headline font-black text-7xl md:text-9xl text-on-surface leading-[0.9] tracking-tighter mb-8 skeuo-embossed">
          Artisanal <br/>
          <span className="text-primary italic">Dining</span> Hub
        </h1>
        
        <p className="max-w-2xl text-on-surface-variant text-xl md:text-2xl font-medium leading-relaxed mb-12 opacity-80">
          Experience gourmet culinary creations delivered with precision-crafted hospitality. No queues. No friction. Just pure flavor.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-8">
          <Link 
            to="/login" 
            onClick={() => playTap()}
            className="btn-skeuo px-12 py-6 text-2xl rounded-[2.5rem] flex items-center gap-4 group"
          >
            <span className="font-headline font-black">Order Now</span>
            <span className="material-symbols-outlined text-3xl group-hover:translate-x-2 transition-transform">arrow_forward</span>
          </Link>
          <Link 
            to="/menu" 
            onClick={() => playTap('soft')}
            className="btn-skeuo-secondary px-12 py-6 text-2xl rounded-[2.5rem] flex items-center gap-4 group"
          >
           <span className="font-headline font-black">View Menu</span>
           <span className="material-symbols-outlined text-3xl">restaurant_menu</span>
          </Link>
        </div>
      </section>

      {/* Feature Ribbon */}
      <div className="relative z-10 bg-surface-container-low/80 backdrop-blur-md border-y border-white/20 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex items-center gap-6 p-6 rounded-3xl skeuo-inset">
            <span className="material-symbols-outlined text-4xl text-primary">speed</span>
            <div className="text-left">
              <h3 className="font-headline font-black text-on-surface">Zero Wait</h3>
              <p className="text-xs text-on-surface-variant font-bold">Skip the line entirely.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 p-6 rounded-3xl skeuo-inset">
            <span className="material-symbols-outlined text-4xl text-primary">skillet</span>
            <div className="text-left">
              <h3 className="font-headline font-black text-on-surface">Chef Crafted</h3>
              <p className="text-xs text-on-surface-variant font-bold">Artisanal quality dishes.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 p-6 rounded-3xl skeuo-inset">
            <span className="material-symbols-outlined text-4xl text-primary">touch_app</span>
            <div className="text-left">
              <h3 className="font-headline font-black text-on-surface">Tactile UI</h3>
              <p className="text-xs text-on-surface-variant font-bold">Premium ordering feel.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Landing;
