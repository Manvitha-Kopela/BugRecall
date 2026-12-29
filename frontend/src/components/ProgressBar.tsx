interface Props {
  value: number; // 0–100
  color?: string;
  height?: number;
  showLabel?: boolean;
  label?: string;
}

export default function ProgressBar({
  value,
  color = "var(--teal)",
  height = 8,
  showLabel = false,
  label,
}: Props) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div style={{ width: "100%" }}>
      {(showLabel || label) && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 4,
            fontSize: 12,
            color: "var(--text-muted)",
          }}
        >
          {label && <span>{label}</span>}
          {showLabel && <span>{pct.toFixed(0)}%</span>}
        </div>
      )}
      <div
        style={{
          width: "100%",
          height,
          borderRadius: "var(--radius-sm)",
          background: "var(--surface-active)",
          border: "1px solid var(--border-subtle)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            borderRadius: "1px",
            background: color,
            transition: "width 0.3s ease",
          }}
        />
      </div>
    </div>
  );
}
