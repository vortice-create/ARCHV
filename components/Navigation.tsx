import React from 'react';
import { ViewState } from '../types';

interface NavigationProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems: { id: ViewState; label: string }[] = [
    { id: 'FEED', label: 'FEED' },
    { id: 'FIT_CHECK', label: 'FIT CHECK' },
    { id: 'UPLOAD', label: 'UPLOAD' },
    { id: 'MY_ARCHV', label: 'MY ARCHV' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t-2 border-black z-50">
      <div className="flex w-full">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`
              flex-1 py-5 px-1 text-center border-r border-black last:border-r-0
              font-bold text-[10px] md:text-xs uppercase tracking-widest transition-all duration-200
              ${currentView === item.id 
                ? 'bg-black text-white' 
                : 'bg-white text-black hover:bg-gray-100'}
            `}
          >
            {item.label}
          </button>
        ))}
      </div>
      {/* Safe area for iPhone home indicator */}
      <div className={`h-4 w-full ${currentView ? 'bg-black' : 'bg-white'}`}></div>
    </nav>
  );
};

export default Navigation;