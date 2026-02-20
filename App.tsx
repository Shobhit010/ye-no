
import React, { useState, useCallback } from 'react';
import { WorkflowStep, DecisionState, ReframingResult, AnalysisResult } from './types';
import { getReframing, getAnalysis } from './services/geminiService';

// Sub-components
import Header from './components/Header';
import InputStep from './components/steps/InputStep';
import ReframingStep from './components/steps/ReframingStep';
import AnalysisStep from './components/steps/AnalysisStep';
import CommitmentStep from './components/steps/CommitmentStep';
import ReflectionStep from './components/steps/ReflectionStep';
import FinalStep from './components/steps/FinalStep';

const App: React.FC = () => {
  const [step, setStep] = useState<WorkflowStep>(WorkflowStep.INITIAL);
  const [loading, setLoading] = useState(false);
  const [decision, setDecision] = useState<DecisionState>({
    rawQuestion: '',
    reframedQuestion: '',
    analysis: null,
    choice: null,
    reflection: ''
  });

  const handleStart = useCallback(async (question: string) => {
    setLoading(true);
    try {
      const result = await getReframing(question);
      setDecision(prev => ({ 
        ...prev, 
        rawQuestion: question, 
        reframedQuestion: result.reframedQuestion 
      }));
      setStep(WorkflowStep.REFRAMING);
    } catch (error) {
      console.error("Reframing failed", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleReframingConfirm = useCallback(async () => {
    setLoading(true);
    try {
      const analysis = await getAnalysis(decision.reframedQuestion);
      setDecision(prev => ({ ...prev, analysis }));
      setStep(WorkflowStep.ANALYSIS);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setLoading(false);
    }
  }, [decision.reframedQuestion]);

  const handleAnalysisNext = useCallback(() => {
    setStep(WorkflowStep.COMMITMENT);
  }, []);

  const handleCommit = useCallback((choice: 'YES' | 'NO') => {
    setDecision(prev => ({ ...prev, choice }));
    setStep(WorkflowStep.REFLECTION);
  }, []);

  const handleReflectionComplete = useCallback((reflection: string) => {
    setDecision(prev => ({ ...prev, reflection }));
    setStep(WorkflowStep.FINAL);
  }, []);

  const reset = useCallback(() => {
    setStep(WorkflowStep.INITIAL);
    setDecision({
      rawQuestion: '',
      reframedQuestion: '',
      analysis: null,
      choice: null,
      reflection: ''
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-zinc-800">
      <Header onReset={reset} />
      
      <main className="flex-1 flex flex-col items-center justify-center p-6 max-w-4xl mx-auto w-full">
        <div className="w-full max-w-2xl transition-all duration-700">
          {step === WorkflowStep.INITIAL && (
            <InputStep onStart={handleStart} loading={loading} />
          )}
          
          {step === WorkflowStep.REFRAMING && (
            <ReframingStep 
              rawQuestion={decision.rawQuestion}
              reframedQuestion={decision.reframedQuestion}
              onConfirm={handleReframingConfirm}
              onBack={() => setStep(WorkflowStep.INITIAL)}
              loading={loading}
            />
          )}

          {step === WorkflowStep.ANALYSIS && decision.analysis && (
            <AnalysisStep 
              analysis={decision.analysis}
              question={decision.reframedQuestion}
              onNext={handleAnalysisNext}
            />
          )}

          {step === WorkflowStep.COMMITMENT && (
            <CommitmentStep 
              question={decision.reframedQuestion}
              onCommit={handleCommit}
            />
          )}

          {step === WorkflowStep.REFLECTION && (
            <ReflectionStep 
              choice={decision.choice!}
              onComplete={handleReflectionComplete}
            />
          )}

          {step === WorkflowStep.FINAL && (
            <FinalStep 
              decision={decision}
              onReset={reset}
            />
          )}
        </div>
      </main>

      <footer className="p-8 text-center text-zinc-600 text-xs font-medium tracking-widest uppercase">
        Grounded in Decision Science
      </footer>
    </div>
  );
};

export default App;
