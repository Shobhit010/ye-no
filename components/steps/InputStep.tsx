
import React, { useState } from 'react';

interface InputStepProps {
  onStart: (question: string) => void;
  loading: boolean;
}

const InputStep: React.FC<InputStepProps> = ({ onStart, loading }) => {
  const [val, setVal] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (val.trim()) onStart(val.trim());
  };

  return (
    <div className="fade-in space-y-12">
      <div className="space-y-4">
        <h1 className="serif text-5xl md:text-7xl tracking-tight leading-tight">
          What is the <br /> 
          <span className="text-zinc-500">essential question?</span>
        </h1>
        <p className="text-zinc-500 text-lg max-w-md">
          Indecision is often a result of framing. Describe the choice you're facing.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <textarea
          autoFocus
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="Should I leave my current job for the startup offer?"
          className="w-full bg-transparent border-b border-zinc-800 focus:border-zinc-500 outline-none text-2xl md:text-3xl py-4 resize-none transition-colors placeholder:text-zinc-800"
          rows={2}
        />
        
        <button
          type="submit"
          disabled={loading || !val.trim()}
          className="group flex items-center gap-3 text-lg font-medium hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-zinc-500 border-t-white rounded-full animate-spin" />
              Framing...
            </span>
          ) : (
            <>
              Next 
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </>
          )}
        </button>
      </form>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-zinc-900">
        <div>
          <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">Moments of Clarity</h3>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Accepting an opportunity, ending a habit, setting a boundary, or making a significant purchase.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">Decision Science</h3>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Reducing cognitive load by converting ambiguous anxiety into a structured binary choice.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InputStep;
