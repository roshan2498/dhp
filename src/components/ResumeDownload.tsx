"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function ResumeDownload() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>(".reveal") ?? [];
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        padding: "0 48px",
        background: "var(--bg2)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        className="reveal"
        style={{
          maxWidth: 1300,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          alignItems: "center",
          gap: 40,
          padding: "52px 0",
        }}
      >
        {/* Left — label + title */}
        <div style={{ display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap" }}>
          <div
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.68rem",
              color: "var(--muted)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            Resume / CV
          </div>
          <div
            style={{
              width: 1,
              height: 32,
              background: "var(--border)",
              flexShrink: 0,
            }}
            className="divider-line"
          />
          <div>
            <div
              style={{
                fontFamily: "var(--font-serif), serif",
                fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                letterSpacing: "-0.01em",
                color: "var(--text)",
                lineHeight: 1.2,
              }}
            >
              Disha Hedau — Growth &amp; Performance Marketing
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.68rem",
                color: "var(--muted)",
                letterSpacing: "0.08em",
                marginTop: 4,
              }}
            >
              PDF · Updated 2025
            </div>
          </div>
        </div>

        {/* Right — actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <Link
            href="/resume"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              border: "1px solid var(--border-strong)",
              color: "var(--muted)",
              padding: "12px 20px",
              borderRadius: 4,
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              textDecoration: "none",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--border-strong)";
              e.currentTarget.style.color = "var(--text)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border-strong)";
              e.currentTarget.style.color = "var(--muted)";
            }}
          >
            <EyeIcon />
            Preview
          </Link>

          <a
            href="/Disha_Hedau_Resume.pdf"
            download="Disha_Hedau_Resume.pdf"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              border: "1px solid var(--accent)",
              color: "var(--accent)",
              padding: "12px 20px",
              borderRadius: 4,
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 600,
              textDecoration: "none",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--accent)";
              e.currentTarget.style.color = "#000";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--accent)";
            }}
          >
            <DownloadIcon />
            Download
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .reveal { grid-template-columns: 1fr !important; }
          .divider-line { display: none; }
        }
      `}</style>
    </section>
  );
}

function EyeIcon() {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
