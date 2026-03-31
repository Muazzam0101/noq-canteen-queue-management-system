import React, { useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { playTap } from '../utils/tactileSound';
import { menuItems } from '../data/menuData';

const Menu = () => {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Asian', 'Italian', 'Chinese', 'Continental'];

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesVeg = !vegOnly || item.type === 'Veg';
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesVeg && matchesSearch;
    });
  }, [activeCategory, vegOnly, searchQuery]);

  const handleCategoryChange = (cat) => {
    playTap('soft');
    setActiveCategory(cat);
  };

  const toggleVeg = () => {
    playTap('click');
    setVegOnly(!vegOnly);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-10 pb-32">
      {/* Page Header */}
      <header className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-3 skeuo-letterpress">Culinary Selection</p>
          <h1 className="font-headline font-black text-6xl text-on-surface leading-tight tracking-tighter skeuo-embossed">
            Fresh <span className="text-primary italic">Menu</span>
          </h1>
        </div>
        
        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <input 
            type="text"
            placeholder="Search cravings..."
            className="w-full bg-surface-container-low skeuo-engraved border-none rounded-full px-6 py-3 text-sm focus:ring-2 focus:ring-primary/20 transition-all font-bold text-on-surface"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40">search</span>
        </div>
      </header>

      {/* Tactile Category Strip */}
      <section className="mb-12 overflow-x-auto hide-scrollbar pb-4">
        <div className="flex gap-4 min-w-max px-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-8 py-3 rounded-2xl font-headline font-black text-xs uppercase tracking-widest transition-all duration-300 skeuo-tactile ${
                activeCategory === cat 
                  ? 'skeuo-pressed text-primary bg-surface-container-high translate-y-1' 
                  : 'skeuo-raised text-on-surface-variant/60 hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Filter Options */}
      <section className="mb-10 flex items-center gap-6 px-2">
        <button 
          onClick={toggleVeg}
          className={`flex items-center gap-3 px-6 py-2.5 rounded-full transition-all duration-300 skeuo-tactile border border-white/20 ${
            vegOnly ? 'bg-secondary/10 text-secondary skeuo-pressed' : 'bg-surface-container-low text-on-surface-variant skeuo-raised'
          }`}
        >
          <div className={`w-4 h-4 rounded-full border-2 transition-all ${
            vegOnly ? 'bg-secondary border-secondary shadow-[0_0_8px_rgba(102,102,0,0.5)]' : 'border-on-surface-variant/20'
          }`}></div>
          <span className="text-[10px] font-black uppercase tracking-widest">Vegetarian Only</span>
        </button>
      </section>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 min-h-[40vh]">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div key={item.id} className="bg-surface-container-low rounded-[2.5rem] p-5 skeuo-raised group hover:translate-y-[-8px] transition-all duration-300 flex flex-col h-full border-t border-white/40">
              {/* Image Module */}
              <div className="relative aspect-square rounded-[2rem] overflow-hidden skeuo-inset mb-6 p-2 shrink-0">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover rounded-[1.8rem] group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Diet Light */}
                <div className="absolute top-4 left-4 bg-surface-container-low/90 backdrop-blur-md px-3 py-1.5 rounded-full skeuo-raised flex items-center gap-2 border border-white/20">
                  <div className={`w-2 h-2 rounded-full ${item.type === 'Veg' ? 'bg-secondary shadow-[0_0_6px_rgba(102,102,0,0.8)]' : 'bg-error shadow-[0_0_6px_rgba(186,26,26,0.8)]'}`}></div>
                  <span className="text-[8px] font-black uppercase tracking-widest text-on-surface">{item.type}</span>
                </div>

                <div className="absolute bottom-4 right-4 bg-surface-container-low/80 backdrop-blur-md px-4 py-2 rounded-full skeuo-raised text-[10px] font-black uppercase tracking-widest text-primary">
                  {item.category}
                </div>
              </div>
              
              {/* Content Module */}
              <div className="px-2 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline font-black text-xl text-on-surface skeuo-letterpress leading-tight">{item.name}</h3>
                  <div className="flex items-center gap-1 text-[10px] font-black text-on-surface-variant/40">
                    <span className="material-symbols-outlined text-xs">schedule</span>
                    {item.prepTime}
                  </div>
                </div>
                
                <p className="text-xs text-on-surface-variant font-medium leading-relaxed mb-6 opacity-60 line-clamp-2">
                  {item.description}
                </p>
                
                <div className="mt-auto">
                  <p className="text-primary font-black text-2xl mb-6 skeuo-letterpress tracking-tighter">₹{item.price}</p>
                  
                  <button 
                    onClick={() => { playTap(); addToCart(item); }}
                    className="w-full btn-skeuo py-4 rounded-2xl flex items-center justify-center gap-3 active:skeuo-pressed group/btn transition-all"
                  >
                    <span className="material-symbols-outlined text-xl group-hover/btn:rotate-12">add_circle</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Add to Plate</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="w-24 h-24 bg-surface-container-high rounded-full flex items-center justify-center mx-auto mb-6 skeuo-inset border border-white/10">
              <span className="material-symbols-outlined text-5xl text-on-surface-variant/20">search_off</span>
            </div>
            <p className="font-headline font-black text-2xl text-on-surface skeuo-embossed">No dishes detected</p>
            <p className="text-on-surface-variant text-sm mt-2 font-medium">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Menu;
