import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface Props {
  code: string;
  language?: string;
  maxHeight?: number;
  showLineNumbers?: boolean;
}

export default function CodeBlock({
  code,
  language,
  maxHeight = 400,
  showLineNumbers = true,
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const lines = code ? code.split("\n") : [];

  return (
    <div
      style={{
        position: "relative",
        background: "#090D13",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
      }}
    >
      {/* Header bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "6px 12px",
          background: "var(--surface)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <span
          style={{
            fontSize: 11,
            color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase",
            letterSpacing: 0.5,
          }}
        >
          {language || "code"}
        </span>
        <button
          onClick={handleCopy}
          style={{
            background: "transparent",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
            cursor: "pointer",
            fontSize: 11,
            color: copied ? "var(--green-text)" : "var(--text-muted)",
            padding: "3px 8px",
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            transition: "all 0.12s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--border-strong)";
            e.currentTarget.style.color = "var(--text)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.color = copied ? "var(--green-text)" : "var(--text-muted)";
          }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>

      {/* Code content with line numbers */}
      <div
        style={{
          display: "flex",
          fontFamily: "var(--font-mono)",
          fontSize: 12.5,
          lineHeight: 1.6,
          overflowX: "auto",
          overflowY: "auto",
          maxHeight,
          background: "#090D13",
        }}
      >
        {showLineNumbers && lines.length > 1 && (
          <div
            style={{
              userSelect: "none",
              padding: "12px 10px 12px 12px",
              textAlign: "right",
              color: "var(--text-faint)",
              borderRight: "1px solid var(--border-subtle)",
              background: "rgba(0, 0, 0, 0.2)",
            }}
          >
            {lines.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
        )}

        <pre
          style={{
            margin: 0,
            padding: "12px 14px",
            color: "var(--text)",
            flex: 1,
            whiteSpace: "pre",
          }}
        >
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
