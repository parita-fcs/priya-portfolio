"use client";

import { useState } from "react";
import Image from "next/image";

const blinkitScreenshots = [
  { src: "/projects/blinkit/screen1.png", alt: "Blinkit Clone - Home with Exclusive Offers" },
  { src: "/projects/blinkit/screen2.png", alt: "Blinkit Clone - My Cart" },
  { src: "/projects/blinkit/screen3.png", alt: "Blinkit Clone - Checkout" },
  { src: "/projects/blinkit/screen4.png", alt: "Blinkit Clone - Account Profile" },
  { src: "/projects/blinkit/screen5.png", alt: "Blinkit Clone - Product Detail" },
];

const casadamiScreenshots = [
  { src: "/projects/casadami/screen1.png", alt: "Casa Dami - Chat Messaging" },
  { src: "/projects/casadami/screen2.png", alt: "Casa Dami - Transfers Booking" },
  { src: "/projects/casadami/screen3.png", alt: "Casa Dami - Block a Slot" },
  { src: "/projects/casadami/screen4.png", alt: "Casa Dami - My Transfers" },
  { src: "/projects/casadami/screen5.png", alt: "Casa Dami - Home Dashboard" },
];

const triviaScreenshots = [
  { src: "/projects/trivia/screen1.png", alt: "Gameday Bites - Challenge Friend popup" },
  { src: "/projects/trivia/screen2.png", alt: "Gameday Bites - Dashboard & Quiz options" },
  { src: "/projects/trivia/screen3.png", alt: "Gameday Bites - Profile & Quiz stats" },
];

const projects = [
  {
    id: "trivia",
    title: "Gameday Bites — Gamified Quiz App",
    tagline: "Engaging sports trivia application with real-time stats and social challenge matching",
    description: `A gamified Flutter mobile application designed to test and track knowledge with daily sports trivia. 
    It features competitive leaderboards, dynamic stats visualization, and a social challenge system 
    that allows players to share custom links and play against their friends.`,
    businessProblem:
      "Gamifying trivia content to create habit-forming user engagement. Digitized tracking for correct answers percentage and quiz stats encourages regular interactive learning.",
    keyFeatures: [
      "🔥 Interactive daily trivia topics feed (e.g. Ice Hockey Mix)",
      "📊 User profile with complete Gameday Bites Stats tracking (e.g. Correct Answer %, Question Count)",
      "🤝 Social 'Challenge a Friend' system with sharing link generator",
      "🏆 Real-time leaderboard and competitive scoring",
      "⚡ High-performance UI rendering and custom micro-animations",
    ],
    techStack: ["Flutter", "Dart", "Firebase", "Provider", "REST API"],
    challenges:
      "Managing reactive user profile states and real-time stats computation efficiently. Solved using Provider-based state propagation.",
    role: "Flutter Developer — Core UI development, state management, and Firebase integration",
    screenshots: triviaScreenshots,
    color: "#0ea5e9",
    accentColor: "#38bdf8",
    category: "Gamification App",
    categoryEmoji: "🏆",
  },
  {
    id: "casadami",
    title: "Casa Dami — Premium Club Experience App",
    tagline: "An exclusive members-only club app with dining reservations & transfers",
    description: `Casa Dami is a luxury Flutter application built for a premium private club experience. 
    Members can book transfers, reserve dining slots, explore upcoming curated events, 
    chat with the club, and manage their VIP memberships — all within an elegant, 
    warm-toned mobile interface.`,
    businessProblem:
      "High-end private clubs need a seamless digital concierge. Casa Dami digitizes the entire guest experience — from transfer booking to table reservations — in a single premium app.",
    keyFeatures: [
      "🏠 Home dashboard with upcoming events and quick-access menu",
      "🚗 Transfers module — book rides with date, time & guest count",
      "🍽️ Slot booking for dining experiences (Casadami, Golden Hour, Dinner, Brunch)",
      "🔒 VIP Member selection with profile detail and contact info",
      "💬 In-app chat with real-time messaging interface",
      "📋 My Transfers screen with Upcoming & Expired tabs",
      "✅ Transfer status tracking (Accepted / Pending)",
      "🗓️ Calendar date picker for reservations",
    ],
    techStack: ["Flutter", "Dart", "Firebase", "Provider", "REST API", "Figma"],
    challenges:
      "Achieving a luxury, warm aesthetic (cream/maroon palette) while keeping navigation intuitive. Solved with custom theming and consistent design tokens throughout.",
    role: "Flutter Developer — UI/UX implementation & Firebase integration",
    screenshots: casadamiScreenshots,
    color: "#8b2020",
    accentColor: "#c0392b",
    category: "Luxury Club App",
    categoryEmoji: "🏛️",
  },
  {
    id: "blinkit",
    title: "Blinkit Clone — Grocery Delivery App",
    tagline: "Full-featured grocery delivery app with real-time cart management",
    description: `A comprehensive Flutter clone of Blinkit (formerly Grofers), India's leading quick-commerce
    grocery delivery platform. This project demonstrates advanced Flutter UI development, state management,
    and end-to-end e-commerce functionality.`,
    businessProblem:
      "Modern consumers need instant grocery delivery with a seamless shopping experience. This project replicates the full end-to-end grocery delivery flow — browse, add to cart, checkout — within a polished mobile UI.",
    keyFeatures: [
      "🏠 Home feed with Exclusive Offers, Best Selling & Groceries sections",
      "🛒 Dynamic cart with quantity controls (add/remove items)",
      "📦 Product detail page with nutrition info and ratings",
      "💳 Checkout flow with delivery method, payment & promo code",
      "👤 User profile with orders, address & payment management",
      "🔍 Explore/search functionality for products",
      "❤️ Favourites system for quick re-ordering",
      "📱 Pixel-perfect UI matching Blinkit's design language",
    ],
    techStack: ["Flutter", "Dart", "Provider", "Firebase", "REST API", "Material Design"],
    challenges:
      "Achieving the native feel of Blinkit's UI while maintaining high performance with large product lists. Solved using efficient list virtualization and optimized image loading.",
    role: "Full-stack Flutter Developer",
    screenshots: blinkitScreenshots,
    color: "#22c55e",
    accentColor: "#16a34a",
    category: "E-Commerce Mobile App",
    categoryEmoji: "🛒",
  },
];

