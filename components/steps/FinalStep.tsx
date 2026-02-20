
import React from 'react';
import { DecisionState } from '../../types';

interface FinalStepProps {
  decision: DecisionState;
  onReset: () => void;
}

const FinalStep: React.FC<FinalStepProps> = ({ decision, onReset }) => {
  return (
    <div className="fade-in space-y-12 pb-20">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-100">
            <path d="M20 6 9 17l-5-5"/>
          </svg>
        </div>
        <h2 className="serif text-5xl tracking-tight">Clarity reached.</h2>
        <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold">Your decision is recorded locally</p>
      </div>

      <div className="bg-zinc-900/40 rounded-3xl border border-zinc-900 overflow-hidden">
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">The Core Question</label>
              <p className="text-xl font-medium text-zinc-300 leading-snug">{decision.reframedQuestion}</p>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">The Decision</label>
              <p className={`text-5xl font-light ${decision.choice === 'YES' ? 'text-emerald-500' : 'text-rose-500'}`}>
                {decision.choice}
              </p>
            </div>
          </div>

          {decision.reflection && (
            <div className="space-y-2 pt-8 border-t border-zinc-800/50">
              <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Your Reflection</label>
              <p className="text-lg italic text-zinc-400">"{decision.reflection}"</p>
            </div>
          )}
        </div>
        
        <div className="bg-zinc-800/20 p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-500">
            {decision.analysis?.reversibility === 'High' 
              ? "Note: This decision is reversible. Revisit if circumstances change drastically."
              : "Note: This is a high-stakes, low-reversibility decision. Honor your commitment."}
          </p>
          <button 
            onClick={() => window.print()}
            className="text-xs font-bold uppercase tracking-widest hover:text-white transition-colors"
          >
            Export as PDF
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onReset}
          className="text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium border-b border-zinc-800 pb-1"
        >
          Make another decision
        </button>
      </div>
    </div>
  );
};

export default FinalStep;
