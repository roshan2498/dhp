export default function Footer() {
  return (
    <footer
      style={{
        padding: "28px 48px",
        borderTop: "1px solid var(--border)",
        background: "var(--bg)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.68rem",
          color: "var(--muted)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        © 2025 Disha Hedau
      </span>
      <span
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.68rem",
          color: "var(--muted)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        Mumbai, India{" "}
        <span style={{ color: "var(--accent)", margin: "0 6px" }}>●</span>{" "}
        Available for freelance
      </span>
    </footer>
  );
}
