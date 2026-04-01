"use client";

import Link from "next/link";
import { useState } from "react";

export default function ResumePage() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top bar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 32px",
          background: "rgba(10,10,8,0.95)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border)",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        {/* Left — back + title */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--muted)",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
          >
            ← Back
          </Link>

          <div
            style={{
              width: 1,
              height: 20,
              background: "var(--border)",
            }}
          />

          <div>
            <span
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--muted)",
              }}
            >
              Disha Hedau
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.72rem",
                color: "var(--muted)",
                margin: "0 8px",
                opacity: 0.4,
              }}
            >
              /
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--accent)",
              }}
            >
              Resume
            </span>
          </div>
        </div>

        {/* Right — actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a
            href="/Disha_Hedau_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid var(--border-strong)",
              color: "var(--muted)",
              padding: "8px 16px",
              borderRadius: 4,
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "all 0.2s",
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
            <OpenIcon />
            Open
          </a>

          <a
            href="/Disha_Hedau_Resume.pdf"
            download="Disha_Hedau_Resume.pdf"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "var(--accent)",
              color: "#000",
              padding: "8px 18px",
              borderRadius: 4,
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 700,
              textDecoration: "none",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <DownloadIcon />
            Download
          </a>
        </div>
      </header>

      {/* PDF viewer */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "32px 24px 48px",
          position: "relative",
        }}
      >
        {/* Loading skeleton */}
        {!loaded && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                border: "2px solid var(--border)",
                borderTop: "2px solid var(--accent)",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.7rem",
                color: "var(--muted)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Loading resume…
            </span>
          </div>
        )}

        {/* Desktop — iframe embed */}
        <iframe
          src="/Disha_Hedau_Resume.pdf#toolbar=0&navpanes=0&scrollbar=0"
          title="Disha Hedau Resume"
          onLoad={() => setLoaded(true)}
          className="pdf-iframe"
          style={{
            width: "100%",
            maxWidth: 860,
            height: "calc(100vh - 130px)",
            minHeight: 600,
            border: "1px solid var(--border)",
            borderRadius: 6,
            background: "#fff",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.4s ease",
          }}
        />

        {/* Mobile fallback — shown via CSS when iframe is too small to be useful */}
        <div
          className="mobile-fallback"
          style={{ display: "none", textAlign: "center", padding: "48px 24px" }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              background: "var(--accent-dim)",
              border: "1px solid rgba(200,241,53,0.2)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.8rem",
              margin: "0 auto 20px",
            }}
          >
            📄
          </div>
          <h2
            style={{
              fontFamily: "var(--font-serif), serif",
              fontSize: "1.6rem",
              letterSpacing: "-0.02em",
              marginBottom: 10,
            }}
          >
            Disha Hedau — Resume
          </h2>
          <p
            style={{
              color: "var(--muted)",
              fontSize: "0.9rem",
              lineHeight: 1.6,
              marginBottom: 28,
              maxWidth: 300,
              margin: "0 auto 28px",
            }}
          >
            PDF preview isn&apos;t available on this device. Download or open the file directly.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="/Disha_Hedau_Resume.pdf"
              download="Disha_Hedau_Resume.pdf"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "var(--accent)",
                color: "#000",
                padding: "12px 24px",
                borderRadius: 4,
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              <DownloadIcon />
              Download PDF
            </a>
            <a
              href="/Disha_Hedau_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                border: "1px solid var(--border-strong)",
                color: "var(--text)",
                padding: "12px 24px",
                borderRadius: 4,
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              <OpenIcon />
              Open PDF
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 640px) {
          .pdf-iframe { display: none !important; }
          .mobile-fallback { display: flex !important; flex-direction: column; align-items: center; }
        }
      `}</style>
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function OpenIcon() {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
