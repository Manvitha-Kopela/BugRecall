import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import type { DashboardStats } from "../types";
import StatsCard from "../components/StatsCard";
import BugCard from "../components/BugCard";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import { Plus, ArrowRight, Terminal } from "lucide-react";

export default function Dashboard() {
  const { student } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.bugs
      .listStats()
      .then((s) => {
        setStats(s);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", paddingTop: 80 }}>
        <LoadingSpinner size={24} />
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          background: "var(--error-dim)",
          border: "1px solid var(--error-border)",
          borderRadius: "var(--radius-card)",
          padding: "16px 20px",
          color: "var(--error)",
          fontSize: 13,
        }}
      >
        Failed to load dashboard: {error}
      </div>
    );
  }

  const hasData = stats && stats.total_bugs > 0;
  const firstName = student?.name ? student.name.split(" ")[0] : "Student";
  const solvedCount = stats?.recent_bugs.filter((b) => b.status === "solved").length ?? 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      {/* Header section */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: -0.2,
            }}
          >
            Welcome back, {firstName}
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-secondary)" }}>
            Review your debugging history or start a new debugging session.
          </p>
        </div>

        <Link
          to="/debug"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "var(--accent)",
            color: "#0D0F12",
            fontWeight: 600,
            fontSize: 12.5,
            padding: "8px 14px",
            borderRadius: "var(--radius-btn)",
            textDecoration: "none",
            transition: "background-color 150ms ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor = "var(--accent-hover)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor = "var(--accent)";
          }}
        >
          <Plus size={14} strokeWidth={2.5} />
          <span>New Debug Session</span>
        </Link>
      </div>

      {/* Real Statistics Grid (Value-First Hierarchy) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 12,
        }}
      >
        <StatsCard
          value={solvedCount}
          label="Bugs solved"
        />
        <StatsCard
          value={stats?.total_sessions ?? 0}
          label="Debugging sessions"
        />
        <StatsCard
          value={stats?.recalled_bugs ?? 0}
          label="Bugs recalled"
          sub="Matched with previous debugging experiences"
          isRecallFeature={true}
        />
        <StatsCard
          value={stats?.most_common_error || "None"}
          label="Most frequent error"
        />
      </div>

      {/* Recent Debugging Sessions */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "var(--text)" }}>
              Recent debugging sessions
            </h2>
            <div style={{ fontSize: 12.5, color: "var(--text-muted)", marginTop: 2 }}>
              Your latest debugging experiences.
            </div>
          </div>

          {hasData && (
            <Link
              to="/memory"
              style={{
                fontSize: 12.5,
                color: "var(--accent)",
                textDecoration: "none",
                fontWeight: 500,
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <span>View all memory</span>
              <ArrowRight size={13} />
            </Link>
          )}
        </div>

        {!hasData ? (
          /* Honest Empty State for New Students */
          <EmptyState
            icon={Terminal}
            title="No debugging sessions yet."
            description="Submit your first bug to start building your debugging memory."
            action={
              <Link
                to="/debug"
                className="btn btn-secondary"
                style={{ fontSize: 12.5 }}
              >
                Open Debug Workspace
              </Link>
            }
          />
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 12,
            }}
          >
            {stats!.recent_bugs.slice(0, 6).map((bug) => (
              <BugCard key={bug.id} bug={bug} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