function PhoneSlider({
  screenshots,
  accentColor,
}: {
  screenshots: typeof blinkitScreenshots;
  accentColor: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => setActiveIdx((i) => (i - 1 + screenshots.length) % screenshots.length);
  const next = () => setActiveIdx((i) => (i + 1) % screenshots.length);

  const getVisible = () => {
    const len = screenshots.length;
    return [
      screenshots[(activeIdx - 1 + len) % len],
      screenshots[activeIdx],
      screenshots[(activeIdx + 1) % len],
    ];
  };

  const visible = getVisible();

  return (
    <div
      style={{
        position: "relative",
        padding: "40px 20px",
        background: "linear-gradient(135deg, #0a0a1a 0%, #1a0826 40%, #0a1a28 100%)",
        borderRadius: "20px 20px 0 0",
        overflow: "hidden",
        minHeight: "440px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: `radial-gradient(circle, ${accentColor}20 0%, transparent 70%)`,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />

      {/* Phone mockups */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {visible.map((screen, i) => {
          const isCenter = i === 1;
          return (
            <div
              key={screen.src + i}
              onClick={() => {
                if (i === 0) prev();
                if (i === 2) next();
              }}
              className={`phone-frame-slider ${isCenter ? "center-phone" : "side-phone"}`}
              style={{
                position: "relative",
                borderRadius: "24px",
                border: isCenter
                  ? `2px solid ${accentColor}80`
                  : "2px solid rgba(255,255,255,0.08)",
                overflow: "hidden",
                boxShadow: isCenter
                  ? `0 30px 80px ${accentColor}40, 0 0 0 1px ${accentColor}20`
                  : "0 15px 40px rgba(0,0,0,0.5)",
                transform: isCenter
                  ? "scale(1)"
                  : i === 0
                  ? "perspective(800px) rotateY(10deg) scale(0.9)"
                  : "perspective(800px) rotateY(-10deg) scale(0.9)",
                opacity: isCenter ? 1 : 0.65,
                transition: "all 0.4s ease",
                cursor: isCenter ? "default" : "pointer",
                zIndex: isCenter ? 10 : 1,
                flexShrink: 0,
                background: "#1a1a2e",
              }}
            >
              <Image
                src={screen.src}
                alt={screen.alt}
                fill
                style={{ objectFit: "cover", objectPosition: "top" }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, #1a1a2e, #1a1a2e)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: "8px",
                  zIndex: -1,
                }}
              >
                <span style={{ fontSize: "32px" }}>📱</span>
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", textAlign: "center", padding: "0 8px" }}>
                  {screen.alt.split(" - ")[1]}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation buttons */}
      <button
        onClick={prev}
        className="slider-nav-btn"
        style={{ left: "16px", background: `${accentColor}99` }}
        aria-label="Previous screenshot"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="slider-nav-btn"
        style={{ right: "16px", background: `${accentColor}99` }}
        aria-label="Next screenshot"
      >
        ›
      </button>

      {/* Dot indicators */}
      <div
        style={{
          position: "absolute",
          bottom: "16px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "8px",
        }}
      >
        {screenshots.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIdx(i)}
            style={{
              width: i === activeIdx ? "24px" : "8px",
              height: "8px",
              borderRadius: "4px",
              background: i === activeIdx ? accentColor : "rgba(255,255,255,0.2)",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s ease",
              padding: 0,
            }}
            aria-label={`Screenshot ${i + 1}`}
          />
        ))}
      </div>

      <style jsx>{`
        .phone-frame-slider {
          width: 130px;
          height: 280px;
        }
        .phone-frame-slider.center-phone {
          width: 170px;
          height: 360px;
        }
        @media (max-width: 500px) {
          .phone-frame-slider.side-phone {
            display: none !important;
          }
          .phone-frame-slider.center-phone {
            width: 220px !important;
            height: 460px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div className="section-tag">🚀 Featured Projects</div>
          <h2 className="section-title">
            Things I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Real-world Flutter applications built with attention to detail,
            performance, and exceptional user experience.
          </p>
        </div>

        {/* Projects */}
        {projects.map((project, projectIdx) => (
          <div key={project.id} style={{ marginBottom: "80px" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: projectIdx % 2 === 0 ? "1fr 1.1fr" : "1.1fr 1fr",
                gap: "0",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "28px",
                overflow: "hidden",
              }}
              className="project-layout"
            >
              {/* Left — Info (always first on mobile, swap on desktop) */}
              <div
                style={{
                  padding: "48px 40px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  order: projectIdx % 2 === 0 ? 0 : 1,
                }}
                className="project-info-panel"
              >
                <div>
                  {/* Category tag */}
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "6px 14px",
                      background: `${project.color}15`,
                      border: `1px solid ${project.color}30`,
                      borderRadius: "100px",
                      marginBottom: "20px",
                    }}
                  >
                    <span style={{ fontSize: "14px" }}>{project.categoryEmoji}</span>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        color: project.color,
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                      }}
                    >
                      {project.category}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-outfit)",
                      fontSize: "clamp(1.4rem, 2.2vw, 1.9rem)",
                      fontWeight: 900,
                      lineHeight: 1.2,
                      marginBottom: "10px",
                      color: "var(--text-primary)",
                    }}
                  >
                    {project.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "14px",
                      color: project.color,
                      fontWeight: 600,
                      marginBottom: "16px",
                    }}
                  >
                    {project.tagline}
                  </p>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "var(--text-secondary)",
                      lineHeight: 1.7,
                      marginBottom: "20px",
                    }}
                  >
                    {project.description}
                  </p>

                  {/* Business Problem */}
                  <div
                    style={{
                      padding: "14px 16px",
                      background: "rgba(255,255,255,0.02)",
                      borderLeft: `3px solid ${project.color}`,
                      borderRadius: "0 10px 10px 0",
                      marginBottom: "20px",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "13px",
                        color: "var(--text-secondary)",
                        lineHeight: 1.6,
                        fontStyle: "italic",
                      }}
                    >
                      💡 {project.businessProblem}
                    </p>
                  </div>

                  {/* Key Features */}
                  <h4
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: "10px",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    Key Features
                  </h4>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "7px",
                      marginBottom: "24px",
                    }}
                  >
                    {project.keyFeatures.map((feat, i) => (
                      <li
                        key={i}
                        style={{
                          fontSize: "13px",
                          color: "var(--text-secondary)",
                          lineHeight: 1.5,
                        }}
                      >
                        {feat}
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}
                  >
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="tech-tag"
                        style={{
                          borderColor: `${project.color}30`,
                          color: project.color,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* My Role */}
                  <div
                    style={{
                      padding: "10px 14px",
                      background: "rgba(255,255,255,0.02)",
                      borderRadius: "10px",
                      border: "1px solid rgba(255,255,255,0.05)",
                      marginBottom: "24px",
                      fontSize: "13px",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>My Role: </span>
                    {project.role}
                  </div>
                </div>
              </div>

              {/* Right — Screenshot Slider */}
              <div style={{ order: projectIdx % 2 === 0 ? 1 : 0 }} className="project-slider-panel">
                <PhoneSlider
                  screenshots={project.screenshots}
                  accentColor={project.accentColor}
                />
                {/* Bottom info strip */}
                <div
                  style={{
                    padding: "18px 24px",
                    background: "rgba(0,0,0,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "10px",
                  }}
                >
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    🎯 {project.challenges.substring(0, 55)}...
                  </span>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <span
                      style={{
                        padding: "4px 12px",
                        background: "rgba(34,197,94,0.1)",
                        border: "1px solid rgba(34,197,94,0.2)",
                        borderRadius: "100px",
                        fontSize: "11px",
                        color: "#86efac",
                        fontWeight: 600,
                      }}
                    >
                      ✅ Completed
                    </span>
                    <span
                      style={{
                        padding: "4px 12px",
                        background: `${project.color}15`,
                        border: `1px solid ${project.color}25`,
                        borderRadius: "100px",
                        fontSize: "11px",
                        color: project.color,
                        fontWeight: 600,
                      }}
                    >
                      Flutter
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* More Projects Coming Soon */}
        <div
          style={{
            textAlign: "center",
            padding: "60px 40px",
            background: "rgba(255,255,255,0.02)",
            border: "1px dashed rgba(124,58,237,0.2)",
            borderRadius: "24px",
          }}
        >
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>🚀</div>
          <h3
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "22px",
              fontWeight: 800,
              marginBottom: "8px",
            }}
          >
            More Projects Coming Soon
          </h3>
          <p style={{ fontSize: "14px", color: "var(--text-muted)" }}>
            Additional projects will be added shortly. Stay tuned!
          </p>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .project-layout {
            grid-template-columns: 1fr !important;
          }
          .project-info-panel {
            order: 1 !important;
          }
          .project-slider-panel {
            order: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
