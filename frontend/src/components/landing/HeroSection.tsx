import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DebugPreview from "./DebugPreview";

export default function HeroSection() {
  const navigate = useNavigate();

  const scrollToHowItWorks = () => {
    const el = document.getElementById("how-it-works");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      style={{
        maxWidth: 1150,
        margin: "0 auto",
        padding: "64px 24px 80px",
      }}
    >
      <div
        className="landing-hero-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
          alignItems: "center",
        }}
      >
        {/* LEFT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          {/* Small teal outlined label */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "4px 10px",
              borderRadius: 4,
              border: "1px solid rgba(32, 184, 154, 0.35)",
              background: "rgba(32, 184, 154, 0.12)",
              color: "#20B89A",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 0.6,
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            DEBUGGING MEMORY FOR STUDENTS
          </div>

          {/* Main Heading */}
          <h1
            style={{
              margin: "0 0 20px 0",
              fontSize: 50,
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#F4F7FA",
              letterSpacing: "-0.02em",
            }}
          >
            Debug smarter.
            <br />
            <span style={{ color: "#20B89A" }}>Remember what you learned.</span>
          </h1>

          {/* Supporting paragraph */}
          <p
            style={{
              margin: "0 0 32px 0",
              fontSize: 17,
              color: "#9AA6B2",
              lineHeight: 1.55,
              maxWidth: 520,
            }}
          >
            BugRecall analyzes your programming errors and remembers your previous debugging
            experiences, helping you recognize recurring mistakes and understand why they happen.
          </p>

          {/* Action Buttons */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => navigate("/debug")}
              className="btn btn-primary"
              style={{
                height: 44,
                padding: "0 20px",
                fontSize: 14,
                fontWeight: 600,
                borderRadius: 6,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>Start Debugging</span>
              <ArrowRight size={15} />
            </button>

            <button
              onClick={scrollToHowItWorks}
              className="btn btn-secondary"
              style={{
                height: 44,
                padding: "0 18px",
                fontSize: 14,
                fontWeight: 500,
                borderRadius: 6,
              }}
            >
              See How It Works
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN — Product Preview */}
        <div style={{ width: "100%" }}>
          <DebugPreview />
        </div>
      </div>
    </section>
  );
}
