import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#f5f5dc] dark:bg-[#1b1d0e] w-full py-12 mt-20 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-10 gap-8">
        <div className="text-center md:text-left">
          <span className="text-xl font-bold text-[#944a00]">NoQ</span>
          <p className="font-body text-sm text-[#303221]/70 mt-2">© 2024 NoQ Culinary Workbench</p>
        </div>
        <div className="flex gap-8">
          <a className="text-[#303221] hover:text-[#944a00] transition-colors font-body font-medium text-sm" href="#">Our Story</a>
          <a className="text-[#303221] hover:text-[#944a00] transition-colors font-body font-medium text-sm" href="#">Chefs</a>
          <a className="text-[#303221] hover:text-[#944a00] transition-colors font-body font-medium text-sm" href="#">Privacy</a>
          <a className="text-[#303221] hover:text-[#944a00] transition-colors font-body font-medium text-sm" href="#">Support</a>
        </div>
        <div className="flex gap-4">
          <span className="material-symbols-outlined text-outline">language</span>
          <span className="material-symbols-outlined text-outline">share</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
