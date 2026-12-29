import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function FinalCTASection() {
  const navigate = useNavigate();

  return (
    <section
      style={{
        background: "#0D0F12",
        padding: "0 24px 80px",
      }}
    >
      <div style={{ maxWidth: 1150, margin: "0 auto" }}>
        <div
          style={{
            background: "#191C21",
            backgroundColor: "rgba(32, 184, 154, 0.06)",
            border: "1px solid #292E35",
            borderRadius: 8,
            padding: "40px 36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: 26,
                fontWeight: 700,
                color: "#F4F7FA",
                letterSpacing: "-0.01em",
              }}
            >
              Start building better debugging habits.
            </h2>
            <p
              style={{
                margin: "8px 0 0 0",
                fontSize: 15,
                color: "#9AA6B2",
                lineHeight: 1.5,
              }}
            >
              Analyze your next bug and turn the solution into something you can remember.
            </p>
          </div>

          <button
            onClick={() => navigate("/debug")}
            className="btn btn-primary"
            style={{
              height: 44,
              padding: "0 22px",
              fontSize: 14,
              fontWeight: 600,
              borderRadius: 6,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              whiteSpace: "nowrap",
            }}
          >
            <span>Start Debugging</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
