// ─── Legacy types (kept for existing components) ───────────────────────────
export type SessionStatus = "OPEN" | "CLOSED";
export type EvidenceType = "LOG" | "CODE" | "NOTE";
export type HypothesisStatus = "UNTESTED" | "TESTED" | "CONFIRMED" | "RULED_OUT";

export interface BugSession {
  id: number;
  title: string;
  project: string;
  description: string | null;
  status: SessionStatus;
  created_at: string;
}

export interface Evidence {
  id: number;
  session_id: number;
  type: EvidenceType;
  content: string;
  created_at: string;
}

export interface Hypothesis {
  id: number;
  session_id: number;
  title: string;
  status: HypothesisStatus;
  reason: string | null;
  created_at: string;
}

// ─── New BugRecall types ────────────────────────────────────────────────────
export interface Student {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export interface Bug {
  id: number;
  student_id: number;
  language: string;
  code: string;
  error_message: string;
  error_type: string;
  root_cause: string | null;
  explanation: string | null;
  solution: string | null;
  corrected_code: string | null;
  learning_tip: string | null;
  status: "unsolved" | "solved";
  expected_output: string | null;
  actual_output: string | null;
  created_at: string;
}

export interface BugAnalysis {
  error_type: string;
  what_happened: string;
  root_cause: string;
  problematic_code: string;
  why_this_happened: string;
  suggested_fix: string;
  corrected_code: string;
  learning_tip: string;
}

export interface BugAnalysisResponse {
  bug: Bug;
  analysis: BugAnalysis;
  recalled_bugs: Bug[];
  was_recalled: boolean;
}

export interface DashboardStats {
  total_bugs: number;
  total_sessions: number;
  recalled_bugs: number;
  most_common_error: string | null;
  recent_bugs: Bug[];
}

export interface AnalyzeRequest {
  language: string;
  code: string;
  error_message: string;
  expected_output?: string;
  actual_output?: string;
}
