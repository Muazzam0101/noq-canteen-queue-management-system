import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { playTap } from '../utils/tactileSound';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const serviceFee = 45.00;
  const finalTotal = cartTotal + serviceFee;

  const handleCheckout = async () => {
    playTap();
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }

    const user = JSON.parse(userStr);
    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id || user.user_id,
          totalAmount: finalTotal,
          items: cartItems.map(item => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price
          }))
        })
      });

      if (response.ok) {
        clearCart();
        navigate('/status');
      }
    } catch (error) {
      console.error('Order error:', error);
    }
  };

  if (!cartItems || cartItems.length === 0) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-20 text-center">
        <div className="w-32 h-32 bg-surface-container-high rounded-full flex items-center justify-center mx-auto mb-8 skeuo-inset">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant/20">shopping_basket</span>
        </div>
        <h2 className="font-headline text-4xl font-black text-on-surface skeuo-embossed mb-4">Your Tray is Empty</h2>
        <p className="text-on-surface-variant font-medium mb-10 opacity-70">Your culinary selection is currently empty. Explore our menu to add your favorites.</p>
        <button 
          onClick={() => { playTap(); navigate('/menu'); }}
          className="btn-skeuo px-10 py-4 text-white font-black uppercase tracking-widest text-sm"
        >
          Browse Menu
        </button>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-10 pb-32">
       <header className="mb-12">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-3 skeuo-letterpress">Order Receipt</p>
        <h1 className="font-headline font-black text-6xl text-on-surface leading-tight tracking-tighter skeuo-embossed">
          Confirm <span className="text-primary italic">Selection</span>
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-surface-container-low p-6 rounded-[2.5rem] skeuo-raised flex items-center gap-6 group hover:translate-x-2 transition-all duration-300">
              <div className="w-24 h-24 rounded-3xl overflow-hidden skeuo-inset p-1 shrink-0">
                <img className="w-full h-full object-cover rounded-[1.2rem]" src={item.image} alt={item.name} />
              </div>
              
              <div className="flex-1">
                <h3 className="font-headline font-black text-xl text-on-surface skeuo-embossed">{item.name}</h3>
                <p className="text-primary font-black text-lg skeuo-letterpress">₹{item.price.toFixed(0)}</p>
              </div>

              <div className="flex items-center gap-4 bg-surface-container-high p-2 rounded-2xl skeuo-inset">
                <button 
                  onClick={() => { playTap('soft'); updateQuantity(item.id, -1); }}
                  className="w-10 h-10 flex items-center justify-center bg-surface-container-low rounded-xl skeuo-raised active:skeuo-pressed text-on-surface-variant text-xl font-black"
                >
                  -
                </button>
                <span className="w-8 text-center font-black text-on-surface skeuo-letterpress">{item.quantity}</span>
                <button 
                  onClick={() => { playTap('soft'); updateQuantity(item.id, 1); }}
                  className="w-10 h-10 flex items-center justify-center bg-surface-container-low rounded-xl skeuo-raised active:skeuo-pressed text-on-surface-variant text-xl font-black"
                >
                  +
                </button>
              </div>

              <button 
                onClick={() => { playTap('soft'); removeFromCart(item.id); }}
                className="p-3 text-error/40 hover:text-error transition-colors active:scale-90"
              >
                <span className="material-symbols-outlined">delete_sweep</span>
              </button>
            </div>
          ))}
        </div>

        <aside className="lg:col-span-1">
          <div className="bg-surface-container-low p-8 rounded-[3rem] skeuo-raised sticky top-24 border-t border-white/30">
            <h3 className="font-headline font-black text-2xl text-on-surface skeuo-letterpress mb-8">Order Summary</h3>
            
            <div className="space-y-6 mb-10">
              <div className="flex justify-between items-center text-sm font-bold text-on-surface-variant">
                <span className="opacity-60 uppercase tracking-widest text-[10px]">Sub-total</span>
                <span className="skeuo-letterpress text-lg">₹{cartTotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-bold text-on-surface-variant">
                <span className="opacity-60 uppercase tracking-widest text-[10px]">Service Charge</span>
                <span className="skeuo-letterpress text-lg">₹{serviceFee.toFixed(0)}</span>
              </div>
              <div className="h-px bg-outline-variant/20"></div>
              <div className="flex justify-between items-center">
                <span className="font-black uppercase tracking-widest text-xs text-primary">Total Payable</span>
                <span className="font-headline font-black text-3xl text-on-surface skeuo-embossed tracking-tighter">₹{finalTotal.toFixed(0)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full btn-skeuo py-6 text-xl rounded-[2rem] flex items-center justify-center gap-4 group"
            >
              <span>Place Order</span>
              <span className="material-symbols-outlined text-2xl group-hover:translate-x-2 transition-transform">bolt</span>
            </button>
            
            <p className="mt-6 text-[10px] text-center font-black uppercase tracking-widest text-on-surface-variant/40 italic">
              Secure Checkout via NoQ Hub
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Cart;
