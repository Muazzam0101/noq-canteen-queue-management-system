import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { playTap } from '../utils/tactileSound';

const BottomNav = () => {
  const location = useLocation();
  
  if (['/', '/login', '/signup'].includes(location.pathname)) return null;

  const navItems = [
    { label: 'Menu', icon: 'restaurant_menu', path: '/menu' },
    { label: 'Cart', icon: 'shopping_basket', path: '/cart' },
    { label: 'Track', icon: 'speed', path: '/status' },
    { label: 'History', icon: 'receipt_long', path: '/orders' },
  ];

  return (
    <nav className="sm:hidden fixed bottom-6 left-6 right-6 z-50">
      <div className="bg-surface-container-low skeuo-raised rounded-3xl p-2 flex justify-around items-center border border-white/20">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => playTap(isActive ? 'soft' : 'click')}
              className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all duration-200 ${
                isActive 
                  ? 'skeuo-pressed text-primary scale-95' 
                  : 'text-on-surface-variant skeuo-tactile active:scale-95'
              }`}
            >
              <span className={`material-symbols-outlined text-2xl ${isActive ? 'fill-1' : ''}`}>
                {item.icon}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest leading-none">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
