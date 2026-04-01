"use client";

import { useState, useEffect, useRef } from "react";

const jobs = [
  {
    title: "Performance Marketer",
    company: "WHP Jewellers",
    period: "Sep 2024 – Present",
    location: "Mumbai",
    type: "Full-time",
    bullets: [
      "Owned end-to-end performance marketing across Meta and Google Ads, driving revenue, store visits, and lead generation through structured scaling strategies",
      "Leveraged Shopify and GA4 to track KPIs (ROAS, CPA, CTR, AOV) and build performance dashboards",
      "Planned full-funnel paid campaigns with audience segmentation, A/B testing, and budget allocation",
      "Led performance-focused creative strategy — planned ad shoots (video & photos), developed high-converting scripts and hooks",
      "Deployed WhatsApp and email automation flows for cart recovery, re-engagement, and post-purchase CRM",
      "Built pre-order SOPs with lead nurture frameworks; designed post-order workflows reducing RTO measurably",
    ],
  },
  {
    title: "Digital Marketing Executive",
    company: "Ashish Life Science Pvt. Ltd.",
    period: "Aug 2023 – Aug 2024",
    location: "Mumbai",
    type: "Full-time",
    bullets: [
      "Managed paid media and digital presence across 9 international markets; executed Meta & LinkedIn campaigns optimized for multi-country ROI",
      "Launched WhatsApp campaigns across 4 countries; enhanced mobile app engagement via push notifications and UX improvements",
    ],
  },
  {
    title: "Digital Marketing Executive & Product Specialist",
    company: "Ingenio Technologies Pvt. Ltd.",
    period: "Jan 2022 – Mar 2023",
    location: "Mumbai",
    type: "Full-time",
    bullets: [
      "Executed social media and paid media strategies for multiple clients; grew user engagement by 20% through performance-driven content",
      "Conducted competitor analysis to identify growth opportunities; managed affiliate partners and agency coordination",
    ],
  },
];

export default function Experience() {
  const [open, setOpen] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll<HTMLElement>(".reveal") ?? [];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.06 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{ padding: "120px 48px", background: "var(--bg2)" }}
    >
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <div
          className="reveal"
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 80, flexWrap: "wrap", gap: 20 }}
        >
          <div>
            <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.7rem", color: "var(--accent)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 16 }}>
              — Career
            </div>
            <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: "clamp(2.8rem, 5vw, 5rem)", lineHeight: 0.95, letterSpacing: "-0.02em" }}>
              Experience
            </h2>
          </div>
          <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.75rem", color: "var(--muted)", letterSpacing: "0.06em" }}>
            4+ years · Mumbai, India
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 0 }} className="exp-grid">
          {/* Left — job list */}
          <div style={{ borderRight: "1px solid var(--border)", paddingRight: 48 }}>
            {jobs.map((job, i) => (
              <button
                key={i}
                onClick={() => setOpen(i)}
                className="reveal"
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  background: "none",
                  border: "none",
                  borderBottom: "1px solid var(--border)",
                  padding: "24px 0",
                  cursor: "pointer",
                  position: "relative",
                  paddingLeft: open === i ? 16 : 0,
                  transition: "padding 0.3s",
                }}
              >
                {open === i && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: 2,
                      background: "var(--accent)",
                    }}
                  />
                )}
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.65rem",
                    color: open === i ? "var(--accent)" : "var(--muted)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 6,
                    transition: "color 0.2s",
                  }}
                >
                  {job.period}
                </div>
                <div
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: open === i ? "var(--text)" : "var(--muted)",
                    marginBottom: 2,
                    transition: "color 0.2s",
                  }}
                >
                  {job.title}
                </div>
                <div
                  style={{
                    fontSize: "0.82rem",
                    color: open === i ? "var(--accent)" : "var(--muted)",
                    transition: "color 0.2s",
                  }}
                >
                  {job.company}
                </div>
              </button>
            ))}
          </div>

          {/* Right — detail */}
          <div style={{ paddingLeft: 64 }} className="exp-detail-col">
            <div
              style={{
                borderBottom: "1px solid var(--border)",
                paddingBottom: 28,
                marginBottom: 32,
              }}
            >
              <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.65rem", color: "var(--accent)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                {jobs[open].period} · {jobs[open].location}
              </div>
              <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 6 }}>
                {jobs[open].title}
              </h3>
              <div style={{ color: "var(--accent)", fontSize: "0.9rem", fontWeight: 500 }}>
                {jobs[open].company}
              </div>
            </div>

            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 16 }}>
              {jobs[open].bullets.map((b, j) => (
                <li
                  key={j}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "20px 1fr",
                    gap: 16,
                    color: "var(--muted)",
                    fontSize: "0.9rem",
                    lineHeight: 1.65,
                  }}
                >
                  <span style={{ color: "var(--accent)", marginTop: 3, fontSize: "0.6rem" }}>◆</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .exp-grid { grid-template-columns: 1fr !important; }
          .exp-detail-col { padding-left: 0 !important; padding-top: 40px; border-left: none !important; }
        }
      `}</style>
    </section>
  );
}
