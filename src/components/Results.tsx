"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const results = [
  { num: "3–4X", label: "Consistent ROAS across accounts" },
  { num: "10K+", label: "SKUs managed in single account" },
  { num: "9", label: "International markets scaled" },
  { num: "20%↑", label: "User engagement growth" },
];

export default function Results() {
  const ref = useScrollAnimation();

  return (
    <section
      id="results"
      style={{ padding: "100px 40px", background: "var(--bg)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="section-label">Numbers That Matter</div>
        <h2
          style={{
            fontFamily: "var(--font-space-grotesk), sans-serif",
            fontSize: "clamp(2rem, 3vw, 2.8rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
            marginBottom: 16,
          }}
        >
          Proven Results
        </h2>
        <p style={{ color: "var(--muted)", fontSize: "1.05rem", maxWidth: 560, lineHeight: 1.7 }}>
          Real metrics from real campaigns. Data-driven decisions that move the needle.
        </p>

        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 20,
            marginTop: 60,
          }}
          className="results-grid"
        >
          {results.map((r, i) => (
            <div
              key={i}
              className="fade-up"
              style={{
                background: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(16,185,129,0.03) 100%)",
                border: "1px solid rgba(16,185,129,0.15)",
                borderRadius: 16,
                padding: "36px 24px",
                textAlign: "center",
                transition: "all 0.3s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.borderColor = "rgba(16,185,129,0.3)";
                e.currentTarget.style.boxShadow = "0 20px 50px rgba(16,185,129,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(16,185,129,0.15)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-space-grotesk), sans-serif",
                  fontSize: "3rem",
                  fontWeight: 900,
                  color: "var(--accent)",
                  lineHeight: 1,
                  marginBottom: 8,
                }}
              >
                {r.num}
              </div>
              <div style={{ color: "var(--muted)", fontSize: "0.875rem", fontWeight: 500 }}>
                {r.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .results-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
}
