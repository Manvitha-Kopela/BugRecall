import { Link } from "react-router-dom";
import type { Bug } from "../types";
import { ExternalLink } from "lucide-react";

interface Props {
  wasRecalled: boolean;
  recalledBugs: Bug[];
}

export default function RecallBanner({ wasRecalled, recalledBugs }: Props) {
  if (wasRecalled && recalledBugs.length > 0) {
    const primary = recalledBugs[0];

    return (
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--accent-border)",
          borderRadius: "var(--radius-card)",
          padding: "16px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* Header indicator */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                fontWeight: 700,
                color: "var(--accent)",
                background: "var(--accent-dim)",
                border: "1px solid var(--accent-border)",
                padding: "2px 8px",
                borderRadius: "var(--radius-sm)",
                letterSpacing: 0.5,
              }}
            >
              SIMILAR BUG FOUND IN YOUR HISTORY
            </span>
            <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              This error is similar to a previous debugging session.
            </span>
          </div>

          <span
            style={{
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              color: "var(--text-muted)",
              background: "var(--surface-elevated)",
              border: "1px solid var(--border)",
              padding: "2px 8px",
              borderRadius: "var(--radius-sm)",
            }}
          >
            {recalledBugs.length} incident{recalledBugs.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Structured comparison box */}
        <div
          style={{
            background: "#101318",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-input)",
            padding: "14px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            fontSize: 13,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: "var(--text-muted)", width: 130, flexShrink: 0, fontSize: 12 }}>
              Previous Bug:
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--text)" }}>
              {primary.error_type}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: "var(--text-muted)", width: 130, flexShrink: 0, fontSize: 12 }}>
              Language:
            </span>
            <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
              {primary.language.toUpperCase()}
            </span>
          </div>

          {primary.root_cause && (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <span style={{ color: "var(--text-muted)", width: 130, flexShrink: 0, fontSize: 12 }}>
                Root Cause:
              </span>
              <span style={{ color: "var(--text-secondary)", lineHeight: 1.5 }}>
                {primary.root_cause}
              </span>
            </div>
          )}

          {primary.learning_tip && (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <span style={{ color: "var(--text-muted)", width: 130, flexShrink: 0, fontSize: 12 }}>
                Takeaway:
              </span>
              <span style={{ color: "var(--text-muted)", fontStyle: "italic", lineHeight: 1.5 }}>
                {primary.learning_tip}
              </span>
            </div>
          )}

          <div style={{ paddingTop: 6, display: "flex", justifyContent: "flex-end" }}>
            <Link
              to={`/memory/${primary.id}`}
              className="btn btn-secondary"
              style={{
                fontSize: 12,
                color: "var(--accent)",
                borderColor: "var(--accent-border)",
                padding: "6px 12px",
              }}
            >
              <span>View Previous Bug</span>
              <ExternalLink size={12} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-card)",
        padding: "14px 18px",
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          fontWeight: 700,
          color: "var(--text-muted)",
          background: "var(--surface-elevated)",
          border: "1px solid var(--border)",
          padding: "2px 8px",
          borderRadius: "var(--radius-sm)",
          letterSpacing: 0.5,
          flexShrink: 0,
        }}
      >
        NEW BUG PATTERN
      </span>
      <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.4 }}>
        No similar debugging experience was found in your history.
      </div>
    </div>
  );
}
