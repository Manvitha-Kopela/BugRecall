import "./HypothesisCard.css";
import type { Hypothesis } from "../types";
import StatusPill from "./StatusPill";
import { HelpCircle, Check } from "lucide-react";

interface Props {
  hypothesis: Hypothesis;
}

export default function HypothesisCard({ hypothesis }: Props) {
  return (
    <div className="hyp-card">
      <div className="hyp-header">
        <div>
          <div className="hyp-title" style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <HelpCircle size={14} color="var(--accent)" />
            <span>{hypothesis.title}</span>
          </div>

          <div className="hyp-status">
            <StatusPill status={hypothesis.status} />
          </div>
        </div>
      </div>

      {hypothesis.reason && (
        <>
          <div className="divider"></div>
          <div className="reason-title">Reason</div>
          <div className="reason">{hypothesis.reason}</div>
        </>
      )}

      <div className="divider"></div>

      <div className="footer" style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <Check size={12} color="var(--green-text)" />
        <span>Investigation Updated</span>
      </div>
    </div>
  );
}