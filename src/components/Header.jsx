import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { playTap } from '../utils/tactileSound';

const Header = () => {
  const { cartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    playTap('soft');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Hide header on landing/auth pages
  if (['/', '/login', '/signup'].includes(location.pathname)) return null;

  return (
    <header className="w-full sticky top-0 z-50 bg-surface-container-low border-b border-white/20 skeuo-raised py-2">
      <div className="flex justify-between items-center px-6 py-2 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link 
            to="/home" 
            onClick={() => playTap()}
            className="text-4xl font-black text-primary tracking-tighter font-headline italic skeuo-embossed active:scale-95 transition-transform"
          >
            No<span className="text-on-surface">Q</span>
          </Link>
          <nav className="hidden md:flex items-center gap-2">
            <Link 
              to="/menu" 
              onClick={() => playTap()}
              className={`font-headline font-bold text-base px-6 py-2 rounded-xl transition-all skeuo-tactile ${
                location.pathname === '/menu' 
                  ? 'skeuo-pressed text-primary' 
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              Order Now
            </Link>
            <Link 
              to="/orders" 
              onClick={() => playTap()}
              className={`font-headline font-bold text-base px-6 py-2 rounded-xl transition-all skeuo-tactile ${
                location.pathname === '/orders' 
                  ? 'skeuo-pressed text-primary' 
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              My Orders
            </Link>
          </nav>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="relative hidden sm:block">
            <input 
              className="bg-surface-container-low skeuo-engraved border-none rounded-full px-6 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 w-48 lg:w-64 transition-all" 
              placeholder="Search for delicious food..." 
              type="text"
            />
            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40 text-lg">search</span>
          </div>

          <div className="flex gap-4 items-center">
            <Link 
              to="/cart" 
              onClick={() => playTap()}
              className="p-3 text-primary bg-surface-container-high rounded-full skeuo-tactile relative flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-2xl">shopping_cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-white skeuo-raised">
                  {cartCount}
                </span>
              )}
            </Link>
            
            {user ? (
              <div className="flex items-center gap-4 pl-4 border-l border-outline-variant/30">
                <div className="hidden lg:block text-right">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary/70 leading-none mb-1">Guest</p>
                  <p className="font-headline font-bold text-sm text-on-surface line-clamp-1 max-w-[100px]">{user.name.split(' ')[0]}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="btn-skeuo-secondary !py-2 !px-4 flex items-center gap-2 group"
                >
                  <span className="material-symbols-outlined text-lg group-hover:rotate-180 transition-transform duration-500">logout</span>
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                onClick={() => playTap()}
                className="btn-skeuo !py-2.5 !px-6 text-white text-sm"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
