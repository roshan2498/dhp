"use client";

import { useEffect, useRef } from "react";

export default function Statement() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>(".reveal");
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        padding: "140px 48px",
        background: "var(--bg2)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "30%",
          height: 1,
          background: "linear-gradient(90deg, var(--accent), transparent)",
        }}
      />

      <div
        className="reveal"
        style={{ maxWidth: 1300, margin: "0 auto", position: "relative", zIndex: 1 }}
      >
        <blockquote
          style={{
            fontFamily: "var(--font-serif), serif",
            fontSize: "clamp(1.8rem, 4vw, 3.8rem)",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            maxWidth: 900,
            margin: 0,
          }}
        >
          "Equally comfortable in the{" "}
          <span style={{ color: "var(--accent)" }}>campaign manager</span>,
          the{" "}
          <span style={{ color: "var(--accent)" }}>shoot studio</span>, and
          the{" "}
          <span style={{ color: "var(--accent)" }}>ops dashboard</span>."
        </blockquote>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginTop: 48,
          }}
        >
          <div style={{ width: 32, height: 1, background: "var(--muted)" }} />
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.72rem",
              color: "var(--muted)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Disha Hedau — 4+ years D2C &amp; E-commerce
          </span>
        </div>
      </div>
    </section>
  );
}
