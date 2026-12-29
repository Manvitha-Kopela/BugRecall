import { useState } from "react";
import { Terminal, History, LayoutDashboard, Bug, Search, CheckCircle2 } from "lucide-react";

type TabId = "workspace" | "memory" | "dashboard";

export default function ProductShowcaseSection() {
  const [activeTab, setActiveTab] = useState<TabId>("workspace");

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
        <div style={{ marginBottom: 36, textAlign: "center" }}>
          <h2
            style={{
              margin: 0,
              fontSize: 30,
              fontWeight: 700,
              color: "#F4F7FA",
              letterSpacing: "-0.01em",
            }}
          >
            Built for everyday developer workflows
          </h2>
          <p
            style={{
              margin: "8px 0 0 0",
              fontSize: 15,
              color: "#9AA6B2",
              lineHeight: 1.5,
              maxWidth: 600,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Explore the BugRecall interface designed specifically for clear problem analysis and recall.
          </p>
        </div>

        {/* Tab Controls */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 8,
            marginBottom: 24,
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => setActiveTab("workspace")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 16px",
              borderRadius: 6,
              fontSize: 13,
              fontWeight: activeTab === "workspace" ? 600 : 500,
              color: activeTab === "workspace" ? "#F4F7FA" : "#9AA6B2",
              background: activeTab === "workspace" ? "#191C21" : "transparent",
              border: `1px solid ${activeTab === "workspace" ? "#3A424C" : "#20242B"}`,
              cursor: "pointer",
              transition: "all 150ms ease",
            }}
          >
            <Terminal size={15} color={activeTab === "workspace" ? "#20B89A" : "#9AA6B2"} />
            <span>Debug Workspace</span>
          </button>

          <button
            onClick={() => setActiveTab("memory")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 16px",
              borderRadius: 6,
              fontSize: 13,
              fontWeight: activeTab === "memory" ? 600 : 500,
              color: activeTab === "memory" ? "#F4F7FA" : "#9AA6B2",
              background: activeTab === "memory" ? "#191C21" : "transparent",
              border: `1px solid ${activeTab === "memory" ? "#3A424C" : "#20242B"}`,
              cursor: "pointer",
              transition: "all 150ms ease",
            }}
          >
            <History size={15} color={activeTab === "memory" ? "#20B89A" : "#9AA6B2"} />
            <span>Bug Memory</span>
          </button>

          <button
            onClick={() => setActiveTab("dashboard")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 16px",
              borderRadius: 6,
              fontSize: 13,
              fontWeight: activeTab === "dashboard" ? 600 : 500,
              color: activeTab === "dashboard" ? "#F4F7FA" : "#9AA6B2",
              background: activeTab === "dashboard" ? "#191C21" : "transparent",
              border: `1px solid ${activeTab === "dashboard" ? "#3A424C" : "#20242B"}`,
              cursor: "pointer",
              transition: "all 150ms ease",
            }}
          >
            <LayoutDashboard size={15} color={activeTab === "dashboard" ? "#20B89A" : "#9AA6B2"} />
            <span>Dashboard</span>
          </button>
        </div>

        {/* Tab Preview Container */}
        <div
          style={{
            background: "#15181D",
            border: "1px solid #292E35",
            borderRadius: 8,
            overflow: "hidden",
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.4)",
          }}
        >
          {/* Top Window Bar */}
          <div
            style={{
              height: 38,
              padding: "0 16px",
              background: "#101318",
              borderBottom: "1px solid #20242B",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#D95C5C" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#C99532" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#20B486" }} />
            </div>

            <div
              style={{
                fontSize: 12,
                fontFamily: "var(--font-mono)",
                color: "#687585",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Bug size={13} color="#20B89A" />
              <span>app.bugrecall.dev/{activeTab}</span>
            </div>

            <div style={{ fontSize: 11, color: "#687585" }}>v1.0.0</div>
          </div>

          {/* Preview Tab Content */}
          <div style={{ padding: 24 }}>
            {activeTab === "workspace" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {/* Left: Input Code & Traceback */}
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div
                    style={{
                      background: "#101318",
                      border: "1px solid #20242B",
                      borderRadius: 6,
                      padding: 14,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        fontFamily: "var(--font-mono)",
                        color: "#9AA6B2",
                        marginBottom: 8,
                      }}
                    >
                      # Code Input (Python)
                    </div>
                    <pre
                      style={{
                        margin: 0,
                        fontFamily: "var(--font-mono)",
                        fontSize: 12.5,
                        color: "#F4F7FA",
                        lineHeight: 1.5,
                      }}
                    >
                      {`def calculate_average(scores):
    total = sum(scores)
    return total / len(scores)

data = []
print(calculate_average(data))`}
                    </pre>
                  </div>

                  <div
                    style={{
                      background: "rgba(217, 92, 92, 0.05)",
                      border: "1px solid rgba(217, 92, 92, 0.25)",
                      borderRadius: 6,
                      padding: 12,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        fontFamily: "var(--font-mono)",
                        color: "#D95C5C",
                        fontWeight: 600,
                        marginBottom: 6,
                      }}
                    >
                      Traceback: ZeroDivisionError: division by zero
                    </div>
                    <div style={{ fontSize: 12, color: "#9AA6B2", fontFamily: "var(--font-mono)" }}>
                      File "solution.py", line 3, in calculate_average return total / len(scores)
                    </div>
                  </div>
                </div>

                {/* Right: Analysis & Recall Banner */}
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {/* Recall banner component style */}
                  <div
                    style={{
                      background: "rgba(32, 184, 154, 0.08)",
                      border: "1px solid rgba(32, 184, 154, 0.3)",
                      borderRadius: 6,
                      padding: "12px 14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Search size={16} color="#20B89A" />
                      <div>
                        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#F4F7FA" }}>
                          1 Similar Past Bug Recalled
                        </div>
                        <div style={{ fontSize: 11.5, color: "#9AA6B2" }}>
                          ZeroDivisionError in empty list calculations
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: 11,
                        fontFamily: "var(--font-mono)",
                        color: "#20B89A",
                        fontWeight: 600,
                      }}
                    >
                      94% Match
                    </span>
                  </div>

                  {/* Diagnostic report card */}
                  <div
                    style={{
                      background: "#191C21",
                      border: "1px solid #292E35",
                      borderRadius: 6,
                      padding: 16,
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#F4F7FA" }}>
                      Root Cause Analysis
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5, color: "#9AA6B2", lineHeight: 1.5 }}>
                      The list `data` is empty when passed to `calculate_average`, causing
                      `len(scores)` to equal `0`. Division by zero occurs on line 3.
                    </p>
                    <div
                      style={{
                        fontSize: 11.5,
                        fontFamily: "var(--font-mono)",
                        color: "#20B486",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginTop: 4,
                      }}
                    >
                      <CheckCircle2 size={13} />
                      <span>Suggested Fix: Guard against empty lists using `if not scores:`</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "memory" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: "#F4F7FA" }}>
                    Stored Debugging Sessions (3 Recorded)
                  </div>
                  <div style={{ fontSize: 12, color: "#687585", fontFamily: "var(--font-mono)" }}>
                    Filter: All Languages
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div
                    style={{
                      background: "#191C21",
                      border: "1px solid #292E35",
                      borderRadius: 6,
                      padding: 14,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#F4F7FA" }}>
                        ZeroDivisionError
                      </span>
                      <span
                        style={{
                          fontSize: 10.5,
                          color: "#20B89A",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        Solved
                      </span>
                    </div>
                    <p style={{ fontSize: 12, color: "#9AA6B2", margin: "6px 0 0 0" }}>
                      Dividing by zero when list length is empty.
                    </p>
                  </div>

                  <div
                    style={{
                      background: "#191C21",
                      border: "1px solid #292E35",
                      borderRadius: 6,
                      padding: 14,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#F4F7FA" }}>
                        KeyError: 'id'
                      </span>
                      <span
                        style={{
                          fontSize: 10.5,
                          color: "#20B89A",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        Solved
                      </span>
                    </div>
                    <p style={{ fontSize: 12, color: "#9AA6B2", margin: "6px 0 0 0" }}>
                      Accessing dictionary key without using `.get()` fallback.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "dashboard" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                  <div
                    style={{
                      background: "#191C21",
                      border: "1px solid #292E35",
                      borderRadius: 6,
                      padding: 14,
                    }}
                  >
                    <div style={{ fontSize: 11, color: "#687585", textTransform: "uppercase" }}>
                      Bugs Solved
                    </div>
                    <div
                      style={{ fontSize: 22, fontWeight: 700, color: "#F4F7FA", marginTop: 4 }}
                    >
                      12
                    </div>
                  </div>
                  <div
                    style={{
                      background: "#191C21",
                      border: "1px solid #292E35",
                      borderRadius: 6,
                      padding: 14,
                    }}
                  >
                    <div style={{ fontSize: 11, color: "#687585", textTransform: "uppercase" }}>
                      Bugs Recalled
                    </div>
                    <div
                      style={{ fontSize: 22, fontWeight: 700, color: "#20B89A", marginTop: 4 }}
                    >
                      8
                    </div>
                  </div>
                  <div
                    style={{
                      background: "#191C21",
                      border: "1px solid #292E35",
                      borderRadius: 6,
                      padding: 14,
                    }}
                  >
                    <div style={{ fontSize: 11, color: "#687585", textTransform: "uppercase" }}>
                      Most Frequent
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#F4F7FA",
                        marginTop: 8,
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      IndexError
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
