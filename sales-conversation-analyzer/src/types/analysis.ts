export interface ConversationInput {
  id: string;
  title: string;
  content: string;
  targetAudience: string;
  coreProblem: string;
  solution: string;
  websiteUrl: string;
  createdAt: Date;
}

export interface BleedingNeck {
  phrase: string;
  source: string;
  intensity: "high" | "medium" | "low";
  suggestedAdCopy: string;
}

export interface SilentObjection {
  objection: string;
  category: "implementation" | "trust" | "budget" | "timing" | "competition";
  frequency: number;
  preemptiveResponse: string;
}

export interface InsiderVocabulary {
  term: string;
  context: string;
  usage: string;
  credibilityScore: number;
}

export interface FunnelStage {
  stage: "top" | "middle" | "bottom";
  label: string;
  description: string;
  actions: string[];
  metrics: { label: string; value: string }[];
}

export interface AnalysisResult {
  id: string;
  conversationId: string;
  bleedingNecks: BleedingNeck[];
  silentObjections: SilentObjection[];
  insiderVocabulary: InsiderVocabulary[];
  funnelStrategy: FunnelStage[];
  overallScore: number;
  summary: string;
  headlineAudit: string;
  contentRewrite: string[];
  salesDeckUpdates: string[];
  createdAt: Date;
}

export type AnalysisStatus = "idle" | "uploading" | "analyzing" | "complete" | "error";
