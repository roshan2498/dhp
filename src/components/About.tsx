"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>(".reveal") ?? [];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      style={{ padding: "120px 48px", background: "var(--bg2)", borderTop: "1px solid var(--border)" }}
    >
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: 80 }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.7rem", color: "var(--accent)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 16 }}>
            — About
          </div>
          <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: "clamp(2.8rem, 5vw, 5rem)", lineHeight: 0.95, letterSpacing: "-0.02em" }}>
            The Marketer
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }} className="about-grid">
          {/* Left */}
          <div className="reveal">
            <p style={{ color: "var(--text)", fontSize: "1.15rem", lineHeight: 1.8, marginBottom: 24 }}>
              Growth-focused performance marketing specialist with{" "}
              <span style={{ color: "var(--accent)" }}>4+ years</span> driving D2C and e-commerce revenue across the full stack.
            </p>
            <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: 24 }}>
              My edge is breadth with depth — I move fluidly between campaign manager, shoot studio, and ops dashboard. Whether it&apos;s scaling a Meta campaign for a jewellery brand, directing a video ad, or cutting return rates with tighter post-order SOPs, I own the outcome end-to-end.
            </p>
            <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.8 }}>
              Currently open to freelance and consulting engagements with D2C brands looking to grow profitably.
            </p>

            <div style={{ marginTop: 40, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "var(--accent)",
                  color: "#000",
                  padding: "13px 26px",
                  borderRadius: 4,
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.75rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 28px rgba(200,241,53,0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                Hire me →
              </Link>
              <a
                href="https://www.linkedin.com/in/disha-hedau-240b001a1/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  border: "1px solid var(--border-strong)",
                  color: "var(--muted)",
                  padding: "13px 26px",
                  borderRadius: 4,
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.75rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-strong)";
                  e.currentTarget.style.color = "var(--muted)";
                }}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Right — info panel */}
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              { label: "Location", value: "Mumbai, India" },
              { label: "Email", value: "dishahedau333@gmail.com", href: "mailto:dishahedau333@gmail.com" },
              { label: "Phone", value: "+91 7888005160", href: "tel:+917888005160" },
              { label: "Education", value: "MBA · B.Com IT" },
              { label: "Availability", value: "Open to freelance", accent: true },
            ].map((row, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "140px 1fr",
                  gap: 24,
                  padding: "20px 0",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.7rem", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", paddingTop: 2 }}>
                  {row.label}
                </span>
                {row.href ? (
                  <a
                    href={row.href}
                    style={{
                      fontSize: "0.95rem",
                      color: row.accent ? "var(--accent)" : "var(--text)",
                      textDecoration: "none",
                    }}
                    className="underline-hover"
                  >
                    {row.value}
                  </a>
                ) : (
                  <span style={{ fontSize: "0.95rem", color: row.accent ? "var(--accent)" : "var(--text)" }}>
                    {row.value}
                  </span>
                )}
              </div>
            ))}

            {/* Education detail */}
            <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { deg: "MBA", school: "Guru Nanak Institution Technical Campus", year: "2019–2021" },
                { deg: "B.Com IT", school: "Dhanwate National College, Nagpur", year: "2016–2019" },
              ].map((e) => (
                <div
                  key={e.deg}
                  style={{
                    border: "1px solid var(--border)",
                    borderRadius: 4,
                    padding: "16px 20px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <div>
                    <div style={{ fontSize: "0.875rem", fontWeight: 600, marginBottom: 2 }}>{e.deg}</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>{e.school}</div>
                  </div>
                  <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.7rem", color: "var(--muted)", whiteSpace: "nowrap" }}>
                    {e.year}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; } }
      `}</style>
    </section>
  );
}
