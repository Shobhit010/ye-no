
import React from 'react';
import { AnalysisResult } from '../../types';

interface AnalysisStepProps {
  analysis: AnalysisResult;
  question: string;
  onNext: () => void;
}

const AnalysisStep: React.FC<AnalysisStepProps> = ({ analysis, question, onNext }) => {
  return (
    <div className="fade-in space-y-10">
      <div className="space-y-2 text-center">
        <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Structural Analysis</span>
        <h2 className="serif text-3xl md:text-4xl px-4">{question}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-900 overflow-hidden rounded-2xl border border-zinc-900">
        <div className="bg-zinc-950 p-8 space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-500/80">If you say YES</h3>
          <ul className="space-y-4">
            {analysis.ifYes.map((item, i) => (
              <li key={i} className="flex gap-3 text-zinc-400 text-sm leading-relaxed">
                <span className="text-zinc-600">—</span> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-zinc-950 p-8 space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-rose-500/80">If you say NO</h3>
          <ul className="space-y-4">
            {analysis.ifNo.map((item, i) => (
              <li key={i} className="flex gap-3 text-zinc-400 text-sm leading-relaxed">
                <span className="text-zinc-600">—</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Cost of Delay</h4>
          <p className="text-sm text-zinc-300 leading-relaxed">{analysis.costOfDelay}</p>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Reversibility</h4>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
              analysis.reversibility === 'High' ? 'bg-emerald-500/10 text-emerald-500' :
              analysis.reversibility === 'Medium' ? 'bg-amber-500/10 text-amber-500' :
              'bg-rose-500/10 text-rose-500'
            }`}>
              {analysis.reversibility}
            </span>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">{analysis.reversibilityExplanation}</p>
        </div>
      </div>

      <div className="flex justify-center pt-8">
        <button
          onClick={onNext}
          className="px-12 py-4 bg-zinc-100 text-zinc-950 font-bold rounded-full hover:bg-white transition-all transform active:scale-95 shadow-xl shadow-white/5"
        >
          Proceed to Decision
        </button>
      </div>
    </div>
  );
};

export default AnalysisStep;
