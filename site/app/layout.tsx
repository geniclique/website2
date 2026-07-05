import type { Metadata } from "next";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";

const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://geniclique.com"),
  title: {
    default: "AI Agents, Automation & Custom Software | Geni Clique",
    template: "%s | Geni Clique",
  },
  description:
    "Australian AI systems studio building AI agents, business automation and custom software that take repetitive work off your team — live in weeks, measured in hours returned. Book a free strategy call.",
  keywords: [
    "AI agents",
    "AI automation",
    "AI agency Australia",
    "business process automation",
    "n8n automation",
    "custom software development",
    "AI chatbots",
    "AI web development",
    "AI systems studio",
  ],
  applicationName: "Geni Clique",
  authors: [{ name: "Geni Clique" }],
  creator: "Geni Clique",
  publisher: "Geni Clique",
  alternates: { canonical: "/" },
  openGraph: {
    title: "AI Agents, Automation & Custom Software | Geni Clique",
    description:
      "Australian AI systems studio building AI agents, automation and custom software that take repetitive work off your team — live in weeks, measured in hours returned.",
    url: "/",
    siteName: "Geni Clique",
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Agents, Automation & Custom Software | Geni Clique",
    description:
      "Australian AI systems studio building AI agents, automation and custom software that take repetitive work off your team — live in weeks.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Geni Clique",
  description:
    "AI systems studio building AI agents, business process automation, n8n workflows, custom software and apps, AI-powered websites, and modern SEO/GEO.",
  url: "https://geniclique.com",
  email: "hello@geniclique.com",
  identifier: { "@type": "PropertyValue", propertyID: "ABN", value: "72 698 853 191" },
  areaServed: ["Australia", "Global"],
  knowsAbout: [
    "AI agents",
    "AI automation",
    "n8n workflow automation",
    "custom software development",
    "mobile app development",
    "AI web development",
    "SEO",
    "Generative Engine Optimization",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Geni Clique",
  url: "https://geniclique.com",
  publisher: { "@type": "Organization", name: "Geni Clique" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${satoshi.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased" data-theme="dark">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <a
          href="#main"
          className="mono-label sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-50 focus:bg-ink-3 focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
