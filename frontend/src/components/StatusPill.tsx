const STYLES: Record<string, { bg: string; border: string; fg: string; label: string }> = {
  solved: { bg: "var(--accent-dim)", border: "var(--accent-border)", fg: "var(--accent)", label: "Solved" },
  unsolved: { bg: "var(--warning-dim)", border: "var(--warning-border)", fg: "var(--warning)", label: "Unresolved" },
  OPEN: { bg: "var(--warning-dim)", border: "var(--warning-border)", fg: "var(--warning)", label: "Open" },
  CLOSED: { bg: "var(--accent-dim)", border: "var(--accent-border)", fg: "var(--accent)", label: "Closed" },
  UNTESTED: { bg: "var(--surface-elevated)", border: "var(--border)", fg: "var(--text-muted)", label: "Untested" },
  TESTED: { bg: "var(--warning-dim)", border: "var(--warning-border)", fg: "var(--warning)", label: "Tested" },
  CONFIRMED: { bg: "var(--accent-dim)", border: "var(--accent-border)", fg: "var(--accent)", label: "Confirmed" },
  RULED_OUT: { bg: "var(--error-dim)", border: "var(--error-border)", fg: "var(--error)", label: "Ruled out" },
};

export default function StatusPill({ status }: { status: string }) {
  const s = STYLES[status] ?? STYLES.UNTESTED;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 7px",
        borderRadius: "var(--radius-sm)",
        fontSize: 11,
        fontWeight: 600,
        fontFamily: "var(--font-mono)",
        letterSpacing: 0.2,
        background: s.bg,
        border: `1px solid ${s.border}`,
        color: s.fg,
      }}
    >
      {s.label}
    </span>
  );
}
