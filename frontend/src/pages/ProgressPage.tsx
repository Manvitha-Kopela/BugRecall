import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import type { Bug } from "../types";
import StatsCard from "../components/StatsCard";
import ProgressBar from "../components/ProgressBar";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  BarChart2,
  CheckCircle2,
  Activity,
  Layers,
  Calendar,
  AlertTriangle,
  Code2,
  BookOpen,
} from "lucide-react";

function formatMonth(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", year: "2-digit" });
}

export default function ProgressPage() {
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.bugs
      .list()
      .then((b) => {
        setBugs(b);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const byMonth = useMemo(() => {
    const map: Record<string, number> = {};
    bugs.forEach((b) => {
      const key = formatMonth(b.created_at);
      map[key] = (map[key] ?? 0) + 1;
    });
    return Object.entries(map).slice(-6);
  }, [bugs]);

  const maxMonthCount = useMemo(() => Math.max(...byMonth.map(([, c]) => c), 1), [byMonth]);

  const byErrorType = useMemo(() => {
    const map: Record<string, number> = {};
    bugs.forEach((b) => {
      map[b.error_type] = (map[b.error_type] ?? 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [bugs]);

  const byLanguage = useMemo(() => {
    const map: Record<string, number> = {};
    bugs.forEach((b) => {
      map[b.language] = (map[b.language] ?? 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [bugs]);

  const solvedCount = useMemo(() => bugs.filter((b) => b.status === "solved").length, [bugs]);
  const uniqueErrorTypes = useMemo(() => [...new Set(bugs.map((b) => b.error_type))], [bugs]);
  const solveRate = bugs.length > 0 ? Math.round((solvedCount / bugs.length) * 100) : 0;

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", paddingTop: 80 }}>
        <LoadingSpinner size={28} />
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          background: "var(--red-dim)",
          border: "1px solid var(--red-border)",
          borderRadius: "var(--radius)",
          padding: "16px 20px",
          color: "var(--red-text)",
          fontSize: 13,
        }}
      >
        Failed to load progress data: {error}
      </div>
    );
  }

  if (bugs.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "var(--text)" }}>
            Progress & Learning Analytics
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-muted)" }}>
            Track your debugging patterns and recurring error types.
          </p>
        </div>

        <div
          style={{
            background: "var(--surface)",
            border: "1px dashed var(--border)",
            borderRadius: "var(--radius)",
            padding: "54px 32px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <BarChart2 size={28} color="var(--text-faint)" />
          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>
            Not enough data yet.
          </div>
          <div style={{ fontSize: 12.5, color: "var(--text-muted)", maxWidth: 360 }}>
            Analyze a few more bugs in the Debug Workspace to visualize your error distribution and learning milestones.
          </div>
          <Link
            to="/debug"
            className="btn-primary"
            style={{
              marginTop: 8,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            Open Debug Workspace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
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
          Progress & Learning Analytics
        </h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-muted)" }}>
          Track your debugging patterns and recurring error types.
        </p>
      </div>

      {/* Summary metric cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 12,
        }}
      >
        <StatsCard icon={Activity} label="Incidents Recorded" value={bugs.length} sub="Total submissions" />
        <StatsCard icon={CheckCircle2} label="Solved Incidents" value={solvedCount} sub={`${solveRate}% resolution rate`} />
        <StatsCard icon={Layers} label="Error Categories" value={uniqueErrorTypes.length} sub="Unique classifications" />
        <StatsCard icon={Code2} label="Languages Practiced" value={byLanguage.length} sub="Multi-language scope" />
      </div>

      {/* Bugs Over Time (Simple Column Graph) */}
      {byMonth.length > 0 && (
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Calendar size={15} color="var(--text-muted)" />
            <h2 style={{ margin: 0, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.4, color: "var(--text-muted)" }}>
              Incidents Logged by Month
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 16,
              height: 110,
              paddingTop: 10,
              borderBottom: "1px solid var(--border-subtle)",
            }}
          >
            {byMonth.map(([month, count]) => {
              const heightPct = Math.round((count / maxMonthCount) * 100);
              return (
                <div
                  key={month}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                    height: "100%",
                    justifyContent: "flex-end",
                  }}
                >
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                    {count}
                  </span>
                  <div
                    style={{
                      width: "100%",
                      maxWidth: 42,
                      height: `${Math.max(heightPct, 6)}%`,
                      background: "var(--accent)",
                      borderRadius: "2px 2px 0 0",
                      opacity: 0.85,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 10.5,
                      color: "var(--text-faint)",
                      fontFamily: "var(--font-mono)",
                      marginTop: 4,
                    }}
                  >
                    {month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Two-column layout: Error Distribution + Languages */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Error distribution */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <AlertTriangle size={15} color="var(--red-text)" />
            <h2 style={{ margin: 0, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.4, color: "var(--text-muted)" }}>
              Error Distribution
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {byErrorType.slice(0, 7).map(([type, count]) => {
              const pct = Math.round((count / bugs.length) * 100);
              return (
                <ProgressBar
                  key={type}
                  value={pct}
                  label={`${type} (${count})`}
                  showLabel
                  color="var(--red-text)"
                />
              );
            })}
          </div>
        </div>

        {/* Languages used */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <Code2 size={15} color="var(--accent)" />
            <h2 style={{ margin: 0, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.4, color: "var(--text-muted)" }}>
              Languages Used
            </h2>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {byLanguage.map(([lang, count]) => (
              <div
                key={lang}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "5px 10px",
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-sm)",
                  fontSize: 12,
                  fontFamily: "var(--font-mono)",
                  color: "var(--text)",
                }}
              >
                <span style={{ textTransform: "uppercase", fontWeight: 600 }}>{lang}</span>
                <span
                  style={{
                    background: "var(--surface-active)",
                    color: "var(--text-muted)",
                    padding: "1px 6px",
                    borderRadius: "var(--radius-sm)",
                    fontSize: 11,
                  }}
                >
                  {count}
                </span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", color: "var(--text-muted)" }}>
              Resolution Progress
            </span>
            <ProgressBar value={solveRate} label={`${solveRate}% Solved`} showLabel color="var(--green-text)" />
          </div>
        </div>
      </div>

      {/* Frequently Encountered Concepts */}
      {uniqueErrorTypes.length > 0 && (
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <BookOpen size={15} color="var(--text-muted)" />
            <h2 style={{ margin: 0, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.4, color: "var(--text-muted)" }}>
              Concepts & Error Types Encountered
            </h2>
          </div>

          <p style={{ margin: 0, fontSize: 12.5, color: "var(--text-muted)" }}>
            Error patterns recorded across your debugging sessions:
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {uniqueErrorTypes.map((et) => (
              <span
                key={et}
                style={{
                  padding: "4px 8px",
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-sm)",
                  fontSize: 11.5,
                  color: "var(--text)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                {et}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
