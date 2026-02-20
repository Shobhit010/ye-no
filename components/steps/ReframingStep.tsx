
import React from 'react';

interface ReframingStepProps {
  rawQuestion: string;
  reframedQuestion: string;
  onConfirm: () => void;
  onBack: () => void;
  loading: boolean;
}

const ReframingStep: React.FC<ReframingStepProps> = ({ 
  rawQuestion, 
  reframedQuestion, 
  onConfirm, 
  onBack,
  loading
}) => {
  return (
    <div className="fade-in space-y-12">
      <div className="space-y-4">
        <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Reframing the Choice</span>
        <h2 className="serif text-4xl md:text-5xl leading-tight">
          Is this the <span className="text-zinc-500 italic">real</span> question?
        </h2>
      </div>

      <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-8 space-y-8">
        <div className="space-y-2 opacity-50">
          <p className="text-xs uppercase tracking-widest font-bold">You asked</p>
          <p className="text-lg italic">"{rawQuestion}"</p>
        </div>

        <div className="space-y-4">
          <p className="text-xs uppercase tracking-widest font-bold text-zinc-400">The Decision Core</p>
          <p className="text-2xl md:text-3xl font-medium text-white leading-snug">
            {reframedQuestion}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <button
          onClick={onConfirm}
          disabled={loading}
          className="w-full sm:w-auto px-8 py-4 bg-zinc-100 text-zinc-950 font-semibold rounded-full hover:bg-white transition-all transform active:scale-95 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze this Framing"}
        </button>
        <button
          onClick={onBack}
          className="px-8 py-4 text-zinc-500 hover:text-zinc-100 transition-colors font-medium"
        >
          Rephrase Question
        </button>
      </div>
    </div>
  );
};

export default ReframingStep;
