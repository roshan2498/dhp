"use client";

import { useState, useEffect, useRef } from "react";

const services = [
  {
    num: "01",
    title: "Performance Marketing",
    desc: "Full-funnel paid campaigns on Meta and Google Ads. Audience segmentation, A/B testing, budget scaling, and continuous ROAS optimization. Consistent 3–4× returns.",
    tags: ["Meta Ads", "Google Ads", "A/B Testing", "ROAS Optimization"],
  },
  {
    num: "02",
    title: "Shopify & E-commerce Growth",
    desc: "End-to-end Shopify management — product listings, landing page optimization, UX improvements, and conversion rate optimization to maximize store revenue.",
    tags: ["Shopify", "CRO", "Landing Pages", "UX"],
  },
  {
    num: "03",
    title: "SEO & Analytics",
    desc: "On-page SEO implementation, keyword mapping, GA4 & GTM setup, and performance dashboards to drive organic growth. Full attribution tracking from click to purchase.",
    tags: ["On-page SEO", "GA4", "GTM", "SEMrush"],
  },
  {
    num: "04",
    title: "Ad Creative Strategy",
    desc: "Performance-focused creative strategy — concept development, video/photo shoot direction, high-converting scripts and hooks aligned with each funnel stage.",
    tags: ["Creative Strategy", "Shoot Direction", "Scripts & Hooks"],
  },
  {
    num: "05",
    title: "CRM & Retention",
    desc: "WhatsApp and email automation flows for cart recovery, post-purchase sequences, and re-engagement campaigns that extend customer LTV.",
    tags: ["WhatsApp Flows", "Email Automation", "Retargeting", "CRM"],
  },
  {
    num: "06",
    title: "D2C Operations",
    desc: "Pre-order and post-order SOP design, telecalling workflows, lead nurture frameworks, and RTO reduction strategies. Measurably cuts return rates.",
    tags: ["SOPs", "RTO Reduction", "Lead Nurture", "Workflows"],
  },
];

export default function Services() {
  const [open, setOpen] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll<HTMLElement>(".reveal") ?? [];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{ padding: "120px 48px", background: "var(--bg)" }}
    >
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        {/* Header */}
        <div
          className="reveal"
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: 80,
            gap: 40,
            flexWrap: "wrap",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.7rem",
                color: "var(--accent)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              — What I Do
            </div>
            <h2
              style={{
                fontFamily: "var(--font-serif), serif",
                fontSize: "clamp(2.8rem, 5vw, 5rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                color: "var(--text)",
              }}
            >
              Services
            </h2>
          </div>
          <p
            style={{
              color: "var(--muted)",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              maxWidth: 380,
            }}
          >
            Full-stack growth marketing — from paid campaigns to Shopify ops. Every lever that drives D2C revenue.
          </p>
        </div>

        {/* Accordion rows */}
        <div>
          {services.map((s, i) => (
            <div key={i} className="service-row reveal">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "28px 0",
                  display: "grid",
                  gridTemplateColumns: "80px 1fr auto",
                  alignItems: "center",
                  gap: 32,
                  textAlign: "left",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.72rem",
                    color: open === i ? "var(--accent)" : "var(--muted)",
                    letterSpacing: "0.1em",
                    transition: "color 0.2s",
                  }}
                >
                  {s.num}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-serif), serif",
                    fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
                    color: open === i ? "var(--accent)" : "var(--text)",
                    letterSpacing: "-0.02em",
                    transition: "color 0.2s",
                  }}
                >
                  {s.title}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "1.2rem",
                    color: open === i ? "var(--accent)" : "var(--muted)",
                    transition: "transform 0.3s, color 0.2s",
                    display: "inline-block",
                    transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
              </button>

              <div className={`service-body${open === i ? " open" : ""}`}>
                <div
                  style={{
                    paddingBottom: 32,
                    paddingLeft: 112,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 40,
                  }}
                  className="service-inner"
                >
                  <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.75 }}>
                    {s.desc}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignContent: "flex-start" }}>
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          border: "1px solid var(--border-strong)",
                          color: "var(--muted)",
                          padding: "4px 12px",
                          borderRadius: 2,
                          fontSize: "0.75rem",
                          fontFamily: "var(--font-mono), monospace",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .service-inner { grid-template-columns: 1fr !important; padding-left: 0 !important; }
          button { grid-template-columns: 48px 1fr auto !important; }
        }
      `}</style>
    </section>
  );
}
