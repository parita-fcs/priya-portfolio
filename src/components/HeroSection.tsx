"use client";

import { useState, useEffect } from "react";

const roles = [
  "Flutter Developer",
  "Mobile App Developer",
  "UI/UX Enthusiast",
  "Dart Programmer",
  "Cross-Platform Developer",
];

export default function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const role = roles[currentRole];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && charIndex <= role.length) {
      timeout = setTimeout(() => {
        setDisplayText(role.substring(0, charIndex));
        setCharIndex((prev) => prev + 1);
      }, 80);
    } else if (isDeleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setDisplayText(role.substring(0, charIndex));
        setCharIndex((prev) => prev - 1);
      }, 40);
    } else if (!isDeleting && charIndex > role.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex < 0) {
      setIsDeleting(false);
      setCurrentRole((prev) => (prev + 1) % roles.length);
      setCharIndex(0);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, currentRole]);

  return (
    <section id="hero" className="hero-section bg-grid">
      {/* Ambient blobs */}
      <div className="hero-blob-1" />
      <div className="hero-blob-2" />
      <div className="hero-blob-3" />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            justifyContent: "center",
            maxWidth: "800px",
            margin: "0 auto",
          }}
          className="hero-grid"
        >
          {/* Left Content */}
            {/* Subtle role indicator - no badge text */}
            <div
              className="animate-fadeInUp"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                marginBottom: "24px",
              }}
            >
              {["#7c3aed", "#ec4899", "#06b6d4"].map((c, i) => (
                <span
                  key={i}
                  style={{
                    width: i === 1 ? "28px" : "10px",
                    height: "4px",
                    background: c,
                    borderRadius: "2px",
                    display: "inline-block",
                    transition: "width 0.3s ease",
                  }}
                />
              ))}
            </div>

            {/* Name */}
            <h1
              className="animate-fadeInUp delay-100"
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                marginBottom: "12px",
                textAlign: "center",
              }}
            >
              Hi, I&apos;m <span className="gradient-text">Priya Patel</span>
            </h1>

            {/* Typewriter */}
            <div
              className="animate-fadeInUp delay-200"
              style={{
                fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)",
                fontWeight: 600,
                color: "var(--text-secondary)",
                marginBottom: "24px",
                minHeight: "2em",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <span style={{ color: "#a78bfa" }}>✦</span>
              <span>{displayText}</span>
              <span className="typewriter-cursor" />
            </div>

            {/* Summary */}
            <p
              className="animate-fadeInUp delay-300"
              style={{
                fontSize: "16px",
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                maxWidth: "600px",
                margin: "0 auto 40px",
                textAlign: "center",
              }}
            >
              Passionate Flutter developer crafting beautiful, high-performance
              cross-platform mobile applications. I transform ideas into
              seamless user experiences with clean code and pixel-perfect
              designs.
            </p>

            {/* CTA Buttons */}
            <div
              className="animate-fadeInUp delay-400"
              style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}
            >
              <a href="#projects" className="btn-primary">
                <span>🚀 View My Work</span>
              </a>
              <a href="#contact" className="btn-secondary">
                📬 Get In Touch
              </a>
            </div>

            {/* Social Links */}
            <div
              className="animate-fadeInUp delay-500"
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "40px",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontSize: "13px",
                  color: "var(--text-muted)",
                  marginRight: "4px",
                }}
              >
                Connect:
              </span>
              {[
                {
                  icon: "in",
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                  emoji: "💼",
                },
              ].map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  className="social-link"
                  aria-label={social.label}
                  title={social.label}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  <span style={{ fontSize: "16px" }}>{social.emoji}</span>
                </a>
              ))}
            </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          animation: "fadeIn 1s 1.5s ease forwards",
          opacity: 0,
        }}
      >
        <span
          style={{
            fontSize: "11px",
            color: "var(--text-muted)",
            letterSpacing: "0.1em",
          }}
        >
          SCROLL DOWN
        </span>
        <div
          style={{
            width: "24px",
            height: "40px",
            border: "2px solid rgba(124,58,237,0.4)",
            borderRadius: "12px",
            display: "flex",
            justifyContent: "center",
            paddingTop: "6px",
          }}
        >
          <div
            style={{
              width: "4px",
              height: "8px",
              background: "#7c3aed",
              borderRadius: "2px",
              animation: "scrollDot 1.5s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        @keyframes scrollDot {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(12px);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
