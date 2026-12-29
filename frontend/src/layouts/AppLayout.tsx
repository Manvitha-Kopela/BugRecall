import { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  Terminal,
  History,
  BarChart3,
  User,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import BugRecallLogo from "../components/BugRecallLogo";

interface NavItem {
  icon: React.ComponentType<{ size?: number; className?: string; color?: string }>;
  label: string;
  to: string;
}

const NAV_ITEMS: NavItem[] = [
  { icon: LayoutDashboard, label: "Dashboard", to: "/dashboard" },
  { icon: Terminal, label: "Debug Workspace", to: "/debug" },
  { icon: History, label: "Bug Memory", to: "/memory" },
  { icon: BarChart3, label: "Progress", to: "/progress" },
  { icon: User, label: "Profile", to: "/profile" },
];

const SIDEBAR_WIDTH = 240;
const TOPBAR_HEIGHT = 54;

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getPageTitle(pathname: string): string {
  if (pathname === "/dashboard" || pathname === "/") return "Dashboard";
  if (pathname.startsWith("/debug")) return "Debug Workspace";
  if (pathname.startsWith("/memory")) return "Bug Memory";
  if (pathname.startsWith("/progress")) return "Progress";
  if (pathname.startsWith("/profile")) return "Profile";
  return "BugRecall";
}

export default function AppLayout() {
  const { student, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function handleResize() {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) setMobileMenuOpen(false);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close mobile drawer on route navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const pageTitle = getPageTitle(location.pathname);
  const studentInitial = student?.name ? student.name.charAt(0).toUpperCase() : "S";

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)", overflowX: "hidden" }}>
      {/* Mobile Drawer Overlay Backdrop */}
      {isMobile && mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.65)",
            zIndex: 90,
            transition: "opacity 150ms ease",
          }}
        />
      )}

      {/* ── Sidebar ──────────────────────────────────────────────────── */}
      <aside
        style={{
          width: SIDEBAR_WIDTH,
          minWidth: SIDEBAR_WIDTH,
          background: "var(--sidebar)",
          borderRight: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          top: 0,
          left: isMobile ? (mobileMenuOpen ? 0 : -SIDEBAR_WIDTH) : 0,
          bottom: 0,
          zIndex: 100,
          transition: "left 200ms ease",
          boxShadow: isMobile && mobileMenuOpen ? "4px 0 20px rgba(0, 0, 0, 0.6)" : "none",
        }}
      >
        {/* Brand Area */}
        <div
          style={{
            height: TOPBAR_HEIGHT,
            padding: "0 18px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <BugRecallLogo size="sm" />

          {/* Close button inside mobile drawer */}
          {isMobile && (
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="btn-ghost"
              style={{ padding: 4, cursor: "pointer", border: "none" }}
            >
              <X size={18} color="var(--text-secondary)" />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav style={{ flex: 1, padding: "14px 10px", display: "flex", flexDirection: "column", gap: 3 }}>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                style={({ isActive }) => ({
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "9px 12px",
                  borderRadius: "var(--radius-btn)",
                  fontSize: 13,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? "var(--text)" : "var(--text-secondary)",
                  background: isActive ? "var(--accent-dim)" : "transparent",
                  borderLeft: isActive ? "2px solid var(--accent)" : "2px solid transparent",
                  textDecoration: "none",
                  transition: "background 150ms ease, color 150ms ease",
                })}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  if (!el.className.includes("active")) {
                    el.style.background = "var(--surface-elevated)";
                    el.style.color = "var(--text)";
                  }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  if (!el.className.includes("active")) {
                    el.style.background = "transparent";
                    el.style.color = "var(--text-secondary)";
                  }
                }}
              >
                {({ isActive }) => (
                  <>
                    <Icon size={16} color={isActive ? "var(--accent)" : "var(--text-secondary)"} />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* User profile & Logout */}
        <div
          style={{
            padding: "12px 10px",
            borderTop: "1px solid var(--border)",
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          {/* Student Info */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "6px 8px",
            }}
          >
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: "var(--radius-sm)",
                background: "var(--surface-elevated)",
                border: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11.5,
                fontWeight: 600,
                color: "var(--text)",
                flexShrink: 0,
              }}
            >
              {studentInitial}
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 500,
                  color: "var(--text)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {student?.name}
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-muted)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {student?.email}
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 8px",
              borderRadius: "var(--radius-btn)",
              background: "transparent",
              border: "1px solid transparent",
              cursor: "pointer",
              color: "var(--text-muted)",
              fontSize: 12,
              width: "100%",
              textAlign: "left",
              transition: "background 150ms ease, color 150ms ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--error-dim)";
              e.currentTarget.style.color = "var(--error)";
              e.currentTarget.style.borderColor = "var(--error-border)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--text-muted)";
              e.currentTarget.style.borderColor = "transparent";
            }}
          >
            <LogOut size={13} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ── Main Content Area ────────────────────────────────────────── */}
      <div
        style={{
          flex: 1,
          marginLeft: isMobile ? 0 : SIDEBAR_WIDTH,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          minWidth: 0,
          width: "100%",
        }}
      >
        {/* Top Header Bar (54px) */}
        <header
          style={{
            height: TOPBAR_HEIGHT,
            borderBottom: "1px solid var(--border)",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "var(--surface)",
            position: "sticky",
            top: 0,
            zIndex: 40,
          }}
        >
          {/* Left: Mobile hamburger toggle & Current Page Title */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {isMobile && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--text-secondary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 4,
                }}
                aria-label="Toggle navigation menu"
              >
                <Menu size={18} />
              </button>
            )}
            <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text)" }}>
              {pageTitle}
            </div>
          </div>

          {/* Right: Student Name & Current Date */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 12 }}>
            <span style={{ fontWeight: 500, color: "var(--text-secondary)" }}>
              {student?.name}
            </span>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: "var(--radius-sm)",
                background: "var(--surface-elevated)",
                border: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10.5,
                fontWeight: 600,
                color: "var(--text)",
              }}
            >
              {studentInitial}
            </div>
            <span
              style={{
                color: "var(--text-muted)",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
              }}
            >
              {formatDate(new Date())}
            </span>
          </div>
        </header>

        {/* Content Body (max width around 1240px, centered) */}
        <main
          style={{
            flex: 1,
            padding: isMobile ? "18px 16px" : "24px 28px",
            maxWidth: 1240,
            width: "100%",
            margin: "0 auto",
            boxSizing: "border-box",
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
