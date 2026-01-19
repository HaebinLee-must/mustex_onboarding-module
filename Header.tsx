import React from 'react';
import { Menu, User } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-white/5 bg-background/80 backdrop-blur-md px-6 py-4 md:px-10">
      <div className="flex items-center gap-3">
        {/* Logo image referencing 'logo.png' in the root directory */}
        <img 
          src="logo.png" 
          alt="CryptoExchange Logo" 
          className="h-10 w-auto object-contain" 
        />
        <h2 className="text-xl font-bold leading-tight tracking-tight text-white">
          FINORA
        </h2>
      </div>

      <div className="flex items-center gap-6">
        <nav className="hidden items-center gap-8 md:flex">
          {['Markets', 'Trade', 'Earn', 'Support'].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium text-gray-400 transition-colors hover:text-primary"
            >
              {item}
            </a>
          ))}
        </nav>
        
        <div className="hidden h-6 w-px bg-white/10 md:block"></div>
        
        <div className="flex items-center gap-3">
          <button className="hidden text-sm font-bold text-gray-300 transition-colors hover:text-white md:block">
            Sign Out
          </button>
          <div className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-surface transition-colors hover:border-primary/50 cursor-pointer">
             <User size={18} className="text-gray-400" />
          </div>
          <button className="md:hidden text-gray-300">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};