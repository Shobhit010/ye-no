
export enum WorkflowStep {
  INITIAL = 'INITIAL',
  REFRAMING = 'REFRAMING',
  ANALYSIS = 'ANALYSIS',
  COMMITMENT = 'COMMITMENT',
  REFLECTION = 'REFLECTION',
  FINAL = 'FINAL'
}

export interface DecisionState {
  rawQuestion: string;
  reframedQuestion: string;
  analysis: {
    ifYes: string[];
    ifNo: string[];
    costOfDelay: string;
    reversibility: 'High' | 'Medium' | 'Low';
    reversibilityExplanation: string;
  } | null;
  choice: 'YES' | 'NO' | null;
  reflection: string;
}

export interface ReframingResult {
  reframedQuestion: string;
  reasoning: string;
}

export interface AnalysisResult {
  ifYes: string[];
  ifNo: string[];
  costOfDelay: string;
  reversibility: 'High' | 'Medium' | 'Low';
  reversibilityExplanation: string;
}
