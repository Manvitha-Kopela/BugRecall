import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import BugRecallLogo from "../BugRecallLogo";

export default function LandingFooter() {
  const { student } = useAuth();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      style={{
        borderTop: "1px solid #20242B",
        background: "#0D0F12",
        padding: "24px 0",
      }}
    >
      <div
        style={{
          maxWidth: 1150,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        {/* LEFT: Reusable Brand Logo */}
        <BugRecallLogo size="sm" />

        {/* RIGHT: Text Navigation Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => scrollToSection("how-it-works")}
            style={{
              background: "none",
              border: "none",
              color: "#687585",
              fontSize: 12.5,
              cursor: "pointer",
              padding: 0,
              transition: "color 150ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#9AA6B2")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#687585")}
          >
            How It Works
          </button>

          <button
            onClick={() => scrollToSection("features")}
            style={{
              background: "none",
              border: "none",
              color: "#687585",
              fontSize: 12.5,
              cursor: "pointer",
              padding: 0,
              transition: "color 150ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#9AA6B2")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#687585")}
          >
            Features
          </button>

          <button
            onClick={() => scrollToSection("about")}
            style={{
              background: "none",
              border: "none",
              color: "#687585",
              fontSize: 12.5,
              cursor: "pointer",
              padding: 0,
              transition: "color 150ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#9AA6B2")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#687585")}
          >
            About
          </button>

          {student ? (
            <Link
              to="/dashboard"
              style={{
                color: "#687585",
                fontSize: 12.5,
                textDecoration: "none",
                transition: "color 150ms ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#9AA6B2")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#687585")}
            >
              Dashboard
            </Link>
          ) : (
            <Link
              to="/login"
              style={{
                color: "#687585",
                fontSize: 12.5,
                textDecoration: "none",
                transition: "color 150ms ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#9AA6B2")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#687585")}
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
