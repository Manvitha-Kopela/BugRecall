import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import type { Bug } from "../types";
import CodeBlock from "../components/CodeBlock";
import BugCard from "../components/BugCard";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  ArrowLeft,
  Check,
  FileCode,
  Terminal,
  BookOpen,
  Wrench,
  AlertTriangle,
  History,
} from "lucide-react";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function SectionHeading({
  icon: Icon,
  title,
  color,
}: {
  icon?: React.ComponentType<{ size?: number; color?: string }>;
  title: string;
  color?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontSize: 11,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: 0.5,
        color: color || "var(--text-muted)",
        marginBottom: 8,
      }}
    >
      {Icon && <Icon size={13} color={color || "var(--text-muted)"} />}
      <span>{title}</span>
    </div>
  );
}

export default function BugDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [bug, setBug] = useState<Bug | null>(null);
  const [related, setRelated] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [marking, setMarking] = useState(false);
  const [solved, setSolved] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const bugId = Number(id);

    Promise.all([api.bugs.get(bugId), api.bugs.getRelated(bugId)])
      .then(([b, r]) => {
        setBug(b);
        setSolved(b.status === "solved");
        setRelated(r);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  function triggerNotification(msg: string) {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  }

  async function handleMarkSolved() {
    if (!bug || solved) return;
    setMarking(true);
    try {
      await api.bugs.solve(bug.id);
      setSolved(true);
      triggerNotification("Status marked as solved.");
    } catch {
      triggerNotification("Failed to update status.");
    } finally {
      setMarking(false);
    }
  }

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", paddingTop: 80 }}>
        <LoadingSpinner size={28} />
      </div>
    );
  }

  if (error || !bug) {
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
        {error ?? "Incident record not found."}
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 900 }}>
      {/* Toast Feedback */}
      {notification && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            background: "var(--surface)",
            border: "1px solid var(--accent-border)",
            borderRadius: "var(--radius-sm)",
            padding: "10px 16px",
            color: "var(--text)",
            fontSize: 12.5,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            gap: 8,
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
          }}
        >
          <Check size={14} color="var(--green-text)" />
          <span>{notification}</span>
        </div>
      )}

      {/* Navigation header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button
          onClick={() => navigate("/memory")}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--text-muted)",
            fontSize: 12.5,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: 0,
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to Bug Memory</span>
        </button>

        <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-faint)" }}>
          INCIDENT ID #{bug.id}
        </span>
      </div>

      {/* Bug Information Top Summary */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-card)",
          padding: "18px 22px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 13,
                fontWeight: 700,
                color: "var(--error)",
                background: "var(--error-dim)",
                border: "1px solid var(--error-border)",
                padding: "3px 8px",
                borderRadius: "var(--radius-sm)",
              }}
            >
              {bug.error_type}
            </span>

            <span
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                color: "var(--text-muted)",
                background: "var(--surface-elevated)",
                border: "1px solid var(--border)",
                padding: "3px 8px",
                borderRadius: "var(--radius-sm)",
                fontFamily: "var(--font-mono)",
                textTransform: "uppercase",
              }}
            >
              {bug.language}
            </span>

            <span className={solved ? "status-badge-solved" : "status-badge-unresolved"}>
              {solved ? "Solved" : "Unresolved"}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {!solved && (
              <button
                onClick={handleMarkSolved}
                disabled={marking}
                className="btn btn-secondary"
                style={{
                  padding: "6px 14px",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--text)",
                }}
              >
                {marking ? (
                  <LoadingSpinner size={12} />
                ) : (
                  <Check size={13} color="var(--text-muted)" />
                )}
                <span>Mark as Solved</span>
              </button>
            )}
          </div>
        </div>

        <div style={{ fontSize: 11.5, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
          Logged on: {formatDate(bug.created_at)}
        </div>
      </div>

      {/* Incident Report Sections (Divided with clean lines, not nested cards) */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "22px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {/* 1. Original Code */}
        <div>
          <SectionHeading icon={FileCode} title="Original Code" />
          <CodeBlock code={bug.code} language={bug.language} />
        </div>

        <div style={{ height: 1, background: "var(--border-subtle)" }} />

        {/* 2. Error Message */}
        <div>
          <SectionHeading icon={Terminal} title="Error Message" color="var(--red-text)" />
          <div
            style={{
              background: "#090D13",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
              padding: "12px 14px",
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              color: "var(--red-text)",
              lineHeight: 1.6,
              whiteSpace: "pre-wrap",
            }}
          >
            {bug.error_message}
          </div>
        </div>

        {/* 3. What Happened */}
        {bug.explanation && (
          <>
            <div style={{ height: 1, background: "var(--border-subtle)" }} />
            <div>
              <SectionHeading title="What Happened" />
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--text)", lineHeight: 1.6 }}>
                {bug.explanation}
              </p>
            </div>
          </>
        )}

        {/* 4. Root Cause */}
        {bug.root_cause && (
          <>
            <div style={{ height: 1, background: "var(--border-subtle)" }} />
            <div>
              <SectionHeading icon={AlertTriangle} title="Root Cause" color="var(--amber-text)" />
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--text)", lineHeight: 1.6 }}>
                {bug.root_cause}
              </p>
            </div>
          </>
        )}

        {/* 5. Suggested Fix & Corrected Code */}
        {(bug.solution || bug.corrected_code) && (
          <>
            <div style={{ height: 1, background: "var(--border-subtle)" }} />
            <div>
              <SectionHeading icon={Wrench} title="Suggested Fix" color="var(--accent)" />
              {bug.solution && (
                <p style={{ margin: "0 0 12px 0", fontSize: 13.5, color: "var(--text)", lineHeight: 1.6 }}>
                  {bug.solution}
                </p>
              )}
              {bug.corrected_code && (
                <CodeBlock code={bug.corrected_code} language="corrected code" />
              )}
            </div>
          </>
        )}

        {/* 6. Learning Tip */}
        {bug.learning_tip && (
          <div
            style={{
              padding: "14px 16px",
              background: "var(--amber-dim)",
              border: "1px solid var(--amber-border)",
              borderRadius: "var(--radius-sm)",
              display: "flex",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <BookOpen size={16} color="var(--amber-text)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  color: "var(--amber-text)",
                  marginBottom: 4,
                }}
              >
                Core Programming Principle
              </div>
              <p style={{ margin: 0, fontSize: 13, color: "var(--text)", lineHeight: 1.55 }}>
                {bug.learning_tip}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Related Previous Bugs */}
      {related.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <History size={14} color="var(--text-muted)" />
            <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.4, color: "var(--text-muted)" }}>
              Related Previous Bugs ({related.length})
            </h3>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
            {related.map((b) => (
              <BugCard key={b.id} bug={b} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
