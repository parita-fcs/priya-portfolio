"use client";

const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Engineering",
    institution: "Gujarat Technological University (GTU)",
    duration: "2020 – 2024",
    grade: "",
    description: "",
    highlights: [],
    color: "#7c3aed",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="section" style={{ background: "rgba(255,255,255,0.01)" }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div className="section-tag">🎓 Education</div>
          <h2 className="section-title">
            Academic <span className="gradient-text">Background</span>
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            A strong educational foundation through academic studies.
          </p>
        </div>

        <div
          style={{
            maxWidth: "680px",
            margin: "0 auto 60px",
          }}
          className="edu-grid"
        >
          {/* Education */}
          <div>
            <div className="timeline" style={{ paddingLeft: "28px" }}>
              {education.map((edu, idx) => (
                <div key={idx} className="timeline-item">
                  <div
                    className="timeline-dot"
                    style={{
                      left: "-36px",
                      background: `linear-gradient(135deg, ${edu.color}, ${edu.color}88)`,
                      boxShadow: `0 0 10px ${edu.color}55`,
                    }}
                  />
                  <div
                    className="glass-card glass-card-hover"
                    style={{ padding: "24px" }}
                  >
                    <div
                      style={{
                        display: "inline-flex",
                        padding: "4px 12px",
                        background: `${edu.color}15`,
                        border: `1px solid ${edu.color}30`,
                        borderRadius: "100px",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: edu.color,
                        marginBottom: "10px",
                      }}
                    >
                      📅 {edu.duration}
                    </div>
                    <h4
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: "17px",
                        fontWeight: 800,
                        marginBottom: "4px",
                      }}
                    >
                      {edu.degree}
                    </h4>
                    <p
                      style={{
                        fontSize: "14px",
                        color: edu.color,
                        fontWeight: 600,
                        marginBottom: "6px",
                      }}
                    >
                      {edu.field}
                    </p>
                    <p
                      style={{
                        fontSize: "13px",
                        color: "var(--text-secondary)",
                        marginBottom: edu.grade ? "8px" : "0",
                      }}
                    >
                      🏛️ {edu.institution}
                    </p>
                    {edu.grade && (
                      <p
                        style={{
                          fontSize: "13px",
                          color: "#22c55e",
                          fontWeight: 700,
                          marginBottom: "12px",
                        }}
                      >
                        📊 {edu.grade}
                      </p>
                    )}
                    {edu.description && (
                      <p
                        style={{
                          fontSize: "13px",
                          color: "var(--text-muted)",
                          lineHeight: 1.6,
                          marginBottom: "12px",
                        }}
                      >
                        {edu.description}
                      </p>
                    )}
                    {edu.highlights && edu.highlights.length > 0 && (
                      <ul style={{ listStyle: "none" }}>
                        {edu.highlights.map((h, i) => (
                          <li
                            key={i}
                            style={{
                              fontSize: "12px",
                              color: "var(--text-muted)",
                              padding: "4px 0",
                              display: "flex",
                              gap: "8px",
                              alignItems: "flex-start",
                            }}
                          >
                            <span style={{ color: edu.color }}>▸</span> {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .edu-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
