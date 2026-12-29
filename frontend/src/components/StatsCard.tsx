import type { LucideIcon } from "lucide-react";

interface Props {
  value: number | string;
  label: string;
  sub?: string;
  isRecallFeature?: boolean;
  icon?: LucideIcon;
}

export default function StatsCard({
  value,
  label,
  sub,
  isRecallFeature = false,
  icon: Icon,
}: Props) {
  return (
    <div
      style={{
        background: "var(--surface)",
        border: `1px solid ${isRecallFeature ? "var(--accent-border)" : "var(--border)"}`,
        borderRadius: "var(--radius-card)",
        padding: "16px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        flex: 1,
        minWidth: 170,
        position: "relative",
      }}
    >
      {Icon && (
        <div
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            color: "var(--text-muted)",
          }}
        >
          <Icon size={15} />
        </div>
      )}

      {/* Number/Value is the strongest visual element */}
      <div
        style={{
          fontSize: typeof value === "number" || (typeof value === "string" && value.length < 5) ? 26 : 20,
          fontWeight: 700,
          color: "var(--text)",
          fontFamily: typeof value === "number" ? "var(--font-mono)" : "var(--font-ui)",
          lineHeight: 1.15,
          letterSpacing: -0.3,
        }}
      >
        {value}
      </div>

      {/* Secondary Label */}
      <div
        style={{
          fontSize: 12.5,
          color: "var(--text-secondary)",
          fontWeight: 500,
        }}
      >
        {label}
      </div>

      {/* Subtitle / Context */}
      {sub && (
        <div
          style={{
            fontSize: 11,
            color: isRecallFeature ? "var(--accent)" : "var(--text-muted)",
            lineHeight: 1.4,
            marginTop: 2,
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
}
