import { Code2, Terminal, ArrowDown, Sparkles } from "lucide-react";
import { useState } from "react";

export default function DebugPreview() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(
      `Traceback (most recent call last):\n  File "main.py", line 4, in <module>\n    print(numbers[i])\nIndexError: list index out of range`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 0,
        width: "100%",
        maxWidth: 540,
        margin: "0 auto",
      }}
    >
      {/* ── PANEL 1: CODE EDITOR ─────────────────────────────────────── */}
      <div
        style={{
          background: "#101318",
          border: "1px solid #292E35",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        {/* Editor Header */}
        <div
          style={{
            height: 36,
            padding: "0 14px",
            background: "#15181D",
            borderBottom: "1px solid #20242B",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <Code2 size={14} color="#20B89A" />
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#9AA6B2",
                fontFamily: "var(--font-ui)",
              }}
            >
              Python Example
            </span>
          </div>
          <span
            style={{
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              color: "#687585",
            }}
          >
            main.py
          </span>
        </div>

        {/* Editor Body / Code Block */}
        <div
          style={{
            padding: "12px 14px",
            fontFamily: "var(--font-mono)",
            fontSize: 12.5,
            lineHeight: 1.6,
            color: "#F4F7FA",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Line 1 */}
          <div style={{ display: "flex", gap: 14 }}>
            <span style={{ color: "#687585", width: 14, textAlign: "right", userSelect: "none" }}>
              1
            </span>
            <span>
              <span style={{ color: "#20B89A" }}>numbers</span> = [
              <span style={{ color: "#C99532" }}>10</span>,{" "}
              <span style={{ color: "#C99532" }}>20</span>,{" "}
              <span style={{ color: "#C99532" }}>30</span>]
            </span>
          </div>

          {/* Line 2 */}
          <div style={{ display: "flex", gap: 14 }}>
            <span style={{ color: "#687585", width: 14, textAlign: "right", userSelect: "none" }}>
              2
            </span>
            <span></span>
          </div>

          {/* Line 3 */}
          <div style={{ display: "flex", gap: 14 }}>
            <span style={{ color: "#687585", width: 14, textAlign: "right", userSelect: "none" }}>
              3
            </span>
            <span>
              <span style={{ color: "#20B89A", fontWeight: 600 }}>for</span> i{" "}
              <span style={{ color: "#20B89A", fontWeight: 600 }}>in</span>{" "}
              <span style={{ color: "#F4F7FA" }}>range</span>(
              <span style={{ color: "#C99532" }}>4</span>):
            </span>
          </div>

          {/* Line 4 */}
          <div style={{ display: "flex", gap: 14 }}>
            <span style={{ color: "#687585", width: 14, textAlign: "right", userSelect: "none" }}>
              4
            </span>
            <span style={{ paddingLeft: 16 }}>
              <span style={{ color: "#F4F7FA" }}>print</span>(numbers[i])
            </span>
          </div>
        </div>
      </div>

      {/* ── PANEL 2: ERROR MESSAGE ─────────────────────────────────────── */}
      <div
        style={{
          marginTop: 10,
          background: "#101318",
          border: "1px solid rgba(217, 92, 92, 0.3)",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        {/* Error Header */}
        <div
          style={{
            height: 34,
            padding: "0 14px",
            background: "rgba(217, 92, 92, 0.08)",
            borderBottom: "1px solid rgba(217, 92, 92, 0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <Terminal size={13} color="#D95C5C" />
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#D95C5C",
                fontFamily: "var(--font-ui)",
              }}
            >
              Error Message
            </span>
          </div>

          <button
            onClick={handleCopy}
            style={{
              background: "none",
              border: "none",
              color: "#687585",
              fontSize: 11,
              fontFamily: "var(--font-ui)",
              cursor: "pointer",
              padding: 0,
              transition: "color 150ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#9AA6B2")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#687585")}
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        {/* Error Traceback Body */}
        <div
          style={{
            padding: "12px 14px",
            fontFamily: "var(--font-mono)",
            fontSize: 11.5,
            lineHeight: 1.5,
            color: "#D95C5C",
            background: "rgba(217, 92, 92, 0.03)",
          }}
        >
          <div>Traceback (most recent call last):</div>
          <div style={{ paddingLeft: 12, color: "#9AA6B2" }}>
            File "main.py", line 4, in &lt;module&gt;
          </div>
          <div style={{ paddingLeft: 24, color: "#9AA6B2" }}>print(numbers[i])</div>
          <div style={{ fontWeight: 600, marginTop: 2, color: "#D95C5C" }}>
            IndexError: list index out of range
          </div>
        </div>
      </div>

      {/* ── ARROW ──────────────────────────────────────────────────────── */}
      <div
        style={{
          padding: "8px 0",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ArrowDown size={15} color="#20B89A" style={{ opacity: 0.75 }} />
      </div>

      {/* ── PANEL 3: BUGRECALL ANALYSIS ───────────────────────────────── */}
      <div
        style={{
          background: "#15181D",
          border: "1px solid #292E35",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        {/* Analysis Header */}
        <div
          style={{
            height: 36,
            padding: "0 14px",
            background: "#191C21",
            borderBottom: "1px solid #20242B",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <Sparkles size={13} color="#20B89A" />
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                color: "#F4F7FA",
                fontFamily: "var(--font-ui)",
              }}
            >
              BugRecall Analysis
            </span>
          </div>

          <span
            style={{
              fontSize: 11.5,
              color: "#20B89A",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            View details &rarr;
          </span>
        </div>

        {/* Analysis Body */}
        <div
          style={{
            padding: "14px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {/* Error Type */}
          <div>
            <div
              style={{
                fontSize: 10.5,
                fontWeight: 600,
                color: "#687585",
                textTransform: "uppercase",
                letterSpacing: 0.4,
                marginBottom: 5,
              }}
            >
              Error Type
            </div>
            <div style={{ display: "flex", alignItems: "center" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontSize: 11.5,
                  fontFamily: "var(--font-mono)",
                  fontWeight: 600,
                  color: "#D95C5C",
                  backgroundColor: "rgba(217, 92, 92, 0.12)",
                  border: "1px solid rgba(217, 92, 92, 0.35)",
                }}
              >
                IndexError
              </span>
            </div>
          </div>

          {/* Root Cause */}
          <div>
            <div
              style={{
                fontSize: 10.5,
                fontWeight: 600,
                color: "#687585",
                textTransform: "uppercase",
                letterSpacing: 0.4,
                marginBottom: 4,
              }}
            >
              Root Cause
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 13,
                color: "#9AA6B2",
                lineHeight: 1.5,
              }}
            >
              The loop reaches index 3, but the list only contains indexes 0, 1, and 2.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
