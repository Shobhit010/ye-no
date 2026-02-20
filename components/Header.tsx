
import React from 'react';

interface HeaderProps {
  onReset: () => void;
}

const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="p-8 flex justify-between items-center w-full max-w-7xl mx-auto">
      <button 
        onClick={onReset}
        className="text-xl font-medium tracking-tighter hover:opacity-70 transition-opacity"
      >
        Yes <span className="text-zinc-500">/</span> No
      </button>
      <div className="flex gap-4 text-xs font-medium text-zinc-500 tracking-wide uppercase">
        <span>Clarity</span>
        <span className="text-zinc-800">•</span>
        <span>Confidence</span>
        <span className="text-zinc-800">•</span>
        <span>Calm</span>
      </div>
    </header>
  );
};

export default Header;
