import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";
import BugRecallLogo from "../components/BugRecallLogo";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await api.auth.login({ email, password });
      login(res.access_token, res.student);
      navigate("/");
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Invalid credentials. Please verify your email and password."
      );
    } finally {
      setLoading(false);
    }
  }

  const isDev = import.meta.env.DEV;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 16px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 360,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Brand header */}
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <BugRecallLogo size="lg" />
          <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>
            Sign in to continue your debugging work.
          </div>
        </div>

        {/* Auth form container */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-card)",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {error && (
            <div
              style={{
                background: "var(--error-dim)",
                border: "1px solid var(--error-border)",
                borderRadius: "var(--radius-input)",
                padding: "9px 12px",
                fontSize: 12.5,
                color: "var(--error)",
                lineHeight: 1.4,
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                }}
              >
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="alice@demo.com"
                className="input-text"
                autoComplete="email"
                style={{
                  backgroundColor: "var(--input-bg)",
                  borderColor: "var(--input-border)",
                  color: "var(--text)",
                  outline: "none",
                }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                }}
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="input-text"
                autoComplete="current-password"
                style={{
                  backgroundColor: "var(--input-bg)",
                  borderColor: "var(--input-border)",
                  color: "var(--text)",
                  outline: "none",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: 6,
                height: 44,
                width: "100%",
                background: "var(--accent)",
                border: "1px solid var(--accent)",
                borderRadius: "var(--radius-btn)",
                color: "#0D0F12",
                fontSize: 13.5,
                fontWeight: 600,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.75 : 1,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                transition: "background-color 150ms ease, opacity 150ms ease",
              }}
              onMouseEnter={(e) => {
                if (!loading) (e.currentTarget.style.backgroundColor = "var(--accent-hover)");
              }}
              onMouseLeave={(e) => {
                if (!loading) (e.currentTarget.style.backgroundColor = "var(--accent)");
              }}
            >
              {loading && <LoadingSpinner size={14} color="#0D0F12" />}
              <span>{loading ? "Signing in..." : "Sign In"}</span>
            </button>
          </form>

          <div
            style={{
              paddingTop: 14,
              borderTop: "1px solid var(--border-subtle)",
              textAlign: "center",
              fontSize: 12.5,
              color: "var(--text-muted)",
            }}
          >
            Don't have an account?{" "}
            <Link
              to="/signup"
              style={{
                color: "var(--accent)",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              Create an account
            </Link>
          </div>
        </div>

        {/* Subtle development-only section */}
        {isDev && (
          <div
            style={{
              textAlign: "center",
              fontSize: 11,
              color: "var(--text-muted)",
              lineHeight: 1.5,
            }}
          >
            <div style={{ textTransform: "uppercase", letterSpacing: 0.5, fontSize: 10, color: "var(--text-muted)", marginBottom: 2 }}>
              Development access
            </div>
            <span style={{ fontFamily: "var(--font-mono)" }}>alice@demo.com</span> &bull; <span style={{ fontFamily: "var(--font-mono)" }}>demo123</span>
          </div>
        )}
      </div>
    </div>
  );
}
