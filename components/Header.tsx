
import React from 'react';
import { Menu, Search, Bell } from 'lucide-react';
import StatusIndicator from './StatusIndicator';

interface HeaderProps {
  setIsOpen: (isOpen: boolean) => void;
  title: string;
}

const Header: React.FC<HeaderProps> = ({ setIsOpen, title }) => {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3 sm:py-4">
      <div className="flex items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsOpen(true)}
            className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 hidden xs:block truncate max-w-[120px] sm:max-w-none">{title}</h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden xs:block">
            <StatusIndicator />
          </div>
          
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full border border-slate-200 text-slate-400">
            <Search className="w-4 h-4" />
            <input 
              type="text" 
              placeholder="Quick search..." 
              className="bg-transparent border-none outline-none text-sm text-slate-600 placeholder:text-slate-400 w-24 focus:w-40 transition-all duration-300" 
            />
          </div>

          <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 border-2 border-white rounded-full"></span>
          </button>

          <div className="w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-sm flex-shrink-0">
            AD
          </div>
        </div>
      </div>
      
      {/* Mobile-only status indicator for very small screens */}
      <div className="xs:hidden pt-2 flex justify-end">
        <StatusIndicator />
      </div>
    </header>
  );
};

export default Header;
