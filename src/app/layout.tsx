import type { Metadata } from "next";
import { Inter, DM_Serif_Display, DM_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Disha Hedau — Growth & Performance Marketing Specialist",
  description:
    "Performance Marketing expert with 4+ years driving D2C and e-commerce revenue. Consistent 3–4X ROAS. Available for freelance projects.",
  keywords: [
    "Performance Marketing",
    "Meta Ads",
    "Google Ads",
    "Shopify",
    "D2C",
    "E-commerce",
    "SEO",
    "ROAS",
    "Freelance",
  ],
  openGraph: {
    title: "Disha Hedau — Growth & Performance Marketing Specialist",
    description:
      "Consistent 3–4X ROAS. Full-stack D2C growth — paid media, Shopify, SEO, CRM.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmSerif.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
