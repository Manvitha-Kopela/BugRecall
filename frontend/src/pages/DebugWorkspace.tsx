import { useState, useRef, type KeyboardEvent, type UIEvent } from "react";
import { api } from "../lib/api";
import type { BugAnalysisResponse } from "../types";
import BugAnalysisPanel from "../components/BugAnalysisPanel";
import RecallBanner from "../components/RecallBanner";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  Play,
  Check,
  RotateCcw,
  Code2,
  Terminal,
  ChevronDown,
  ChevronRight,
  Database,
  Sparkles,
} from "lucide-react";

const LANGUAGES = ["Python", "JavaScript", "TypeScript", "Java", "C", "C++", "Rust", "Go"];

interface LanguageExample {
  code: string;
  error: string;
  expected?: string;
  actual?: string;
}

const LANGUAGE_EXAMPLES: Record<string, LanguageExample> = {
  Python: {
    code: `def get_average_score(scores):\n    total = sum(scores)\n    # Off-by-one or empty collection edge case\n    return total / len(scores)\n\nstudent_scores = []\nprint("Average:", get_average_score(student_scores))`,
    error: `ZeroDivisionError: division by zero\n  File "solution.py", line 4, in get_average_score\n    return total / len(scores)\n  File "solution.py", line 7, in <module>\n    print("Average:", get_average_score(student_scores))`,
    expected: "Average: 0.0 (or handle empty input safely)",
    actual: "ZeroDivisionError: division by zero",
  },
  JavaScript: {
    code: `function getUserRole(account) {\n  return account.profile.role.toUpperCase();\n}\n\nconst user = { id: 1042, profile: null };\nconsole.log(getUserRole(user));`,
    error: `TypeError: Cannot read properties of null (reading 'role')\n    at getUserRole (app.js:2:26)\n    at app.js:6:13`,
    expected: "UNKNOWN or GUEST",
    actual: "TypeError: Cannot read properties of null",
  },
  TypeScript: {
    code: `interface Session {\n  user?: { name: string };\n}\n\nfunction getGreeting(session: Session): string {\n  return "Hello, " + session.user.name;\n}\n\nconsole.log(getGreeting({}));`,
    error: `TypeError: Cannot read properties of undefined (reading 'name')\n    at getGreeting (main.ts:6:35)\n    at main.ts:9:13`,
    expected: "Hello, Guest",
    actual: "TypeError: Cannot read properties of undefined",
  },
  Java: {
    code: `public class Main {\n    public static void main(String[] args) {\n        String[] users = {"Alice", "Bob"};\n        System.out.println(users[2]);\n    }\n}`,
    error: `Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 2 out of bounds for length 2\n    at Main.main(Main.java:4)`,
    expected: "Print Bob or handle valid bounds",
    actual: "ArrayIndexOutOfBoundsException: Index 2 out of bounds",
  },
  C: {
    code: `#include <stdio.h>\n\nint main() {\n    int arr[3] = {10, 20, 30};\n    printf("Val: %d\\n", arr[5]);\n    return 0;\n}`,
    error: `Segmentation fault (core dumped)\nRuntime Error: memory access out of bounds`,
    expected: "Access only indexes 0 to 2",
    actual: "Segmentation fault",
  },
  "C++": {
    code: `#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> numbers = {1, 2, 3};\n    std::cout << numbers.at(4) << std::endl;\n    return 0;\n}`,
    error: `terminate called after throwing an instance of 'std::out_of_range'\n  what():  vector::_M_range_check: __n (which is 4) >= this->size() (which is 3)\nAborted (core dumped)`,
    expected: "Valid element access",
    actual: "std::out_of_range exception",
  },
  Rust: {
    code: `fn main() {\n    let items = vec![100, 200];\n    println!("Item: {}", items[5]);\n}`,
    error: `thread 'main' panicked at 'index out of bounds: the len is 2 but the index is 5'\nnote: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace`,
    expected: "Safe Option retrieval using items.get(5)",
    actual: "thread main panicked at index out of bounds",
  },
  Go: {
    code: `package main\nimport "fmt"\n\nfunc main() {\n    var counter *int\n    *counter = 10\n    fmt.Println(*counter)\n}`,
    error: `panic: runtime error: invalid memory address or nil pointer dereference\n[signal SIGSEGV: segmentation violation code=0x1 addr=0x0]\n\ngoroutine 1 [running]:\nmain.main()\n\tmain.go:6 +0x1c`,
    expected: "Initialize counter before dereferencing",
    actual: "panic: runtime error: invalid memory address or nil pointer dereference",
  },
};

