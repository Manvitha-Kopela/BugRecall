import type { BugAnalysis } from "../types";
import CodeBlock from "./CodeBlock";
import { Terminal, Lightbulb } from "lucide-react";

interface Props {
  analysis: BugAnalysis;
}

function SectionHeading({
  title,
  color,
}: {
  title: string;
  color?: string;
}) {
  return (
    <div
      style={{
        fontSize: 11,
        fontWeight: 700,
        fontFamily: "var(--font-mono)",
        textTransform: "uppercase",
        letterSpacing: 0.6,
        color: color || "var(--text-muted)",
        marginBottom: 8,
      }}
    >
      {title}
    </div>
  );
}

export default function BugAnalysisPanel({ analysis }: Props) {
  return (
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
      {/* Report Header Bar */}
      <div
        style={{
          padding: "14px 20px",
          background: "var(--surface-elevated)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <Terminal size={15} color="var(--accent)" />
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              fontFamily: "var(--font-mono)",
              color: "var(--text)",
              letterSpacing: 0.5,
              textTransform: "uppercase",
            }}
          >
            BUG ANALYSIS
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.3 }}>
            Error Type:
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              fontWeight: 600,
              color: "var(--error)",
              background: "var(--error-dim)",
              border: "1px solid var(--error-border)",
              padding: "2px 8px",
              borderRadius: "var(--radius-sm)",
            }}
          >
            {analysis.error_type}
          </span>
        </div>
      </div>

      {/* Report Body */}
      <div style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
        {/* 1. What Happened */}
        <div>
          <SectionHeading title="What Happened?" />
          <p style={{ margin: 0, fontSize: 13.5, color: "var(--text)", lineHeight: 1.6 }}>
            {analysis.what_happened}
          </p>
        </div>

        <div style={{ height: 1, background: "var(--border-subtle)" }} />

        {/* 2. Root Cause */}
        <div>
          <SectionHeading title="Root Cause" color="var(--warning)" />
          <div
            style={{
              padding: "12px 16px",
              background: "#101318",
              border: "1px solid var(--border)",
              borderLeft: "3px solid var(--warning)",
              borderRadius: "var(--radius-input)",
              fontSize: 13.5,
              color: "var(--text)",
              lineHeight: 1.6,
            }}
          >
            {analysis.root_cause}
          </div>
        </div>

        {/* 3. Problematic Code */}
        {analysis.problematic_code && (
          <div>
            <SectionHeading title="Problematic Code" color="var(--error)" />
            <CodeBlock code={analysis.problematic_code} language="code" showLineNumbers={false} />
          </div>
        )}

        <div style={{ height: 1, background: "var(--border-subtle)" }} />

        {/* 4. Why This Happened */}
        <div>
          <SectionHeading title="Why This Happened" />
          <p style={{ margin: 0, fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.6 }}>
            {analysis.why_this_happened}
          </p>
        </div>

        <div style={{ height: 1, background: "var(--border-subtle)" }} />

        {/* 5. Suggested Fix & Corrected Code */}
        <div>
          <SectionHeading title="Suggested Fix" color="var(--accent)" />
          <p style={{ margin: "0 0 12px 0", fontSize: 13.5, color: "var(--text)", lineHeight: 1.6 }}>
            {analysis.suggested_fix}
          </p>
          {analysis.corrected_code && (
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 6, textTransform: "uppercase" }}>
                Corrected Implementation
              </div>
              <CodeBlock code={analysis.corrected_code} language="solution" />
            </div>
          )}
        </div>

        {/* 6. Learning Tip (Takeaway) */}
        {analysis.learning_tip && (
          <div
            style={{
              padding: "14px 18px",
              background: "var(--warning-dim)",
              border: "1px solid var(--warning-border)",
              borderRadius: "var(--radius-card)",
              display: "flex",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <Lightbulb size={16} color="var(--warning)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  fontFamily: "var(--font-mono)",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  color: "var(--warning)",
                  marginBottom: 4,
                }}
              >
                Debugging Takeaway
              </div>
              <p style={{ margin: 0, fontSize: 13, color: "var(--text)", lineHeight: 1.55 }}>
                {analysis.learning_tip}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
