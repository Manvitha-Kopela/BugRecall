import { BookOpen, Repeat, Database } from "lucide-react";

const COLUMNS = [
  {
    icon: BookOpen,
    title: "Understand the cause",
    description: "Learn why the error happened instead of only copying a fix.",
  },
  {
    icon: Repeat,
    title: "Recognize patterns",
    description: "See when a new problem resembles something you have already encountered.",
  },
  {
    icon: Database,
    title: "Keep your history",
    description: "Build a personal record of debugging experiences that grows over time.",
  },
];

export default function LearningSection() {
  return (
    <section
      id="about"
      style={{
        borderTop: "1px solid #20242B",
        background: "#0D0F12",
        padding: "80px 24px",
      }}
    >
      <div style={{ maxWidth: 1150, margin: "0 auto" }}>
        {/* Section Header */}
        <div style={{ marginBottom: 44 }}>
          <h2
            style={{
              margin: 0,
              fontSize: 30,
              fontWeight: 700,
              color: "#F4F7FA",
              letterSpacing: "-0.01em",
            }}
          >
            Built for learning, not just fixing.
          </h2>
        </div>

        {/* 3 Horizontal Feature Columns with Vertical Dividers */}
        <div
          className="landing-learning-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1px 1fr 1px 1fr",
            alignItems: "stretch",
            gap: 0,
          }}
        >
          {COLUMNS.map((col, idx) => {
            const IconComponent = col.icon;
            const isLast = idx === COLUMNS.length - 1;

            return (
              <div key={col.title} style={{ display: "contents" }}>
                <div
                  style={{
                    padding: idx === 0 ? "0 32px 0 0" : isLast ? "0 0 0 32px" : "0 32px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 6,
                      background: "#191C21",
                      border: "1px solid #20242B",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#20B89A",
                    }}
                  >
                    <IconComponent size={18} />
                  </div>

                  <h3
                    style={{
                      margin: 0,
                      fontSize: 18,
                      fontWeight: 600,
                      color: "#F4F7FA",
                    }}
                  >
                    {col.title}
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      fontSize: 14,
                      color: "#9AA6B2",
                      lineHeight: 1.55,
                    }}
                  >
                    {col.description}
                  </p>
                </div>

                {!isLast && (
                  <div
                    className="landing-vertical-divider"
                    style={{
                      background: "#20242B",
                      width: 1,
                      height: "100%",
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
