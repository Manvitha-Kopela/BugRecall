import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface DemonstrationCard {
  errorType: string;
  status: "Unresolved" | "Solved";
  language: string;
  errorMessage: string;
  rootCause: string;
  date: string;
}

const DEMO_CARDS: DemonstrationCard[] = [
  {
    errorType: "IndexError",
    status: "Unresolved",
    language: "PYTHON",
    errorMessage: "list index out of range",
    rootCause: "Accessing index 5 on a list that only has 2 elements.",
    date: "Sep 30, 2026",
  },
  {
    errorType: "TypeError",
    status: "Solved",
    language: "PYTHON",
    errorMessage: 'can only concatenate str (not "int") to str',
    rootCause: "Python does not implicitly convert between str and int during the + operator.",
    date: "Sep 30, 2026",
  },
  {
    errorType: "NullPointerException",
    status: "Solved",
    language: "JAVA",
    errorMessage: "Cannot invoke method on null object",
    rootCause: "The object reference is null before accessing the method.",
    date: "Sep 30, 2026",
  },
];

export default function MemoryPreviewSection() {
  const navigate = useNavigate();

  return (
    <section
      id="debugging-memory"
      style={{
        borderTop: "1px solid #20242B",
        background: "#0D0F12",
        padding: "80px 24px",
      }}
    >
      <div style={{ maxWidth: 1150, margin: "0 auto" }}>
        {/* Section Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 40,
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: 30,
                fontWeight: 700,
                color: "#F4F7FA",
                letterSpacing: "-0.01em",
              }}
            >
              Your debugging history becomes useful.
            </h2>
            <p
              style={{
                margin: "8px 0 0 0",
                fontSize: 15,
                color: "#9AA6B2",
                lineHeight: 1.55,
                maxWidth: 640,
              }}
            >
              BugRecall does more than explain the error in front of you. It connects new problems
              with the mistakes you have already encountered.
            </p>
          </div>

          <Link
            to="/memory"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 14,
              fontWeight: 500,
              color: "#20B89A",
              textDecoration: "none",
              transition: "color 150ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#2AC9A9")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#20B89A")}
          >
            <span>View your memory</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* 3 Debugging Cards Grid */}
        <div
          className="landing-3col-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
        >
          {DEMO_CARDS.map((card, idx) => (
            <div
              key={idx}
              onClick={() => navigate("/memory")}
              style={{
                background: "#15181D",
                border: "1px solid #292E35",
                borderRadius: 8,
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
                cursor: "pointer",
                transition: "border-color 150ms ease, background-color 150ms ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#3A424C";
                e.currentTarget.style.backgroundColor = "#191C21";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#292E35";
                e.currentTarget.style.backgroundColor = "#15181D";
              }}
            >
              {/* Card Top: Error Type & Status */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: "#F4F7FA",
                    }}
                  >
                    {card.errorType}
                  </span>

                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      padding: "2px 7px",
                      borderRadius: 4,
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: 0.2,
                      color: card.status === "Solved" ? "#20B89A" : "#C99532",
                      backgroundColor:
                        card.status === "Solved"
                          ? "rgba(32, 184, 154, 0.12)"
                          : "rgba(201, 149, 50, 0.12)",
                      border:
                        card.status === "Solved"
                          ? "1px solid rgba(32, 184, 154, 0.35)"
                          : "1px solid rgba(201, 149, 50, 0.35)",
                    }}
                  >
                    {card.status}
                  </span>
                </div>

                {/* Language Badge */}
                <div style={{ display: "flex" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10.5,
                      fontWeight: 600,
                      color: "#9AA6B2",
                      background: "#191C21",
                      border: "1px solid #20242B",
                      borderRadius: 4,
                      padding: "2px 6px",
                    }}
                  >
                    {card.language}
                  </span>
                </div>

                {/* Error snippet */}
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    color: "#F4F7FA",
                    background: "#101318",
                    border: "1px solid #20242B",
                    borderRadius: 6,
                    padding: "8px 10px",
                    lineHeight: 1.4,
                    wordBreak: "break-word",
                  }}
                >
                  {card.errorMessage}
                </div>

                {/* Root cause */}
                <div>
                  <div
                    style={{
                      fontSize: 10.5,
                      fontWeight: 600,
                      color: "#687585",
                      textTransform: "uppercase",
                      letterSpacing: 0.3,
                      marginBottom: 4,
                    }}
                  >
                    Root cause:
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13,
                      color: "#9AA6B2",
                      lineHeight: 1.45,
                    }}
                  >
                    {card.rootCause}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div
                style={{
                  borderTop: "1px solid #20242B",
                  paddingTop: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11.5,
                    color: "#687585",
                  }}
                >
                  {card.date}
                </span>

                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#20B89A",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  View details &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
