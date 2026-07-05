"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create mailto link
    const mailtoLink = `mailto:priyapatel@gmail.com?subject=${encodeURIComponent(
      formData.subject || "Portfolio Inquiry"
    )}&body=${encodeURIComponent(
      `Hi Priya,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.open(mailtoLink);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: "📧",
      label: "Email",
      value: "priyapatel@gmail.com",
      href: "mailto:priyapatel@gmail.com",
      color: "#7c3aed",
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "linkedin.com/in/priyapatel",
      href: "https://linkedin.com",
      color: "#0077b5",
    },
    {
      icon: "🐙",
      label: "GitHub",
      value: "github.com/priyapatel",
      href: "https://github.com",
      color: "#6e40c9",
    },
    {
      icon: "📍",
      label: "Location",
      value: "Ahmedabad, Gujarat, India",
      href: null,
      color: "#ec4899",
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div className="section-tag">📬 Get In Touch</div>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Work Together</span>
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            I&apos;m currently open to new opportunities. Whether you have a
            project idea, a job offer, or just want to connect — I&apos;d love
            to hear from you!
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: "48px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left — Contact Info */}
          <div>
            <div
              style={{
                padding: "36px",
                background:
                  "linear-gradient(135deg, rgba(124,58,237,0.08) 0%, rgba(236,72,153,0.05) 100%)",
                border: "1px solid rgba(124,58,237,0.2)",
                borderRadius: "24px",
                marginBottom: "24px",
              }}
            >
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>👋</div>
              <h3
                style={{
                  fontFamily: "var(--font-outfit)",
                  fontSize: "22px",
                  fontWeight: 800,
                  marginBottom: "12px",
                }}
              >
                Say Hello!
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                I typically respond within 24 hours. Let&apos;s discuss your
                project and see how I can help bring your mobile app idea to
                life.
              </p>

              {/* Availability Badge */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "20px",
                  padding: "12px 16px",
                  background: "rgba(34,197,94,0.08)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  borderRadius: "12px",
                }}
              >
                <span
                  style={{
                    width: "10px",
                    height: "10px",
                    background: "#22c55e",
                    borderRadius: "50%",
                    display: "inline-block",
                    animation: "pulse 2s ease-in-out infinite",
                  }}
                />
                <span style={{ fontSize: "13px", color: "#86efac", fontWeight: 600 }}>
                  Available for freelance & full-time roles
                </span>
              </div>
            </div>

            {/* Contact Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "16px 20px",
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "14px",
                    transition: "all 0.3s ease",
                    cursor: info.href ? "pointer" : "default",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      background: `${info.color}15`,
                      border: `1px solid ${info.color}30`,
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      flexShrink: 0,
                    }}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "var(--text-muted)",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: "2px",
                      }}
                    >
                      {info.label}
                    </div>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        style={{
                          fontSize: "14px",
                          fontWeight: 600,
                          color: info.color,
                          textDecoration: "none",
                        }}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>
                        {info.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Contact Form */}
          <div
            className="glass-card"
            style={{ padding: "40px" }}
          >
            <h3
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "22px",
                fontWeight: 800,
                marginBottom: "8px",
              }}
            >
              Send a Message
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-muted)",
                marginBottom: "32px",
              }}
            >
              Fill out the form and I&apos;ll get back to you shortly.
            </p>

            {submitted ? (
              <div
                style={{
                  padding: "40px",
                  textAlign: "center",
                  background: "rgba(34,197,94,0.08)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  borderRadius: "16px",
                }}
              >
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>✅</div>
                <h4
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#86efac",
                    marginBottom: "8px",
                  }}
                >
                  Message Sent!
                </h4>
                <p style={{ fontSize: "14px", color: "var(--text-muted)" }}>
                  Your email client has been opened. I&apos;ll respond soon!
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "20px" }}
                id="contact-form"
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "16px",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: "8px",
                      }}
                      htmlFor="contact-name"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="contact-input"
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: "8px",
                      }}
                      htmlFor="contact-email"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@company.com"
                      className="contact-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: "8px",
                    }}
                    htmlFor="contact-subject"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Flutter Project Inquiry"
                    className="contact-input"
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: "8px",
                    }}
                    htmlFor="contact-message"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about your project or opportunity..."
                    rows={5}
                    className="contact-input"
                    style={{ resize: "vertical", minHeight: "120px" }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: "100%", justifyContent: "center" }}
                  id="contact-submit-btn"
                >
                  <span>📨 Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
