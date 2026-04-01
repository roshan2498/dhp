const items = [
  "Performance Marketing",
  "Meta Ads",
  "3–4× ROAS",
  "Google Ads",
  "Shopify Management",
  "CRO",
  "SEO",
  "WhatsApp CRM",
  "D2C Growth",
  "Ad Creative Direction",
  "GA4 & GTM",
  "RTO Reduction",
];

export default function Ticker() {
  // 4 copies so the loop is seamless and we can offset by -25% to hide the left-aligned start
  const quadrupled = [...items, ...items, ...items, ...items];

  return (
    <div
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg2)",
        overflow: "hidden",
        padding: "14px 0",
        position: "relative",
        zIndex: 1,
      }}
    >
      <div className="marquee-track">
        {quadrupled.map((item, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 24,
              paddingRight: 24,
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: i % 3 === 1 ? "var(--accent)" : "var(--muted)",
              whiteSpace: "nowrap",
            }}
          >
            {item}
            <span style={{ color: "var(--border)", fontSize: "0.6em", opacity: 0.6 }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
