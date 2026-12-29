import { Bug } from "lucide-react";
import type { CSSProperties } from "react";

interface BugRecallLogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  subtitleText?: string;
  style?: CSSProperties;
  className?: string;
}

export default function BugRecallLogo({
  size = "sm",
  showSubtitle = true,
  subtitleText = "AI Debugging Mentor",
  style,
  className,
}: BugRecallLogoProps) {
  const dimensions = {
    sm: { box: 28, icon: 16, title: 13.5, subtitle: 10 },
    md: { box: 32, icon: 18, title: 15, subtitle: 11 },
    lg: { box: 36, icon: 20, title: 16.5, subtitle: 11.5 },
  }[size];

  return (
    <div
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size === "lg" ? 12 : 10,
        userSelect: "none",
        ...style,
      }}
    >
      {/* Icon Container */}
      <div
        style={{
          width: dimensions.box,
          height: dimensions.box,
          borderRadius: "var(--radius-sm)",
          background: "var(--accent-dim)",
          border: "1px solid var(--accent-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--accent)",
          flexShrink: 0,
        }}
      >
        <Bug size={dimensions.icon} />
      </div>

      {/* Brand Text & Optional Subtitle */}
      <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: dimensions.title,
            fontWeight: 700,
            color: "var(--text)",
            letterSpacing: -0.2,
            lineHeight: 1.2,
          }}
        >
          BugRecall
        </span>
        {showSubtitle && (
          <span
            style={{
              fontSize: dimensions.subtitle,
              color: "var(--text-muted)",
              letterSpacing: 0.2,
              lineHeight: 1.1,
              marginTop: 1,
            }}
          >
            {subtitleText}
          </span>
        )}
      </div>
    </div>
  );
}
