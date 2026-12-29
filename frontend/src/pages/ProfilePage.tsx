import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../lib/api";
import type { DashboardStats } from "../types";
import LoadingSpinner from "../components/LoadingSpinner";
import { User, Mail, Calendar, Hash, Activity } from "lucide-react";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon?: React.ComponentType<{ size?: number; color?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 0",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {Icon && <Icon size={14} color="var(--text-faint)" />}
        <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{label}</span>
      </div>
      <span style={{ fontSize: 13, color: "var(--text)", fontFamily: "var(--font-mono)", fontWeight: 500 }}>
        {value}
      </span>
    </div>
  );
}

export default function ProfilePage() {
  const { student } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.bugs
      .listStats()
      .then((s) => {
        setStats(s);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const recallRate =
    stats && stats.total_bugs > 0
      ? Math.round((stats.recalled_bugs / stats.total_bugs) * 100)
      : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 640 }}>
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
          Student Profile
        </h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-muted)" }}>
          Your account details and cumulative debugging record.
        </p>
      </div>

      {/* Account Identity Card */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "var(--radius-sm)",
            background: "var(--surface-active)",
            border: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            fontWeight: 700,
            color: "var(--text)",
            flexShrink: 0,
          }}
        >
          {student?.name?.charAt(0).toUpperCase() ?? "S"}
        </div>

        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text)" }}>
            {student?.name}
          </div>
          <div style={{ fontSize: 12.5, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
            {student?.email}
          </div>
        </div>
      </div>

      {/* Account Information */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "18px 22px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: 0.4,
            color: "var(--text-muted)",
            marginBottom: 6,
          }}
        >
          Account Details
        </div>
        <InfoRow icon={User} label="Student Name" value={student?.name ?? "—"} />
        <InfoRow icon={Mail} label="Email Address" value={student?.email ?? "—"} />
        <InfoRow icon={Calendar} label="Registered" value={student ? formatDate(student.created_at) : "—"} />
        <InfoRow icon={Hash} label="Database ID" value={student ? `#${student.id}` : "—"} />
      </div>

      {/* Debugging Statistics */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "18px 22px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: 0.4,
            color: "var(--text-muted)",
            marginBottom: 6,
          }}
        >
          Debugging Statistics
        </div>
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: "16px 0" }}>
            <LoadingSpinner size={20} />
          </div>
        ) : (
          <>
            <InfoRow icon={Activity} label="Total Bugs Recorded" value={String(stats?.total_bugs ?? 0)} />
            <InfoRow label="Diagnostic Sessions" value={String(stats?.total_sessions ?? 0)} />
            <InfoRow label="Similar Bugs Recalled" value={String(stats?.recalled_bugs ?? 0)} />
            <InfoRow label="Recall Rate" value={`${recallRate}%`} />
            <InfoRow label="Most Frequent Classification" value={stats?.most_common_error ?? "None"} />
          </>
        )}
      </div>
    </div>
  );
}
