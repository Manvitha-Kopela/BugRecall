import { Terminal, Search, History, Sparkles, ArrowRight } from "lucide-react";

const STEPS = [
  {
    icon: Terminal,
    title: "New Error",
    description: "You submit your code and error traceback.",
  },
  {
    icon: Search,
    title: "Recall Engine",
    description: "Searches your historical bug memory.",
  },
  {
    icon: History,
    title: "Previous Similar Bug",
    description: "Retrieves relevant past experiences.",
  },
  {
    icon: Sparkles,
    title: "Contextual Analysis",
    description: "Explains cause and prevents repeating mistakes.",
  },
];

export default function RecallEngineSection() {
  return (
    <section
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
            Your past bugs can help solve your next bug.
          </h2>
          <p
            style={{
              margin: "8px 0 0 0",
              fontSize: 15,
              color: "#9AA6B2",
              lineHeight: 1.55,
              maxWidth: 680,
            }}
          >
            When you submit a new debugging problem, BugRecall checks your previous debugging
            experiences for similar error patterns before generating the analysis.
          </p>
        </div>

        {/* Horizontal Flow Diagram Container */}
        <div
          className="landing-recall-flow"
          style={{
            display: "flex",
            alignItems: "stretch",
            gap: 12,
          }}
        >
          {STEPS.map((step, idx) => {
            const IconComponent = step.icon;
            const isLast = idx === STEPS.length - 1;

            return (
              <div
                key={step.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  flex: 1,
                }}
              >
                {/* Step Card */}
                <div
                  style={{
                    background: "#15181D",
                    border: "1px solid #292E35",
                    borderRadius: 8,
                    padding: "20px 18px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    flex: 1,
                    height: "100%",
                    boxSizing: "border-box",
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 6,
                      background: "#191C21",
                      border: "1px solid #20242B",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#20B89A",
                    }}
                  >
                    <IconComponent size={16} />
                  </div>

                  <div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: 15,
                        fontWeight: 600,
                        color: "#F4F7FA",
                        lineHeight: 1.3,
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      style={{
                        margin: "6px 0 0 0",
                        fontSize: 13,
                        color: "#9AA6B2",
                        lineHeight: 1.45,
                      }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Subtle Arrow (except on last element) */}
                {!isLast && (
                  <div
                    className="landing-recall-arrow"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#687585",
                      flexShrink: 0,
                    }}
                  >
                    <ArrowRight size={16} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
