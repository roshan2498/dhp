"use client";

import { useEffect, useRef } from "react";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>(".reveal") ?? [];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: "140px 48px",
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Large ghost text */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: -60,
          right: -20,
          fontFamily: "var(--font-serif), serif",
          fontSize: "clamp(160px, 22vw, 300px)",
          lineHeight: 1,
          color: "transparent",
          WebkitTextStroke: "1px rgba(200,241,53,0.05)",
          userSelect: "none",
          pointerEvents: "none",
          letterSpacing: "-0.04em",
        }}
      >
        hire
      </div>

      <div style={{ maxWidth: 1300, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="reveal">
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.7rem", color: "var(--accent)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 16 }}>
            — Work With Me
          </div>
          <h2
            style={{
              fontFamily: "var(--font-serif), serif",
              fontSize: "clamp(3rem, 8vw, 8rem)",
              lineHeight: 0.92,
              letterSpacing: "-0.03em",
              marginBottom: 60,
            }}
          >
            Let&apos;s build
            <br />
            <span style={{ color: "var(--accent)" }}>something.</span>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }} className="contact-grid">
          <div className="reveal">
            <p style={{ color: "var(--muted)", fontSize: "1rem", lineHeight: 1.75, marginBottom: 40, maxWidth: 420 }}>
              Whether you&apos;re a D2C startup or an established brand looking to boost ROAS, optimize your Shopify store, or build a full-funnel growth strategy — let&apos;s talk.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <a
                href="mailto:dishahedau333@gmail.com"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.85rem",
                  color: "var(--text)",
                  textDecoration: "none",
                  letterSpacing: "0.02em",
                  transition: "color 0.2s",
                }}
                className="underline-hover"
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
              >
                <span style={{ color: "var(--accent)", fontSize: "0.65rem" }}>◆</span>
                dishahedau333@gmail.com
              </a>
              <a
                href="tel:+917888005160"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.85rem",
                  color: "var(--text)",
                  textDecoration: "none",
                  letterSpacing: "0.02em",
                  transition: "color 0.2s",
                }}
                className="underline-hover"
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
              >
                <span style={{ color: "var(--accent)", fontSize: "0.65rem" }}>◆</span>
                +91 78880 05160
              </a>
              <a
                href="https://www.linkedin.com/in/disha-hedau-240b001a1/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.85rem",
                  color: "var(--text)",
                  textDecoration: "none",
                  letterSpacing: "0.02em",
                  transition: "color 0.2s",
                }}
                className="underline-hover"
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
              >
                <span style={{ color: "var(--accent)", fontSize: "0.65rem" }}>◆</span>
                linkedin.com/in/disha-hedau ↗
              </a>
            </div>
          </div>

          <div className="reveal">
            <a
              href="mailto:dishahedau333@gmail.com"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
                background: "var(--accent)",
                color: "#000",
                padding: "32px 40px",
                borderRadius: 6,
                textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 16px 48px rgba(200,241,53,0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div>
                <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.6, marginBottom: 6 }}>
                  Start a project
                </div>
                <div style={{ fontFamily: "var(--font-serif), serif", fontSize: "1.8rem", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
                  Send me a brief
                </div>
              </div>
              <span style={{ fontSize: "2.5rem", lineHeight: 1 }}>→</span>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; } }
      `}</style>
    </section>
  );
}
