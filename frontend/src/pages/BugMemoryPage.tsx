import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import type { Bug } from "../types";
import BugCard from "../components/BugCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { Search, X, History, ArrowUpDown, Filter } from "lucide-react";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "status", label: "Status" },
];

export default function BugMemoryPage() {
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [langFilter, setLangFilter] = useState("");
  const [errorTypeFilter, setErrorTypeFilter] = useState("");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    api.bugs
      .list({ sort })
      .then((b) => {
        setBugs(b);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [sort]);

  const languages = useMemo(() => {
    const set = new Set(bugs.map((b) => b.language));
    return Array.from(set).sort();
  }, [bugs]);

  const errorTypes = useMemo(() => {
    const set = new Set(bugs.map((b) => b.error_type));
    return Array.from(set).sort();
  }, [bugs]);

  const filtered = useMemo(() => {
    return bugs.filter((b) => {
      const q = search.toLowerCase().trim();
      if (
        q &&
        !b.error_message.toLowerCase().includes(q) &&
        !b.error_type.toLowerCase().includes(q) &&
        !(b.root_cause ?? "").toLowerCase().includes(q)
      ) {
        return false;
      }
      if (langFilter && b.language.toLowerCase() !== langFilter.toLowerCase()) return false;
      if (errorTypeFilter && b.error_type !== errorTypeFilter) return false;
      return true;
    });
  }, [bugs, search, langFilter, errorTypeFilter]);

  const selectStyle: React.CSSProperties = {
    background: "var(--input-bg)",
    border: "1px solid var(--input-border)",
    borderRadius: "var(--radius-input)",
    padding: "7px 12px",
    fontSize: 12.5,
    color: "var(--text)",
    outline: "none",
    cursor: "pointer",
  };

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
          background: "var(--error-dim)",
          border: "1px solid var(--error-border)",
          borderRadius: "var(--radius-card)",
          padding: "16px 20px",
          color: "var(--error)",
          fontSize: 13,
        }}
      >
        Failed to load bugs: {error}
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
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
          Bug Memory
        </h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-secondary)" }}>
          Your previous debugging experiences.
        </p>
      </div>

      {/* Controls & Filter Bar */}
      <div
        style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          alignItems: "center",
          padding: "12px 16px",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-card)",
        }}
      >
        {/* Search */}
        <div style={{ position: "relative", flex: 1, minWidth: 220 }}>
          <Search
            size={14}
            color="var(--text-muted)"
            style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)" }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search error type, keywords, or root cause..."
            className="input-text"
            style={{
              paddingLeft: 34,
              paddingTop: 8,
              paddingBottom: 8,
              fontSize: 12.5,
            }}
          />
        </div>

        {/* Language Filter */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Filter size={13} color="var(--text-muted)" />
          <select
            value={langFilter}
            onChange={(e) => setLangFilter(e.target.value)}
            style={selectStyle}
          >
            <option value="">All Languages</option>
            {languages.map((l) => (
              <option key={l} value={l}>
                {l.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Error Type Filter */}
        <select
          value={errorTypeFilter}
          onChange={(e) => setErrorTypeFilter(e.target.value)}
          style={selectStyle}
        >
          <option value="">All Error Types</option>
          {errorTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        {/* Sort */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <ArrowUpDown size={13} color="var(--text-muted)" />
          <select value={sort} onChange={(e) => setSort(e.target.value)} style={selectStyle}>
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Reset filter button */}
        {(search || langFilter || errorTypeFilter) && (
          <button
            onClick={() => {
              setSearch("");
              setLangFilter("");
              setErrorTypeFilter("");
            }}
            className="btn btn-secondary"
            style={{ padding: "7px 10px", fontSize: 12 }}
          >
            <X size={12} />
            <span>Clear filters</span>
          </button>
        )}
      </div>

      {/* Results View */}
      {filtered.length === 0 ? (
        <div
          style={{
            background: "var(--surface)",
            border: "1px dashed var(--border)",
            borderRadius: "var(--radius-card)",
            padding: "48px 24px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <History size={26} color="var(--text-muted)" />
          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>
            {bugs.length === 0 ? "No debugging experiences recorded yet." : "No bugs match your current filters."}
          </div>
          <div style={{ fontSize: 13, color: "var(--text-muted)", maxWidth: 380, lineHeight: 1.5 }}>
            {bugs.length === 0 ? (
              <>
                Analyze bugs in the Debug Workspace to start building your personal memory archive.
                <div style={{ marginTop: 14 }}>
                  <Link
                    to="/debug"
                    className="btn btn-primary"
                    style={{ fontSize: 12.5 }}
                  >
                    Open Debug Workspace
                  </Link>
                </div>
              </>
            ) : (
              "Try clearing your search query or error type selection."
            )}
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontSize: 11.5, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
            Showing {filtered.length} of {bugs.length} incidents
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 12,
            }}
          >
            {filtered.map((bug) => (
              <BugCard key={bug.id} bug={bug} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
