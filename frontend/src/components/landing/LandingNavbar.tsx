import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import BugRecallLogo from "../BugRecallLogo";

export default function LandingNavbar() {
  const { student } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      style={{
        height: 58,
        background: "#0D0F12",
        borderBottom: "1px solid #20242B",
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
      }}
    >
      <div
        style={{
          maxWidth: 1150,
          height: "100%",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* LEFT: Reusable Brand Logo */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
          }}
        >
          <BugRecallLogo size="sm" />
        </Link>

        {/* CENTER: Text Navigation (Desktop) */}
        <nav
          className="landing-desktop-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
          }}
        >
          <button
            onClick={() => scrollToSection("how-it-works")}
            style={{
              background: "none",
              border: "none",
              color: "var(--text-secondary)",
              fontSize: 13.5,
              fontWeight: 500,
              cursor: "pointer",
              padding: 0,
              transition: "color 150ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
          >
            How It Works
          </button>
          <button
            onClick={() => scrollToSection("features")}
            style={{
              background: "none",
              border: "none",
              color: "var(--text-secondary)",
              fontSize: 13.5,
              fontWeight: 500,
              cursor: "pointer",
              padding: 0,
              transition: "color 150ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
          >
            Features
          </button>
          <button
            onClick={() => scrollToSection("about")}
            style={{
              background: "none",
              border: "none",
              color: "var(--text-secondary)",
              fontSize: 13.5,
              fontWeight: 500,
              cursor: "pointer",
              padding: 0,
              transition: "color 150ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
          >
            About
          </button>
        </nav>

        {/* RIGHT: Actions */}
        <div
          className="landing-desktop-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          {student ? (
            <>
              <button
                onClick={() => navigate("/dashboard")}
                className="btn btn-secondary"
                style={{ height: 38, padding: "0 14px", fontSize: 13 }}
              >
                Dashboard
              </button>
              <button
                onClick={() => navigate("/debug")}
                className="btn btn-primary"
                style={{ height: 38, padding: "0 16px", fontSize: 13 }}
              >
                Start Debugging
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="btn btn-secondary"
                style={{ height: 38, padding: "0 14px", fontSize: 13 }}
              >
                Sign in
              </button>
              <button
                onClick={() => navigate("/debug")}
                className="btn btn-primary"
                style={{ height: 38, padding: "0 16px", fontSize: 13 }}
              >
                Start Debugging
              </button>
            </>
          )}
        </div>

        {/* Mobile menu hamburger toggle */}
        <button
          className="landing-mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            background: "none",
            border: "none",
            color: "var(--text-secondary)",
            cursor: "pointer",
            padding: 4,
            display: "none",
          }}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div
          style={{
            position: "absolute",
            top: 58,
            left: 0,
            right: 0,
            background: "#0D0F12",
            borderBottom: "1px solid #20242B",
            padding: "16px 24px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            zIndex: 49,
          }}
        >
          <button
            onClick={() => scrollToSection("how-it-works")}
            style={{
              background: "none",
              border: "none",
              color: "var(--text)",
              fontSize: 14,
              textAlign: "left",
              padding: "8px 0",
              cursor: "pointer",
            }}
          >
            How it works
          </button>
          <button
            onClick={() => scrollToSection("debugging-memory")}
            style={{
              background: "none",
              border: "none",
              color: "var(--text)",
              fontSize: 14,
              textAlign: "left",
              padding: "8px 0",
              cursor: "pointer",
            }}
          >
            Debugging Memory
          </button>
          <button
            onClick={() => scrollToSection("about")}
            style={{
              background: "none",
              border: "none",
              color: "var(--text)",
              fontSize: 14,
              textAlign: "left",
              padding: "8px 0",
              cursor: "pointer",
            }}
          >
            About
          </button>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              paddingTop: 12,
              borderTop: "1px solid #20242B",
            }}
          >
            {student ? (
              <>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/dashboard");
                  }}
                  className="btn btn-secondary"
                  style={{ height: 40, width: "100%" }}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/debug");
                  }}
                  className="btn btn-primary"
                  style={{ height: 40, width: "100%" }}
                >
                  Start Debugging
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/login");
                  }}
                  className="btn btn-secondary"
                  style={{ height: 40, width: "100%" }}
                >
                  Sign in
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/debug");
                  }}
                  className="btn btn-primary"
                  style={{ height: 40, width: "100%" }}
                >
                  Start Debugging
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