export default function DebugWorkspace() {
  const [language, setLanguage] = useState("Python");
  const [code, setCode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [expectedOutput, setExpectedOutput] = useState("");
  const [actualOutput, setActualOutput] = useState("");
  const [showOptional, setShowOptional] = useState(false);

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>("Analyzing your bug...");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BugAnalysisResponse | null>(null);

  const [marking, setMarking] = useState(false);
  const [solved, setSolved] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const resultsRef = useRef<HTMLDivElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function triggerNotification(msg: string) {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3200);
  }

  // Handle Tab key in code editor to indent 2 spaces instead of losing focus
  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;

      const newCode = code.substring(0, start) + "  " + code.substring(end);
      setCode(newCode);

      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
  }

  // Synchronize gutter line-number scrolling with textarea scrolling
  function handleTextareaScroll(e: UIEvent<HTMLTextAreaElement>) {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  }

  function handleLoadExample() {
    const ex = LANGUAGE_EXAMPLES[language] || LANGUAGE_EXAMPLES.Python;
    setCode(ex.code);
    setErrorMsg(ex.error);
    if (ex.expected) setExpectedOutput(ex.expected);
    if (ex.actual) setActualOutput(ex.actual);
    setShowOptional(Boolean(ex.expected || ex.actual));
    setError(null);
  }

  async function handleAnalyze() {
    if (!code.trim()) {
      setError("Please provide the code snippet containing the bug.");
      return;
    }
    if (!errorMsg.trim()) {
      setError("Please provide the error message or terminal trace.");
      return;
    }

    setError(null);
    setLoading(true);
    setResult(null);
    setSolved(false);

    setLoadingStep("Querying personal Bug Memory for similar patterns...");
    const timer1 = setTimeout(() => {
      setLoadingStep("Synthesizing root cause and educational analysis...");
    }, 1800);

    try {
      const res = await api.bugs.analyze({
        language: language.toLowerCase().replace("c++", "cpp"),
        code,
        error_message: errorMsg,
        ...(expectedOutput.trim() ? { expected_output: expectedOutput } : {}),
        ...(actualOutput.trim() ? { actual_output: actualOutput } : {}),
      });
      setResult(res);
      triggerNotification("Analysis complete. Saved to Bug Memory.");
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to analyze this bug right now. Check connection or try again."
      );
    } finally {
      clearTimeout(timer1);
      setLoading(false);
    }
  }

  async function handleMarkSolved() {
    if (!result || solved) return;
    setMarking(true);
    try {
      await api.bugs.solve(result.bug.id);
      setSolved(true);
      triggerNotification("Status updated to Solved.");
    } catch {
      triggerNotification("Failed to update solved status.");
    } finally {
      setMarking(false);
    }
  }

  function handleReset() {
    setCode("");
    setErrorMsg("");
    setExpectedOutput("");
    setActualOutput("");
    setResult(null);
    setError(null);
    setSolved(false);
  }

  // Calculate line numbers
  const linesCount = Math.max(code.split("\n").length, 12);
  const lineNumbers = Array.from({ length: linesCount }, (_, i) => i + 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Toast Notification */}
      {notification && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            background: "var(--surface)",
            border: "1px solid var(--accent-border)",
            borderRadius: "var(--radius-card)",
            padding: "10px 16px",
            color: "var(--text)",
            fontSize: 13,
            fontWeight: 500,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            gap: 8,
            boxShadow: "0 6px 16px rgba(0, 0, 0, 0.45)",
          }}
        >
          <Check size={14} color="var(--accent)" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header section */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: -0.2,
            }}
          >
            Debug Workspace
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-secondary)" }}>
            Analyze a programming error and understand its cause
          </p>
        </div>

        {/* Controls: Language select & Reset button */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: 0.4,
              }}
            >
              Language:
            </span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="select-field"
              style={{
                width: "auto",
                minWidth: 120,
                padding: "7px 12px",
                fontSize: 12.5,
                fontFamily: "var(--font-mono)",
                cursor: "pointer",
              }}
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          {(code || errorMsg || result) && (
            <button
              onClick={handleReset}
              className="btn btn-secondary"
              style={{ padding: "7px 12px", fontSize: 12.5 }}
              title="Clear all fields"
            >
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Two-column Input Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(460px, 1fr))",
          gap: 16,
        }}
      >
        {/* Left Column: Code Editor with Line Numbers */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-card)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "10px 16px",
              background: "var(--surface-elevated)",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Code2 size={14} color="var(--accent)" />
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-secondary)",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                Code Snippet
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                type="button"
                onClick={handleLoadExample}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--accent)",
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  padding: 0,
                }}
                title={`Load a realistic buggy ${language} example`}
              >
                <Sparkles size={11} />
                <span>Load {language} Example</span>
              </button>
              <span
                style={{
                  fontSize: 10.5,
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-muted)",
                  background: "#101318",
                  padding: "2px 6px",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border)",
                }}
              >
                {language}
              </span>
            </div>
          </div>

          {/* Editor Container with Line Numbers */}
          <div
            style={{
              display: "flex",
              background: "#101318",
              position: "relative",
              minHeight: 300,
              maxHeight: 460,
              overflow: "hidden",
            }}
          >
            {/* Gutter / Line Numbers */}
            <div
              ref={gutterRef}
              style={{
                width: 44,
                minWidth: 44,
                background: "#0C0E12",
                borderRight: "1px solid var(--border)",
                padding: "14px 8px 14px 0",
                textAlign: "right",
                fontFamily: "var(--font-mono)",
                fontSize: 12.5,
                lineHeight: "21px",
                color: "#59636F",
                userSelect: "none",
                overflowY: "hidden",
              }}
            >
              {lineNumbers.map((num) => (
                <div key={num} style={{ height: 21 }}>
                  {num}
                </div>
              ))}
            </div>

            {/* Textarea */}
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleKeyDown}
              onScroll={handleTextareaScroll}
              placeholder={`// Paste your ${language} code containing the bug here...\n// Press Tab to indent`}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                padding: "14px 16px",
                fontSize: 12.5,
                lineHeight: "21px",
                fontFamily: "var(--font-mono)",
                color: "var(--text)",
                caretColor: "var(--accent)",
                resize: "none",
                overflowY: "auto",
                whiteSpace: "pre",
                tabSize: 2,
              }}
            />
          </div>
        </div>

        {/* Right Column: Error Input & Optional Diagnostic Context */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-card)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "10px 16px",
              background: "var(--surface-elevated)",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Terminal size={14} color="var(--error)" />
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-secondary)",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                Error Message / Stack Trace
              </span>
            </div>
            <span
              style={{
                fontSize: 10.5,
                fontFamily: "var(--font-mono)",
                color: "var(--error)",
                background: "var(--error-dim)",
                border: "1px solid var(--error-border)",
                padding: "1px 6px",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Required
            </span>
          </div>

          {/* Error Textarea */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <textarea
              value={errorMsg}
              onChange={(e) => setErrorMsg(e.target.value)}
              placeholder="Paste terminal trace, exception name, or compiler output here..."
              spellCheck={false}
              style={{
                flex: 1,
                minHeight: 180,
                background: "#101318",
                border: "none",
                outline: "none",
                padding: "14px 16px",
                fontSize: 12.5,
                lineHeight: 1.6,
                fontFamily: "var(--font-mono)",
                color: "var(--text)",
                caretColor: "var(--accent)",
                resize: "none",
              }}
            />

            {/* Collapsible Expected & Actual Output */}
            <div
              style={{
                padding: "10px 16px",
                background: "var(--surface)",
                borderTop: "1px solid var(--border)",
              }}
            >
              <button
                type="button"
                onClick={() => setShowOptional(!showOptional)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--text-secondary)",
                  fontSize: 12,
                  cursor: "pointer",
                  padding: 0,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {showOptional ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <span>{showOptional ? "Hide" : "Add"} Expected / Actual Output (optional)</span>
              </button>

              {showOptional && (
                <div
                  style={{
                    marginTop: 12,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    <label
                      style={{
                        fontSize: 10.5,
                        fontFamily: "var(--font-mono)",
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: 0.4,
                      }}
                    >
                      Expected Output
                    </label>
                    <textarea
                      value={expectedOutput}
                      onChange={(e) => setExpectedOutput(e.target.value)}
                      placeholder="e.g. Return value, stdout"
                      rows={3}
                      className="textarea-field"
                      style={{
                        fontSize: 12,
                        fontFamily: "var(--font-mono)",
                        resize: "none",
                      }}
                    />
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    <label
                      style={{
                        fontSize: 10.5,
                        fontFamily: "var(--font-mono)",
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: 0.4,
                      }}
                    >
                      Actual Output
                    </label>
                    <textarea
                      value={actualOutput}
                      onChange={(e) => setActualOutput(e.target.value)}
                      placeholder="e.g. Crashed, wrong return"
                      rows={3}
                      className="textarea-field"
                      style={{
                        fontSize: 12,
                        fontFamily: "var(--font-mono)",
                        resize: "none",
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Validation / API Error Banner */}
      {error && (
        <div
          style={{
            background: "var(--error-dim)",
            border: "1px solid var(--error-border)",
            borderRadius: "var(--radius-card)",
            padding: "10px 16px",
            color: "var(--error)",
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span>{error}</span>
          <button
            onClick={() => setError(null)}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--error)",
              fontSize: 11,
              cursor: "pointer",
              padding: 0,
            }}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Primary Action Button Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <button
          onClick={handleAnalyze}
          disabled={loading || !code.trim() || !errorMsg.trim()}
          style={{
            height: 40,
            padding: "0 22px",
            background: "var(--accent)",
            border: "1px solid var(--accent)",
            borderRadius: "var(--radius-btn)",
            fontSize: 13,
            fontWeight: 600,
            color: "#0D0F12",
            cursor: loading || !code.trim() || !errorMsg.trim() ? "not-allowed" : "pointer",
            opacity: loading || !code.trim() || !errorMsg.trim() ? 0.6 : 1,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            transition: "background-color 150ms ease, opacity 150ms ease",
          }}
          onMouseEnter={(e) => {
            if (!loading && code.trim() && errorMsg.trim()) {
              e.currentTarget.style.backgroundColor = "var(--accent-hover)";
            }
          }}
          onMouseLeave={(e) => {
            if (!loading && code.trim() && errorMsg.trim()) {
              e.currentTarget.style.backgroundColor = "var(--accent)";
            }
          }}
        >
          {loading ? (
            <LoadingSpinner size={14} color="#0D0F12" />
          ) : (
            <Play size={13} fill="#0D0F12" />
          )}
          <span>{loading ? "Analyzing..." : "Analyze Bug"}</span>
        </button>

        <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
          Recall Engine queries your personal bug memory for similar patterns before synthesis.
        </span>
      </div>

      {/* ── Results Container ────────────────────────────────────────── */}
      <div ref={resultsRef} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Loading Progress Box */}
        {loading && (
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-card)",
              padding: "36px 24px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <LoadingSpinner size={26} />
            <div style={{ fontSize: 13.5, color: "var(--text)", fontWeight: 500 }}>
              {loadingStep}
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
              Evaluating root causes, language mechanics, and educational takeaways.
            </div>
          </div>
        )}

        {/* Diagnostic Results Presentation */}
        {result && !loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Step 1: Recall Experience */}
            <RecallBanner
              wasRecalled={result.was_recalled}
              recalledBugs={result.recalled_bugs}
            />

            {/* Step 2: Bug Analysis Report */}
            <BugAnalysisPanel analysis={result.analysis} />

            {/* Step 3: Action Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 18px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-card)",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5 }}>
                <Database size={15} color="var(--accent)" />
                <span style={{ color: "var(--text-secondary)" }}>
                  Debugging record saved to Bug Memory #{result.bug.id}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  onClick={handleMarkSolved}
                  disabled={marking || solved}
                  style={{
                    background: solved ? "var(--success-dim)" : "var(--surface-elevated)",
                    border: `1px solid ${solved ? "var(--success-border)" : "var(--border)"}`,
                    borderRadius: "var(--radius-btn)",
                    padding: "7px 16px",
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: solved ? "var(--success)" : "var(--text)",
                    cursor: solved ? "default" : "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    transition: "all 150ms ease",
                  }}
                >
                  {marking ? (
                    <LoadingSpinner size={13} />
                  ) : (
                    <Check size={14} color={solved ? "var(--success)" : "var(--text-muted)"} />
                  )}
                  <span>{solved ? "Solved" : "Mark as Solved"}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
