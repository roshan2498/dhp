"use client";

import { useEffect, useRef } from "react";

const skillGroups = [
  {
    area: "Paid Media",
    items: ["Meta Ads", "Google Ads", "LinkedIn Ads", "ROAS Optimization", "A/B Testing", "Audience Segmentation", "Budget Scaling"],
  },
  {
    area: "E-commerce & SEO",
    items: ["Shopify", "On-page SEO", "CRO", "Landing Pages", "GA4", "GTM", "SEMrush"],
  },
  {
    area: "Growth & CRM",
    items: ["Email Marketing", "WhatsApp Campaigns", "Lead Nurture", "Retargeting", "Cart Recovery", "Push Notifications"],
  },
  {
    area: "Operations",
    items: ["Pre/Post Order SOPs", "Telecalling", "RTO Reduction", "KPI Dashboards", "Reporting", "Competitor Analysis"],
  },
];

const tools = [
  { label: "Meta", color: "#0080ff" },
  { label: "Google Ads", color: "#ea4335" },
  { label: "GA4", color: "#f97316" },
  { label: "GTM", color: "#3b82f6" },
  { label: "Shopify", color: "#96bf48" },
  { label: "WA Business", color: "#25d366" },
  { label: "SEMrush", color: "#ff642d" },
  { label: "Canva", color: "#7c3aed" },
  { label: "Excel", color: "#217346" },
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>(".reveal") ?? [];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.06 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={ref}
      style={{ padding: "120px 48px", background: "var(--bg)" }}
    >
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: 80 }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.7rem", color: "var(--accent)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 16 }}>
            — Expertise
          </div>
          <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: "clamp(2.8rem, 5vw, 5rem)", lineHeight: 0.95, letterSpacing: "-0.02em" }}>
            Skills
          </h2>
        </div>

        {/* Skill groups as full-width horizontal rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {skillGroups.map((group, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                display: "grid",
                gridTemplateColumns: "220px 1fr",
                gap: 48,
                padding: "32px 0",
                borderTop: "1px solid var(--border)",
                alignItems: "start",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.72rem",
                  color: "var(--muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  paddingTop: 4,
                }}
              >
                {group.area}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {group.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--text)",
                      padding: "6px 16px",
                      border: "1px solid var(--border)",
                      borderRadius: 2,
                      fontWeight: 400,
                      transition: "all 0.2s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--accent)";
                      e.currentTarget.style.color = "var(--accent)";
                      e.currentTarget.style.background = "var(--accent-dim)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.color = "var(--text)";
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--border)" }} />
        </div>

        {/* Tools */}
        <div className="reveal" style={{ marginTop: 80 }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.7rem", color: "var(--muted)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 24 }}>
            Tools &amp; Platforms
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {tools.map((tool) => (
              <div
                key={tool.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 16px",
                  border: "1px solid var(--border)",
                  borderRadius: 2,
                  fontSize: "0.82rem",
                  color: "var(--muted)",
                  fontFamily: "var(--font-mono), monospace",
                  letterSpacing: "0.04em",
                  transition: "all 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-strong)";
                  e.currentTarget.style.color = "var(--text)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.color = "var(--muted)";
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: tool.color, flexShrink: 0 }} />
                {tool.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .reveal > div:first-child { display: none; }
          .reveal { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
