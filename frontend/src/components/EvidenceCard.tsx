import "./EvidenceCard.css";
import type { Evidence } from "../types";
import { FileText, Code2, Edit3, Pin, Clock } from "lucide-react";

interface Props {
  evidence: Evidence;
}

export default function EvidenceCard({ evidence }: Props) {
  function renderIcon() {
    switch (evidence.type) {
      case "LOG":
        return <FileText size={14} color="var(--accent)" />;
      case "CODE":
        return <Code2 size={14} color="var(--accent)" />;
      case "NOTE":
        return <Edit3 size={14} color="var(--accent)" />;
      default:
        return <Pin size={14} color="var(--accent)" />;
    }
  }

  return (
    <div className="evidence-card">
      <div className="evidence-header">
        <span className="evidence-icon" style={{ display: "inline-flex", alignItems: "center" }}>
          {renderIcon()}
        </span>

        <span className="evidence-type">
          {evidence.type}
        </span>
      </div>

      <div className="evidence-content">
        {evidence.content}
      </div>

      <div className="evidence-date" style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <Clock size={12} />
        <span>{new Date(evidence.created_at).toLocaleString()}</span>
      </div>
    </div>
  );
}