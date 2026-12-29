import React from "react";
import type { LucideIcon } from "lucide-react";

interface Props {
  icon?: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export default function EmptyState({ icon: Icon, title, description, action }: Props) {
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px dashed var(--border)",
        borderRadius: "var(--radius-card)",
        padding: "44px 24px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      {Icon && (
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: "var(--radius-sm)",
            background: "var(--surface-secondary)",
            border: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text-muted)",
          }}
        >
          <Icon size={18} />
        </div>
      )}

      <div>
        <div
          style={{
            fontSize: 13.5,
            fontWeight: 600,
            color: "var(--text)",
            marginBottom: 4,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 12.5,
            color: "var(--text-secondary)",
            maxWidth: 380,
            lineHeight: 1.5,
          }}
        >
          {description}
        </div>
      </div>

      {action && <div style={{ marginTop: 6 }}>{action}</div>}
    </div>
  );
}
