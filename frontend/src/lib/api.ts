import type {
  BugSession,
  Evidence,
  Hypothesis,
  Student,
  Bug,
  BugAnalysisResponse,
  DashboardStats,
  AnalyzeRequest,
} from "../types";

const BASE_URL = "http://127.0.0.1:8000";

// ─── Auth header helper ─────────────────────────────────────────────────────
function authHeader(): Record<string, string> {
  const token = localStorage.getItem("bugrecall_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// ─── Core request helper ────────────────────────────────────────────────────
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (res.status === 401) {
    localStorage.removeItem("bugrecall_token");
    window.location.href = "/login";
    throw new Error("Unauthorized");
  }

  if (!res.ok) {
    let detail: string;
    try {
      const body = await res.json();
      detail = body?.detail ?? JSON.stringify(body);
    } catch {
      detail = await res.text();
    }
    throw new Error(detail || `API ${res.status}`);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

// ─── API client ─────────────────────────────────────────────────────────────
export const api = {
  // ── Auth ──────────────────────────────────────────────────────────────────
  auth: {
    signup: (data: { name: string; email: string; password: string }) =>
      request<{ access_token: string; student: Student }>("/auth/signup", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    login: (data: { email: string; password: string }) =>
      request<{ access_token: string; student: Student }>("/auth/login", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    me: () => request<Student>("/auth/me"),
  },

  // ── Bugs ──────────────────────────────────────────────────────────────────
  bugs: {
    analyze: (data: AnalyzeRequest) =>
      request<BugAnalysisResponse>("/bugs/analyze", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    list: (params?: { language?: string; error_type?: string; sort?: string }) => {
      const qs = new URLSearchParams();
      if (params?.language) qs.set("language", params.language);
      if (params?.error_type) qs.set("error_type", params.error_type);
      if (params?.sort) qs.set("sort", params.sort);
      const query = qs.toString();
      return request<Bug[]>(`/bugs/${query ? `?${query}` : ""}`);
    },

    listStats: () => request<DashboardStats>("/bugs/stats"),

    get: (bugId: number) => request<Bug>(`/bugs/${bugId}`),

    solve: (bugId: number) =>
      request<Bug>(`/bugs/${bugId}/solve`, {
        method: "PATCH",
        body: JSON.stringify({ status: "solved" }),
      }),

    getRelated: (bugId: number) => request<Bug[]>(`/bugs/${bugId}/related`),
  },

  // ── Legacy endpoints (kept for existing components) ────────────────────────
  listSessions: () => request<BugSession[]>("/sessions/"),
  getSession: (id: number) => request<BugSession>(`/sessions/${id}`),
  createSession: (data: { title: string; project: string; description?: string }) =>
    request<BugSession>("/sessions/", { method: "POST", body: JSON.stringify(data) }),
  deleteSession: (id: number) =>
    request<void>(`/sessions/${id}`, { method: "DELETE" }),
  listEvidence: (sessionId: number) => request<Evidence[]>(`/evidence/${sessionId}`),
  createEvidence: (data: { session_id: number; type: string; content: string }) =>
    request<Evidence>("/evidence/", { method: "POST", body: JSON.stringify(data) }),
  listHypotheses: (sessionId: number) => request<Hypothesis[]>(`/hypothesis/${sessionId}`),
  createHypothesis: (data: { session_id: number; title: string }) =>
    request<Hypothesis>("/hypothesis/", { method: "POST", body: JSON.stringify(data) }),
  updateHypothesis: (id: number, data: { status: string; reason?: string }) =>
    request<Hypothesis>(`/hypothesis/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  askBugRecall: (sessionId: number, question: string) =>
    request<{ answer: string }>(`/sessions/${sessionId}/ask`, {
      method: "POST",
      body: JSON.stringify({ question }),
    }),
};