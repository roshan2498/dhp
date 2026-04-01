"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function Hero() {
  const bigNumRef = useRef<HTMLSpanElement>(null);

  // Animate the big "4" counter on load
  useEffect(() => {
    const el = bigNumRef.current;
    if (!el) return;
    const duration = 1200;
    const start = performance.now();
    const target = 4;
    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el!.textContent = String(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else el!.textContent = String(target);
    }
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "0 48px 64px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top-right availability badge */}
      <div
        style={{
          position: "absolute",
          top: 96,
          right: 48,
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.72rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--accent)",
          zIndex: 10,
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            background: "var(--accent)",
            borderRadius: "50%",
          }}
          className="pulse-live"
        />
        Available for hire
      </div>

      {/* Giant background ROAS number */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          right: -20,
          bottom: 40,
          fontFamily: "var(--font-serif), serif",
          fontSize: "clamp(260px, 35vw, 480px)",
          lineHeight: 0.85,
          color: "transparent",
          WebkitTextStroke: "1px rgba(200,241,53,0.08)",
          userSelect: "none",
          pointerEvents: "none",
          zIndex: 0,
          letterSpacing: "-0.04em",
        }}
      >
        4X
      </div>

      {/* Main content */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1300, width: "100%" }}>
        {/* Top line */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 40,
              height: 1,
              background: "var(--muted)",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.75rem",
              color: "var(--muted)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Growth &amp; Performance Marketing
          </span>
        </div>

        {/* Giant name */}
        <h1
          style={{
            fontFamily: "var(--font-serif), serif",
            fontSize: "clamp(4rem, 10vw, 10rem)",
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            color: "var(--text)",
            marginBottom: 40,
            maxWidth: 900,
          }}
        >
          Disha
          <br />
          <span style={{ color: "var(--accent)" }}>Hedau</span>
        </h1>

        {/* Bottom row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 40,
            alignItems: "flex-end",
          }}
          className="hero-bottom"
        >
          <p
            style={{
              color: "var(--muted)",
              fontSize: "1.05rem",
              lineHeight: 1.7,
              maxWidth: 500,
            }}
          >
            I help D2C and e-commerce brands{" "}
            <span style={{ color: "var(--text)" }}>scale profitably</span> —
            paid media, Shopify, SEO, creative production, and CRM. Based in
            Mumbai.
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 16,
            }}
          >
            {/* Big stat */}
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "clamp(3rem, 6vw, 5rem)",
                  fontWeight: 500,
                  color: "var(--accent)",
                  lineHeight: 1,
                }}
              >
                <span ref={bigNumRef}>0</span>
                <span>–4</span>
                <span style={{ fontSize: "0.5em", marginLeft: 4 }}>×</span>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.72rem",
                  color: "var(--muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginTop: 4,
                }}
              >
                Consistent ROAS
              </div>
            </div>

            <Link
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.8rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#000",
                background: "var(--accent)",
                padding: "14px 28px",
                borderRadius: 4,
                textDecoration: "none",
                fontWeight: 600,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(200,241,53,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Start a project
              <span style={{ fontSize: "1.1em" }}>→</span>
            </Link>
          </div>
        </div>

        {/* Metrics strip */}
        <div
          style={{
            display: "flex",
            gap: 48,
            marginTop: 64,
            paddingTop: 32,
            borderTop: "1px solid var(--border)",
            flexWrap: "wrap",
          }}
        >
          {[
            { n: "4+", label: "Years" },
            { n: "10K+", label: "SKUs Managed" },
            { n: "9", label: "Markets" },
            { n: "20%↑", label: "Engagement Uplift" },
          ].map((s) => (
            <div key={s.label}>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "1.6rem",
                  fontWeight: 500,
                  color: "var(--text)",
                  lineHeight: 1,
                }}
              >
                {s.n}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.7rem",
                  color: "var(--muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginTop: 4,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-bottom { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
