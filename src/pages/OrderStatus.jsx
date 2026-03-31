import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { playTap } from '../utils/tactileSound';

const OrderStatus = () => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLatestOrder = async () => {
      const userStr = localStorage.getItem('user');
      if (!userStr) {
        navigate('/login');
        return;
      }
      const user = JSON.parse(userStr);

      try {
        const response = await fetch(`http://localhost:5000/api/orders/${user.id || user.user_id}`);
        const data = await response.json();
        if (data && data.length > 0) {
          setOrder(data[0]); // Get most recent
        }
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestOrder();
    const interval = setInterval(fetchLatestOrder, 10000); // Poll every 10s
    return () => clearInterval(interval);
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        <p className="font-black uppercase tracking-widest text-[10px] text-primary">Synchronizing Kitchen...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-20 text-center">
        <div className="w-32 h-32 bg-surface-container-high rounded-full flex items-center justify-center mx-auto mb-8 skeuo-inset">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant/20">visibility_off</span>
        </div>
        <h2 className="font-headline text-4xl font-black text-on-surface skeuo-embossed mb-4">No Active Orders</h2>
        <p className="text-on-surface-variant font-medium mb-10 opacity-70">We couldn't detect any active orders for your account.</p>
        <button 
          onClick={() => { playTap(); navigate('/menu'); }}
          className="btn-skeuo px-10 py-4 text-white font-black uppercase tracking-widest text-sm"
        >
          View Menu
        </button>
      </main>
    );
  }

  const statusSteps = ['Preparing', 'Ready', 'In Transit', 'Delivered'];
  const currentStepIndex = statusSteps.indexOf(order.status === 'Prepared' ? 'Ready' : order.status || 'Preparing');

  return (
    <main className="max-w-7xl mx-auto px-6 py-10 pb-32">
      {/* Page Header */}
      <header className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-3 skeuo-letterpress">Live Update</p>
          <h1 className="font-headline font-black text-6xl text-on-surface leading-tight tracking-tighter skeuo-embossed">
            Order <span className="text-primary italic">Status</span>
          </h1>
          <p className="text-on-surface-variant font-bold text-xs uppercase tracking-widest mt-4 opacity-60">Order ID: #NQ-{order.order_id}</p>
        </div>
        <button onClick={() => { playTap('soft'); window.location.reload(); }} className="btn-skeuo-secondary flex items-center gap-2 py-3 px-6 text-xs uppercase font-black tracking-widest">
           <span className="material-symbols-outlined text-lg">refresh</span>
           Refresh Tracking
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Main Status Monitor */}
        <div className="lg:col-span-8 space-y-12">
          <section className="bg-surface-container-low rounded-[3rem] p-10 skeuo-raised relative overflow-hidden border-t border-white/30">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary skeuo-inset border border-primary/20">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {order.status === 'Prepared' ? 'restaurant' : 'local_fire_department'}
                  </span>
                </div>
                <div>
                  <h2 className="font-headline font-black text-3xl text-on-surface skeuo-embossed">
                    {order.status === 'Prepared' ? 'Ready for Pickup' : 'Chef is Cooking'}
                  </h2>
                  <p className="text-on-surface-variant font-medium text-sm mt-1">{order.status === 'Prepared' ? 'Your selection is ready for serving.' : 'The kitchen is preparing your culinary request.'}</p>
                </div>
              </div>
              <div className="px-8 py-4 rounded-full bg-surface-container-high skeuo-inset text-primary font-black uppercase tracking-widest text-xs">
                {order.status === 'Prepared' ? 'Ready' : order.status}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative py-12 px-4">
              <div className="absolute top-1/2 left-0 w-full h-4 -translate-y-1/2 bg-surface-container-high skeuo-inset rounded-full"></div>
              <div 
                className="absolute top-1/2 left-0 h-4 -translate-y-1/2 bg-gradient-to-r from-primary to-primary-container rounded-full z-10 shadow-[0_0_15px_rgba(148,74,0,0.4)] transition-all duration-1000"
                style={{ width: `${((currentStepIndex + 1) / statusSteps.length) * 100}%` }}
              ></div>
              
              <div className="relative z-20 flex justify-between items-center">
                {statusSteps.map((step, idx) => (
                  <div key={step} className="flex flex-col items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                      idx <= currentStepIndex 
                        ? 'bg-primary text-white skeuo-raised scale-110' 
                        : 'bg-surface-container-high text-on-surface-variant/30 skeuo-inset'
                    }`}>
                      <span className="material-symbols-outlined text-xl">
                        {idx <= currentStepIndex ? 'check' : 'radio_button_unchecked'}
                      </span>
                    </div>
                    <span className={`font-black text-[10px] uppercase tracking-widest ${
                      idx <= currentStepIndex ? 'text-primary' : 'text-on-surface-variant/30'
                    }`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Map/Courier section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-surface-container-low rounded-[3rem] p-8 skeuo-raised relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 opacity-40 skeuo-inset m-2 rounded-[2.5rem]"></div>
              <div className="relative z-10 h-full flex flex-col justify-between space-y-12">
                <div className="flex justify-between items-start">
                   <h3 className="font-headline font-black text-xl text-on-surface skeuo-letterpress">Positioning</h3>
                   <span className="material-symbols-outlined text-primary">location_searching</span>
                </div>
                <div className="bg-surface-container-low/90 backdrop-blur-md p-5 rounded-[2rem] skeuo-raised border border-white/40">
                  <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 mb-2">Live Tracking</p>
                  <p className="text-on-surface font-bold text-lg leading-tight">Courier is near <span className="text-primary italic">Sector 7G</span></p>
                </div>
              </div>
            </div>
            
            <div className="bg-surface-container-high rounded-[3rem] p-10 skeuo-raised flex flex-col items-center justify-center text-center space-y-6">
               <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center skeuo-inset">
                 <span className="material-symbols-outlined text-4xl text-primary">headset_mic</span>
               </div>
               <div>
                 <h4 className="font-headline font-black text-on-surface tracking-tight">Support Line</h4>
                 <p className="text-xs text-on-surface-variant font-semibold mt-2 px-4">Direct line to our kitchen guest support.</p>
               </div>
               <button onClick={() => playTap('soft')} className="btn-skeuo-secondary text-[10px] uppercase font-black tracking-widest w-full py-4">Contact Kitchen</button>
            </div>
          </div>
        </div>

        {/* Manifest Detail */}
        <aside className="lg:col-span-4">
          <div className="bg-surface-container-low rounded-[3rem] p-10 skeuo-raised border-t border-white/30">
            <h3 className="font-headline font-black text-2xl mb-8 text-on-surface skeuo-letterpress pb-4 border-b border-outline-variant/10">Summary</h3>
            <div className="space-y-8 mb-10">
              <div className="flex justify-between items-center">
                 <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Total Charged</span>
                 <span className="font-headline font-black text-3xl text-primary tracking-tighter skeuo-letterpress">₹{parseFloat(order.total_amount).toFixed(0)}</span>
              </div>
              <div className="p-6 bg-surface-container-high rounded-[2rem] skeuo-inset">
                 <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-3">Kitchen Log</p>
                 <p className="text-xs text-on-surface-variant font-bold leading-relaxed italic">"Fresh ingredients sourced. Quality check complete. Awaiting dispatch."</p>
              </div>
            </div>
            
            <button 
              onClick={() => { playTap(); navigate('/dashboard'); }}
              className="w-full btn-skeuo-secondary py-5 rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined">dashboard</span>
              <span className="font-black uppercase tracking-widest text-[10px]">Back to Hub</span>
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default OrderStatus;
