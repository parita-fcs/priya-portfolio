"use client";

const skills = [
  {
    category: "Flutter & Dart",
    emoji: "📱",
    color: "#7c3aed",
    items: [
      { name: "Flutter", level: 92 },
      { name: "Dart", level: 90 },
      { name: "Widget Development", level: 88 },
      { name: "Custom Animations", level: 82 },
      { name: "Responsive UI", level: 90 },
    ],
  },
  {
    category: "State Management",
    emoji: "⚙️",
    color: "#ec4899",
    items: [
      { name: "Provider", level: 88 },
      { name: "Bloc / Cubit", level: 85 },
      { name: "GetX", level: 82 },
      { name: "Riverpod", level: 72 },
    ],
  },
  {
    category: "Firebase & APIs",
    emoji: "🔥",
    color: "#f59e0b",
    items: [
      { name: "Firebase Auth", level: 90 },
      { name: "Cloud Firestore", level: 88 },
      { name: "Firebase Storage", level: 85 },
      { name: "REST API Integration", level: 87 },
      { name: "Push Notifications", level: 80 },
    ],
  },
  {
    category: "Tools & Design",
    emoji: "🎨",
    color: "#06b6d4",
    items: [
      { name: "Figma", level: 80 },
      { name: "Git & GitHub", level: 85 },
      { name: "Android Studio", level: 88 },
      { name: "Postman", level: 80 },
    ],
  },
];

const allTechBadges = [
  "Flutter", "Dart", "Firebase Auth", "Cloud Firestore",
  "Firebase Storage", "FCM Push Notifications", "Provider",
  "BLoC / Cubit", "GetX", "Riverpod", "REST API", "HTTP Package",
  "Dio", "SQLite", "Hive", "Shared Preferences", "Deep Linking",
  "Google Maps SDK", "Payment Gateway", "Git", "GitHub", "Figma",
  "Android Studio", "VS Code", "Postman", "Google Play Store", "App Store",
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section" style={{ background: "rgba(255,255,255,0.01)" }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div className="section-tag">⚡ Technical Skills</div>
          <h2 className="section-title">
            My <span className="gradient-text">Flutter Tech Stack</span>
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Specialized in the full Flutter & Firebase ecosystem — from pixel-perfect
            UI to real-time cloud integrations and smooth app deployments.
          </p>
        </div>

        {/* Skill Category Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            marginBottom: "60px",
          }}
        >
          {skills.map((category) => (
            <div key={category.category} className="glass-card" style={{ padding: "28px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "24px",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    background: `${category.color}20`,
                    border: `1px solid ${category.color}40`,
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
                  }}
                >
                  {category.emoji}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                  }}
                >
                  {category.category}
                </h3>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {category.items.map((skill) => (
                  <div key={skill.name}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "8px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: 500,
                          color: "var(--text-secondary)",
                        }}
                      >
                        {skill.name}
                      </span>
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 700,
                          color: category.color,
                        }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, ${category.color}, ${category.color}bb)`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* All Tech Badges */}
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            background: "rgba(255,255,255,0.02)",
            borderRadius: "24px",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "18px",
              fontWeight: 700,
              marginBottom: "24px",
              color: "var(--text-secondary)",
            }}
          >
            All Technologies & Packages
          </h3>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              justifyContent: "center",
            }}
          >
            {allTechBadges.map((tech) => (
              <span key={tech} className="skill-badge">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
