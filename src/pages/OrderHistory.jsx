import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { playTap } from '../utils/tactileSound';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      const userStr = localStorage.getItem('user');
      if (!userStr) {
        navigate('/login');
        return;
      }

      const user = JSON.parse(userStr);
      try {
        const response = await fetch(`http://localhost:5000/api/orders/${user.id || user.user_id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch history');
        }

        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        <p className="font-black uppercase tracking-widest text-[10px] text-primary">Loading Orders...</p>
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-10 pb-32">
       <header className="mb-12">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-3 skeuo-letterpress">Your Cravings</p>
        <h1 className="font-headline font-black text-6xl text-on-surface leading-tight tracking-tighter skeuo-embossed">
          Recent <span className="text-primary italic">Orders</span>
        </h1>
      </header>
      
      {error && (
        <div className="p-6 bg-error/10 text-error font-bold rounded-[2rem] skeuo-inset border border-error/20 mb-12">
          {error}
        </div>
      )}

      {orders.length === 0 ? (
        <div className="bg-surface-container-low p-16 rounded-[3rem] text-center skeuo-inset">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant/20 mb-6">shopping_bag</span>
          <p className="text-on-surface-variant font-black uppercase tracking-widest text-xs opacity-50">No Previous Orders</p>
          <button 
            onClick={() => { playTap(); navigate('/menu'); }}
            className="mt-8 btn-skeuo px-8 py-4 text-[10px] uppercase font-black tracking-[0.2em]"
          >
            Start Ordering
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => (
            <div 
              key={order.history_id || order.order_id} 
              onClick={() => { playTap('soft'); navigate('/status'); }}
              className="bg-surface-container-low p-8 rounded-[2.5rem] skeuo-raised flex justify-between items-center group cursor-pointer hover:scale-[1.01] transition-all duration-300 active:skeuo-pressed"
            >
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center skeuo-inset group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-2xl">restaurant</span>
                </div>
                <div>
                  <p className="font-headline text-xl font-black text-on-surface skeuo-embossed uppercase tracking-tight">Order #NQ-{order.order_id}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 mt-1">
                    {new Date(order.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              
              <div className="text-right flex flex-col items-end gap-2">
                <p className="font-headline font-black text-2xl text-primary tracking-tighter skeuo-letterpress">₹{parseFloat(order.total_amount).toFixed(0)}</p>
                <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest skeuo-inset ${
                  order.current_status === 'Delivered' || order.status === 'Delivered'
                    ? 'text-secondary bg-secondary/5' 
                    : 'text-primary bg-primary/5'
                }`}>
                  {order.current_status || order.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default OrderHistory;
