import { useNavigate } from "react-router-dom";
import type { Bug } from "../types";
import { Check, Circle } from "lucide-react";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function BugCard({ bug }: { bug: Bug }) {
  const navigate = useNavigate();
  const isSolved = bug.status === "solved";

  return (
    <div
      onClick={() => navigate(`/memory/${bug.id}`)}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-card)",
        padding: "14px 16px",
        cursor: "pointer",
        transition: "border-color 150ms ease",
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--border-strong)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
      }}
    >
      {/* Primary: Error Type & Status */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <span
          style={{
            fontSize: 13,
            fontWeight: 700,
            fontFamily: "var(--font-mono)",
            color: "var(--text)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {bug.error_type}
        </span>

        {/* Compact Status Indicator */}
        <span
          style={{
            fontSize: 11,
            fontWeight: 500,
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            color: isSolved ? "var(--success)" : "var(--warning)",
            background: isSolved ? "var(--success-dim)" : "var(--warning-dim)",
            border: `1px solid ${isSolved ? "var(--success-border)" : "var(--warning-border)"}`,
            padding: "2px 6px",
            borderRadius: "var(--radius-sm)",
            flexShrink: 0,
          }}
        >
          {isSolved ? (
            <Check size={11} strokeWidth={2.5} />
          ) : (
            <Circle size={9} strokeWidth={2} />
          )}
          <span>{isSolved ? "Solved" : "Unresolved"}</span>
        </span>
      </div>

      {/* Language metadata */}
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "var(--text-muted)",
          textTransform: "uppercase",
          letterSpacing: 0.3,
        }}
      >
        {bug.language}
      </div>

      {/* Secondary: Root Cause / Error snippet */}
      <div
        style={{
          fontSize: 12.5,
          color: "var(--text-secondary)",
          lineHeight: 1.45,
          overflow: "hidden",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          minHeight: 36,
        }}
      >
        {bug.root_cause || bug.error_message}
      </div>

      {/* Date metadata */}
      <div
        style={{
          fontSize: 11,
          color: "var(--text-muted)",
          fontFamily: "var(--font-mono)",
          marginTop: 2,
        }}
      >
        {formatDate(bug.created_at)}
      </div>
    </div>
  );
}
