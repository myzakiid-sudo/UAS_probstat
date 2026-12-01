export type ModuleSlug =
  | "prasyarat-fondasi"
  | "teknik-sampling"
  | "pendugaan-parameter"
  | "uji-rata-rata"
  | "uji-chi-square"
  | "regresi-linear"
  | "korelasi";

export type UasTopicSlug = Exclude<ModuleSlug, "prasyarat-fondasi">;

export interface FormulaSymbol {
  symbol: string;
  meaning: string;
}

export interface FormulaCard {
  id: string;
  name: string;
  tex: string;
  whenToUse: string;
  symbols: FormulaSymbol[];
  memoryTip: string;
}

export interface WorkedExampleStep {
  title: string;
  explanation: string;
  tex?: string;
  calculatorHint?: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  sourceNote?: string;
  problem: string;
  given: string[];
  steps: WorkedExampleStep[];
  conclusion: string;
}

export interface ComparisonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ConceptSection {
  id: string;
  title: string;
  summary: string;
  bullets?: string[];
  callout?: {
    type: "tip" | "warning" | "info";
    title: string;
    content: string;
  };
  table?: ComparisonTable;
}

export interface StudyModule {
  slug: ModuleSlug;
  order: number;
  badge: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  examWeight: string;
  isPrerequisite?: boolean;
  keyTakeaways: string[];
  sections: ConceptSection[];
  formulas: FormulaCard[];
  workedExamples: WorkedExample[];
  commonTraps: string[];
}

export interface QuizOption {
  label: "A" | "B" | "C" | "D" | "E";
  text: string;
  tex?: string;
}

export interface QuizStep {
  title: string;
  detail: string;
  tex?: string;
}

export interface QuizQuestion {
  id: number;
  moduleSlug: UasTopicSlug;
  moduleName: string;
  difficulty: "mudah" | "sedang" | "hots";
  type: "konsep" | "hitungan";
  question: string;
  questionTex?: string;
  tableData?: ComparisonTable;
  options: QuizOption[];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  explanationSummary: string;
  explanationSteps: QuizStep[];
  quickTip: string;
}

export interface CriticalValueItem {
  name: string;
  condition: string;
  value: string;
  note: string;
}
