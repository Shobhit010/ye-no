
import React from 'react';

interface CommitmentStepProps {
  question: string;
  onCommit: (choice: 'YES' | 'NO') => void;
}

const CommitmentStep: React.FC<CommitmentStepProps> = ({ question, onCommit }) => {
  return (
    <div className="fade-in space-y-16 text-center">
      <div className="space-y-6 max-w-lg mx-auto">
        <span className="text-xs font-bold text-zinc-600 uppercase tracking-[0.2em]">The Moment of Commitment</span>
        <h2 className="serif text-4xl md:text-5xl leading-tight">
          Decide now.
        </h2>
        <p className="text-zinc-500 text-xl font-light">
          {question}
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
        <button
          onClick={() => onCommit('YES')}
          className="group relative w-64 h-64 border border-zinc-800 rounded-full flex flex-col items-center justify-center gap-2 hover:border-white hover:bg-zinc-100 hover:text-zinc-950 transition-all duration-500"
        >
          <span className="text-xs uppercase tracking-widest opacity-40 group-hover:opacity-60 transition-opacity">Option A</span>
          <span className="text-5xl font-light">Yes</span>
        </button>

        <div className="text-zinc-800 text-sm font-bold uppercase tracking-widest">or</div>

        <button
          onClick={() => onCommit('NO')}
          className="group relative w-64 h-64 border border-zinc-800 rounded-full flex flex-col items-center justify-center gap-2 hover:border-white hover:bg-zinc-100 hover:text-zinc-950 transition-all duration-500"
        >
          <span className="text-xs uppercase tracking-widest opacity-40 group-hover:opacity-60 transition-opacity">Option B</span>
          <span className="text-5xl font-light">No</span>
        </button>
      </div>
      
      <p className="text-zinc-600 text-sm max-w-sm mx-auto italic">
        "Choice is not about finding the perfect path, but about choosing a path and making it right."
      </p>
    </div>
  );
};

export default CommitmentStep;
