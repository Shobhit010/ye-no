
import React, { useState } from 'react';

interface ReflectionStepProps {
  choice: 'YES' | 'NO';
  onComplete: (reflection: string) => void;
}

const ReflectionStep: React.FC<ReflectionStepProps> = ({ choice, onComplete }) => {
  const [val, setVal] = useState('');

  return (
    <div className="fade-in space-y-12">
      <div className="space-y-4">
        <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Post-Decision Reflection</span>
        <h2 className="serif text-4xl md:text-6xl">
          You chose <span className={choice === 'YES' ? 'text-emerald-500' : 'text-rose-500'}>{choice}</span>.
        </h2>
        <p className="text-zinc-500 text-xl font-light max-w-md">
          Briefly, what made this choice feel right in this moment?
        </p>
      </div>

      <div className="space-y-8">
        <textarea
          autoFocus
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="I realized the growth potential outweighed the fear of failure..."
          className="w-full bg-transparent border-b border-zinc-800 focus:border-zinc-500 outline-none text-xl md:text-2xl py-4 resize-none transition-colors placeholder:text-zinc-800"
          rows={3}
        />
        
        <button
          onClick={() => onComplete(val)}
          className="px-10 py-4 bg-zinc-100 text-zinc-950 font-bold rounded-full hover:bg-white transition-all transform active:scale-95"
        >
          Solidify Choice
        </button>
      </div>
    </div>
  );
};

export default ReflectionStep;
