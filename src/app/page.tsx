import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const techTicker = [
  "Flutter", "Dart", "Firebase", "BLoC", "Provider", "GetX",
  "REST API", "Android", "iOS", "Material Design", "Riverpod",
  "SQLite", "Git", "Figma", "Hive", "Clean Architecture",
];

export default function Home() {
  return (
    <main style={{ background: "var(--dark)", minHeight: "100vh" }}>
      <Navbar />
      <HeroSection />

      {/* Scrolling Tech Ticker */}
      <div className="ticker-wrapper">
        <div className="ticker-track">
          {[...techTicker, ...techTicker].map((tech, i) => (
            <span
              key={i}
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--text-muted)",
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  background: i % 3 === 0 ? "#7c3aed" : i % 3 === 1 ? "#ec4899" : "#06b6d4",
                  borderRadius: "50%",
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
              {tech}
            </span>
          ))}
        </div>
      </div>

      <AboutSection />

      <div className="section-divider" />

      <ExperienceSection />

      <div className="section-divider" />

      <SkillsSection />

      <div className="section-divider" />

      <ProjectsSection />

      <div className="section-divider" />

      <EducationSection />

      <div className="section-divider" />

      <ContactSection />

      <Footer />
    </main>
  );
}
