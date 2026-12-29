import { Code2, Search, Database } from "lucide-react";

const CARDS = [
  {
    number: "01",
    icon: Code2,
    title: "Submit",
    description: "Add your code and error message.",
  },
  {
    number: "02",
    icon: Search,
    title: "Understand",
    description:
      "BugRecall explains the error, root cause, and suggested fix in a clear and structured way.",
  },
  {
    number: "03",
    icon: Database,
    title: "Remember",
    description:
      "Similar debugging experiences from your history are recalled when relevant.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      style={{
        borderTop: "1px solid #20242B",
        background: "#0D0F12",
        padding: "80px 24px",
      }}
    >
      <div style={{ maxWidth: 1150, margin: "0 auto" }}>
        {/* Section Header */}
        <div style={{ marginBottom: 40 }}>
          <h2
            style={{
              margin: 0,
              fontSize: 30,
              fontWeight: 700,
              color: "#F4F7FA",
              letterSpacing: "-0.01em",
            }}
          >
            How BugRecall works
          </h2>
          <p
            style={{
              margin: "8px 0 0 0",
              fontSize: 15,
              color: "#9AA6B2",
              lineHeight: 1.5,
            }}
          >
            Turn every debugging session into something you can learn from.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div
          className="landing-3col-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
        >
          {CARDS.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.number}
                style={{
                  background: "#15181D",
                  border: "1px solid #292E35",
                  borderRadius: 8,
                  padding: "26px 24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 24,
                  height: "100%",
                  boxSizing: "border-box",
                  transition: "border-color 150ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(32, 184, 154, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#292E35";
                }}
              >
                {/* Card Top Row: Number & Icon */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 15,
                      fontWeight: 700,
                      color: "#20B89A",
                      letterSpacing: 0.5,
                    }}
                  >
                    {card.number}
                  </span>

                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 6,
                      background: "rgba(32, 184, 154, 0.1)",
                      border: "1px solid rgba(32, 184, 154, 0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#20B89A",
                    }}
                  >
                    <IconComponent size={20} strokeWidth={2} />
                  </div>
                </div>

                {/* Card Content */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: 18,
                      fontWeight: 600,
                      color: "#F4F7FA",
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 14,
                      color: "#9AA6B2",
                      lineHeight: 1.55,
                    }}
                  >
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
