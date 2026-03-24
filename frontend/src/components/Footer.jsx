import React from 'react';
import { Instagram, Youtube, Leaf } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-auto py-10 px-8 border-t border-primary-100/50 bg-white/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <div className="bg-primary-600 p-1.5 rounded-lg shadow-lg shadow-primary-200">
            <Leaf className="text-white" size={18} />
          </div>
          <span className="font-black text-primary-900 tracking-tighter text-lg">GreenTracker</span>
        </div>

        <div className="text-center">
          <p className="text-gray-950 dark:text-white font-black text-sm">© 2025 GreenTracker. All rights reserved.</p>
          <p className="text-gray-800 dark:text-gray-400 text-[10px] uppercase font-black tracking-widest mt-1">Empowering Environmental Warriors</p>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="text-gray-400 hover:text-[#E1306C] transition-colors duration-300 transform hover:scale-110">
            <Instagram size={24} />
          </a>
          <a href="#" className="text-gray-400 hover:text-[#FF0000] transition-colors duration-300 transform hover:scale-110">
            <Youtube size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
