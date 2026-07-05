"use client";

const experiences = [
  {
    role: "Flutter Developer",
    company: "Tech Startup / Freelance",
    duration: "2023 – Present",
    type: "Full-time",
    location: "Remote / Ahmedabad, India",
    description:
      "Developing high-performance cross-platform mobile applications using Flutter and Dart. Leading end-to-end mobile app development from UI design to deployment on Google Play Store and App Store.",
    responsibilities: [
      "Built and maintained 5+ production-grade Flutter applications with 4.5+ ratings on Play Store",
      "Implemented complex state management solutions using BLoC and Provider patterns",
      "Integrated RESTful APIs, Firebase services (Auth, Firestore, Storage, Push Notifications)",
      "Designed pixel-perfect responsive UI following Material Design and Cupertino guidelines",
      "Reduced app loading time by 40% through performance optimization and lazy loading",
      "Collaborated with UI/UX designers to translate Figma designs into functional code",
      "Conducted code reviews and mentored junior developers on Flutter best practices",
    ],
    tech: ["Flutter", "Dart", "Firebase", "BLoC", "REST API", "Git"],
    color: "#7c3aed",
  },
  {
    role: "Mobile App Developer Intern",
    company: "Software Development Firm",
    duration: "2022 – 2023",
    type: "Internship",
    location: "Ahmedabad, India",
    description:
      "Gained hands-on experience developing Android and Flutter applications. Worked on real-world client projects and learned industry-standard development practices.",
    responsibilities: [
      "Developed Android applications using Java/Kotlin and contributed to Flutter projects",
      "Built reusable widget components for the internal design system",
      "Integrated payment gateways (Razorpay, Stripe) in mobile applications",
      "Implemented local database solutions using SQLite and Hive",
      "Participated in agile sprints, daily standups, and code review sessions",
      "Assisted in debugging and performance optimization of existing apps",
    ],
    tech: ["Flutter", "Android", "Java", "Firebase", "SQLite", "Figma"],
    color: "#ec4899",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: "60px" }}>
          <div className="section-tag">💼 Work Experience</div>
          <h2 className="section-title">
            My Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="section-subtitle">
            Building impactful mobile experiences across multiple companies and
            domains with a focus on quality and performance.
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item">
              {/* Timeline Dot */}
              <div
                className="timeline-dot"
                style={{
                  background: `linear-gradient(135deg, ${exp.color}, ${exp.color}88)`,
                  boxShadow: `0 0 12px ${exp.color}66`,
                }}
              />

              {/* Card */}
              <div
                className="glass-card glass-card-hover"
                style={{ padding: "32px" }}
              >
                {/* Header Row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: "16px",
                    flexWrap: "wrap",
                    marginBottom: "20px",
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: "22px",
                        fontWeight: 800,
                        color: "var(--text-primary)",
                        marginBottom: "6px",
                      }}
                    >
                      {exp.role}
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "16px",
                          fontWeight: 700,
                          color: exp.color,
                        }}
                      >
                        🏢 {exp.company}
                      </span>
                      <span
                        style={{
                          fontSize: "13px",
                          color: "var(--text-muted)",
                        }}
                      >
                        📍 {exp.location}
                      </span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div
                      style={{
                        padding: "6px 14px",
                        background: `${exp.color}15`,
                        border: `1px solid ${exp.color}30`,
                        borderRadius: "100px",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: exp.color,
                        marginBottom: "6px",
                        display: "inline-block",
                      }}
                    >
                      📅 {exp.duration}
                    </div>
                    <div>
                      <span
                        style={{
                          padding: "4px 12px",
                          background: "rgba(34,197,94,0.1)",
                          border: "1px solid rgba(34,197,94,0.2)",
                          borderRadius: "100px",
                          fontSize: "11px",
                          fontWeight: 600,
                          color: "#86efac",
                        }}
                      >
                        {exp.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                    marginBottom: "20px",
                  }}
                >
                  {exp.description}
                </p>

                {/* Responsibilities */}
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    marginBottom: "24px",
                  }}
                >
                  {exp.responsibilities.map((resp, i) => (
                    <li
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                        fontSize: "14px",
                        color: "var(--text-secondary)",
                        lineHeight: 1.6,
                      }}
                    >
                      <span
                        style={{
                          color: exp.color,
                          fontWeight: 700,
                          marginTop: "2px",
                          flexShrink: 0,
                        }}
                      >
                        ▸
                      </span>
                      {resp}
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {exp.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
