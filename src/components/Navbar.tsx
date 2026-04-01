"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navItems = ["services", "experience", "skills", "about"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>{`
        .nav-desktop-links { display: flex; align-items: center; gap: 40px; }
        .nav-desktop-cta   { display: inline-flex; }
        .nav-hamburger     { display: none; }

        @media (max-width: 767px) {
          .nav-desktop-links { display: none; }
          .nav-desktop-cta   { display: none; }
          .nav-hamburger     { display: flex; }
        }
      `}</style>

      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: scrolled ? "14px 24px" : "20px 24px",
          background: scrolled || menuOpen ? "rgba(10,10,8,0.97)" : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(16px)" : "none",
          borderBottom: scrolled && !menuOpen ? "1px solid var(--border)" : "1px solid transparent",
          transition: "padding 0.3s ease, background 0.3s ease",
        }}
      >
        {/* Logo */}
        <Link
          href="#home"
          onClick={closeMenu}
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.8rem",
            letterSpacing: "0.12em",
            color: "var(--muted)",
            textDecoration: "none",
            textTransform: "uppercase",
            zIndex: 101,
          }}
        >
          DH<span style={{ color: "var(--accent)", marginLeft: 2 }}>●</span>
        </Link>

        {/* Desktop links */}
        <div className="nav-desktop-links">
          {navItems.map((item) => (
            <Link
              key={item}
              href={`#${item}`}
              style={{
                color: "var(--muted)",
                textDecoration: "none",
                fontSize: "0.78rem",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="#contact"
          className="nav-desktop-cta"
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.75rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#000",
            background: "var(--accent)",
            padding: "9px 20px",
            borderRadius: 4,
            textDecoration: "none",
            fontWeight: 600,
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Let&apos;s Talk →
        </Link>

        {/* Hamburger — mobile only */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "6px",
            zIndex: 101,
            flexDirection: "column",
            justifyContent: "center",
            gap: 5,
            width: 32,
            height: 32,
          }}
        >
          <span
            style={{
              display: "block",
              width: "100%",
              height: 1.5,
              background: menuOpen ? "var(--accent)" : "var(--text)",
              borderRadius: 2,
              transition: "transform 0.3s, opacity 0.3s",
              transform: menuOpen ? "translateY(6.5px) rotate(45deg)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              width: "100%",
              height: 1.5,
              background: menuOpen ? "var(--accent)" : "var(--text)",
              borderRadius: 2,
              transition: "opacity 0.3s",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display: "block",
              width: "100%",
              height: 1.5,
              background: menuOpen ? "var(--accent)" : "var(--text)",
              borderRadius: 2,
              transition: "transform 0.3s, opacity 0.3s",
              transform: menuOpen ? "translateY(-6.5px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 99,
          background: "var(--bg)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 32px",
          transition: "opacity 0.35s ease, transform 0.35s ease",
          opacity: menuOpen ? 1 : 0,
          transform: menuOpen ? "translateY(0)" : "translateY(-12px)",
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {navItems.map((item, i) => (
            <Link
              key={item}
              href={`#${item}`}
              onClick={closeMenu}
              style={{
                fontFamily: "var(--font-serif), serif",
                fontSize: "clamp(2.4rem, 10vw, 3.5rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "var(--text)",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 16,
                transition: "color 0.2s, opacity 0.3s, transform 0.3s",
                transitionDelay: menuOpen ? `${i * 60}ms` : "0ms",
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateX(0)" : "translateX(-20px)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.65rem",
                  color: "var(--muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  paddingTop: 4,
                  minWidth: 24,
                }}
              >
                0{i + 1}
              </span>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
          ))}
        </nav>

        <div style={{ marginTop: 48, paddingTop: 32, borderTop: "1px solid var(--border)" }}>
          <Link
            href="#contact"
            onClick={closeMenu}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "var(--accent)",
              color: "#000",
              padding: "14px 28px",
              borderRadius: 4,
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.8rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Let&apos;s Talk →
          </Link>

          <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 8 }}>
            <a
              href="mailto:dishahedau333@gmail.com"
              style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.75rem", color: "var(--muted)", textDecoration: "none", letterSpacing: "0.04em" }}
            >
              dishahedau333@gmail.com
            </a>
            <a
              href="tel:+917888005160"
              style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.75rem", color: "var(--muted)", textDecoration: "none", letterSpacing: "0.04em" }}
            >
              +91 78880 05160
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
