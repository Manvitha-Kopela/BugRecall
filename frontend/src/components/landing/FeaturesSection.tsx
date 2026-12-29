import { Terminal, History, Search, BarChart3 } from "lucide-react";

const FEATURES = [
  {
    icon: Terminal,
    title: "Debug Workspace",
    description: "Analyze code, errors, and stack traces in one workspace.",
  },
  {
    icon: History,
    title: "Bug Memory",
    description: "Keep a searchable history of your previous debugging experiences.",
  },
  {
    icon: Search,
    title: "Recall Engine",
    description: "Identify similar bugs from your own debugging history.",
  },
  {
    icon: BarChart3,
    title: "Learning Analytics",
    description: "Understand recurring error patterns and languages you practice.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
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
            Core Capabilities
          </h2>
          <p
            style={{
              margin: "8px 0 0 0",
              fontSize: 15,
              color: "#9AA6B2",
              lineHeight: 1.5,
            }}
          >
            Everything you need to debug faster and build long-term retention.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {FEATURES.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.title}
                style={{
                  background: "#15181D",
                  border: "1px solid #292E35",
                  borderRadius: 8,
                  padding: "24px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  height: "100%",
                  boxSizing: "border-box",
                  transition: "border-color 150ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#3A424C";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#292E35";
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 6,
                    background: "#191C21",
                    border: "1px solid #20242B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#20B89A",
                  }}
                >
                  <IconComponent size={17} />
                </div>

                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: 16.5,
                      fontWeight: 600,
                      color: "#F4F7FA",
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      margin: "6px 0 0 0",
                      fontSize: 13.5,
                      color: "#9AA6B2",
                      lineHeight: 1.5,
                    }}
                  >
                    {feature.description}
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
