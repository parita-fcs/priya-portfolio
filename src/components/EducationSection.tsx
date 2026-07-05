"use client";

const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Engineering",
    institution: "Gujarat Technological University (GTU)",
    duration: "2019 – 2023",
    grade: "CGPA: 8.2 / 10",
    description:
      "Studied core computer engineering subjects including Data Structures, Algorithms, Operating Systems, Database Management, and Software Engineering. Completed a final year project in Flutter mobile development.",
    highlights: [
      "Final Year Project: Flutter-based E-Commerce Mobile App",
      "Active member of the college technical club",
      "Participated in hackathons and coding competitions",
      "Coursework: DSA, DBMS, OS, Networks, Software Engineering",
    ],
    color: "#7c3aed",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    field: "Science — Physics, Chemistry, Mathematics",
    institution: "Gujarat Board",
    duration: "2017 – 2019",
    grade: "Percentage: 82%",
    description:
      "Completed HSC with Science stream, laying a strong foundation in mathematics and logical thinking that drives my programming aptitude.",
    highlights: [
      "Science stream with Mathematics",
      "Strong foundation in analytical thinking",
    ],
    color: "#ec4899",
  },
];

const certifications = [
  {
    title: "Flutter & Dart — The Complete Guide",
    issuer: "Udemy — Maximilian Schwarzmüller",
    year: "2023",
    icon: "📱",
    color: "#7c3aed",
  },
  {
    title: "Android App Development with Kotlin",
    issuer: "Google / Coursera",
    year: "2022",
    icon: "🤖",
    color: "#06b6d4",
  },
  {
    title: "Firebase for Flutter Apps",
    issuer: "Firebase / Google",
    year: "2023",
    icon: "🔥",
    color: "#f59e0b",
  },
  {
    title: "UI/UX Design Fundamentals",
    issuer: "Google UX Design Certificate",
    year: "2022",
    icon: "🎨",
    color: "#ec4899",
  },
  {
    title: "Git Version Control Bootcamp",
    issuer: "Udemy",
    year: "2022",
    icon: "🔧",
    color: "#22c55e",
  },
];

const achievements = [
  {
    icon: "🏆",
    title: "Hackathon Winner",
    desc: "1st Place at College-Level Hackathon — Built a health tracking app in 24 hours",
  },
  {
    icon: "⭐",
    title: "5-Star Play Store Rating",
    desc: "Personal Flutter project received 4.8/5 rating on Google Play Store",
  },
  {
    icon: "🚀",
    title: "Open Source Contributor",
    desc: "Contributed to Flutter community packages with active users & community downloads",
  },
  {
    icon: "📚",
    title: "Self-Taught Developer",
    desc: "Mastered Flutter development through online courses and personal projects",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="section" style={{ background: "rgba(255,255,255,0.01)" }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div className="section-tag">🎓 Education & Certifications</div>
          <h2 className="section-title">
            Academic <span className="gradient-text">Background</span>
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            A strong educational foundation combined with continuous learning
            through industry certifications and hands-on projects.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
            marginBottom: "60px",
          }}
          className="edu-grid"
        >
          {/* Education */}
          <div>
            <h3
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "20px",
                fontWeight: 800,
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span>🎓</span> Education
            </h3>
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
                        marginBottom: "8px",
                      }}
                    >
                      🏛️ {edu.institution}
                    </p>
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
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications + Achievements */}
          <div>
            <h3
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "20px",
                fontWeight: 800,
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span>🏅</span> Certifications
            </h3>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}
            >
              {certifications.map((cert) => (
                <div key={cert.title} className="cert-card">
                  <div
                    className="cert-icon"
                    style={{
                      background: `linear-gradient(135deg, ${cert.color}25, ${cert.color}15)`,
                      border: `1px solid ${cert.color}35`,
                    }}
                  >
                    {cert.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                        marginBottom: "4px",
                      }}
                    >
                      {cert.title}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                        {cert.issuer}
                      </span>
                      <span
                        style={{
                          fontSize: "11px",
                          color: cert.color,
                          fontWeight: 700,
                          background: `${cert.color}15`,
                          padding: "2px 8px",
                          borderRadius: "100px",
                        }}
                      >
                        {cert.year}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <h3
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "20px",
                fontWeight: 800,
                marginBottom: "20px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span>🏆</span> Achievements
            </h3>
            <div
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}
            >
              {achievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="glass-card glass-card-hover"
                  style={{ padding: "20px 16px", textAlign: "center" }}
                >
                  <div style={{ fontSize: "28px", marginBottom: "8px" }}>
                    {ach.icon}
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: "6px",
                    }}
                  >
                    {ach.title}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "var(--text-muted)",
                      lineHeight: 1.5,
                    }}
                  >
                    {ach.desc}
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
