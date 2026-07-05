"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#education", label: "Education" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        {/* Top Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            gap: "40px",
            alignItems: "start",
            marginBottom: "40px",
            paddingBottom: "40px",
            borderBottom: "1px solid var(--border)",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <a
              href="#hero"
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "28px",
                fontWeight: 900,
                textDecoration: "none",
                background: "linear-gradient(135deg, #7c3aed, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "inline-block",
                marginBottom: "12px",
              }}
            >
              Priya Patel
            </a>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-muted)",
                lineHeight: 1.7,
                maxWidth: "280px",
              }}
            >
              Flutter & Mobile Developer crafting beautiful, high-performance
              cross-platform apps from Ahmedabad, India. 🇮🇳
            </p>
          </div>

          {/* Quick Links */}
          <div style={{ textAlign: "center" }}>
            <h4
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "16px",
              }}
            >
              Quick Links
            </h4>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{
                    fontSize: "14px",
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    transition: "color 0.2s ease",
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div style={{ textAlign: "right" }}>
            <h4
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "16px",
              }}
            >
              Connect
            </h4>
            <div
              style={{
                display: "flex",
                gap: "10px",
                justifyContent: "flex-end",
                marginBottom: "16px",
              }}
            >
              {[
                { emoji: "💼", href: "https://linkedin.com", label: "LinkedIn" },
                { emoji: "🐙", href: "https://github.com", label: "GitHub" },
                { emoji: "📧", href: "mailto:priyapatel@gmail.com", label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="social-link"
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <span style={{ fontSize: "16px" }}>{s.emoji}</span>
                </a>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                justifyContent: "flex-end",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  background: "#22c55e",
                  borderRadius: "50%",
                  display: "inline-block",
                  animation: "pulse 2s infinite",
                }}
              />
              <span style={{ fontSize: "13px", color: "#86efac", fontWeight: 600 }}>
                Available for hire
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
            © {currentYear} Priya Patel. Built with ❤️ using{" "}
            <span style={{ color: "#a78bfa" }}>Next.js</span> &{" "}
            <span style={{ color: "#06b6d4" }}>Flutter inspiration</span>.
          </p>
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
            📍 Ahmedabad, Gujarat, India
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            text-align: center !important;
          }
        }
      `}</style>
    </footer>
  );
}
