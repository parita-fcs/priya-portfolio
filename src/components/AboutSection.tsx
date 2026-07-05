"use client";

export default function AboutSection() {
  const stats = [
    { number: "2+", label: "Years Experience" },
    { number: "10+", label: "Projects Built" },
    { number: "5+", label: "Apps Deployed" },
    { number: "3+", label: "Happy Clients" },
  ];

  return (
    <section id="about" className="section" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Left — Visual */}
          <div style={{ position: "relative" }}>
            {/* Main card */}
            <div
              style={{
                background: "linear-gradient(135deg, rgba(124,58,237,0.08), rgba(236,72,153,0.06))",
                border: "1px solid rgba(124,58,237,0.2)",
                borderRadius: "28px",
                padding: "40px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Floating decoration */}
              <div
                style={{
                  position: "absolute",
                  top: "-40px",
                  right: "-40px",
                  width: "150px",
                  height: "150px",
                  background:
                    "radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)",
                  borderRadius: "50%",
                }}
              />

              {/* Avatar */}
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  background: "linear-gradient(135deg, #7c3aed, #ec4899)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "48px",
                  marginBottom: "24px",
                  boxShadow: "0 20px 50px rgba(124,58,237,0.3)",
                }}
              >
                👩‍💻
              </div>

              <h3
                style={{
                  fontFamily: "var(--font-outfit)",
                  fontSize: "28px",
                  fontWeight: 900,
                  marginBottom: "8px",
                }}
              >
                Priya Patel
              </h3>
              <p
                style={{
                  fontSize: "15px",
                  color: "#a78bfa",
                  fontWeight: 600,
                  marginBottom: "20px",
                }}
              >
                Flutter & Mobile Developer
              </p>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                📍 Ahmedabad, Gujarat, India
                <br />
                🎓 B.E. Computer Engineering — GTU (2023)
                <br />
                💌 priyapatel@gmail.com
              </p>

              {/* What I love */}
              <div
                style={{
                  marginTop: "24px",
                  padding: "16px",
                  background: "rgba(255,255,255,0.03)",
                  borderRadius: "14px",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "12px",
                  }}
                >
                  I Love Building
                </div>
                {[
                  "📱 Cross-platform mobile apps",
                  "🎨 Beautiful, animated UIs",
                  "⚡ High-performance Flutter apps",
                  "🔌 Firebase integrations",
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      fontSize: "13px",
                      color: "var(--text-secondary)",
                      padding: "6px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Stats floating card */}
            <div
              style={{
                position: "absolute",
                bottom: "-30px",
                right: "-20px",
                padding: "20px",
                background: "rgba(10,10,15,0.9)",
                border: "1px solid rgba(124,58,237,0.3)",
                borderRadius: "18px",
                backdropFilter: "blur(20px)",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              {stats.slice(0, 4).map((stat) => (
                <div key={stat.label} style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-outfit)",
                      fontSize: "22px",
                      fontWeight: 900,
                      background: "linear-gradient(135deg, #7c3aed, #ec4899)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.number}
                  </div>
                  <div
                    style={{
                      fontSize: "10px",
                      color: "var(--text-muted)",
                      fontWeight: 500,
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Content */}
          <div style={{ paddingBottom: "20px" }}>
            <div className="section-tag">👋 About Me</div>
            <h2 className="section-title">
              Passionate Developer &amp;{" "}
              <span className="gradient-text">Problem Solver</span>
            </h2>

            <p
              style={{
                fontSize: "15px",
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                marginBottom: "20px",
              }}
            >
              Hi! I&apos;m <strong style={{ color: "var(--text-primary)" }}>Priya Patel</strong>, a
              dedicated Flutter & Mobile App Developer based in Ahmedabad, India.
              I specialize in crafting pixel-perfect, high-performance cross-platform
              applications using Flutter and Dart.
            </p>

            <p
              style={{
                fontSize: "15px",
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                marginBottom: "20px",
              }}
            >
              With a strong foundation in Computer Engineering and hands-on experience
              building production apps, I bring both technical expertise and a keen eye
              for design. I believe great mobile apps are not just about code — they&apos;re
              about creating experiences that delight users.
            </p>

            <p
              style={{
                fontSize: "15px",
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                marginBottom: "36px",
              }}
            >
              When I&apos;m not coding, I love exploring new design trends on Dribbble,
              contributing to open-source Flutter packages, and experimenting with
              new animations and micro-interactions.
            </p>

            {/* What sets me apart */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "14px",
                marginBottom: "36px",
              }}
            >
              {[
                { icon: "🏎️", text: "Performance-first approach" },
                { icon: "🎨", text: "Pixel-perfect UI implementation" },
                { icon: "📐", text: "Clean Architecture & SOLID principles" },
                { icon: "🤝", text: "Team player & communicator" },
                { icon: "🔥", text: "Firebase & cloud integrations" },
                { icon: "📦", text: "End-to-end app deployment" },
              ].map((item) => (
                <div
                  key={item.text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "12px 14px",
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    borderRadius: "10px",
                    fontSize: "13px",
                    color: "var(--text-secondary)",
                  }}
                >
                  <span style={{ fontSize: "16px" }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <a href="#projects" className="btn-primary">
                <span>🚀 See My Work</span>
              </a>
              <a
                href="/resume.pdf"
                className="btn-secondary"
                target="_blank"
              >
                📄 Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
