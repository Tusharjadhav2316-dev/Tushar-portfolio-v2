import { FloatingDock } from "@/components/dock/floating-dock";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio-data";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import React from "react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_PORTFOLIO_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: `${PROFILE.name} — Full-Stack & AI Engineer`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Final-year B.Tech Computer Science student at Nutan College of Engineering & Research, Pune. Building full-stack TypeScript/Next.js and Python FastAPI products with applied AI.",
  keywords: [
    "Tushar Jadhav",
    "Full-Stack Engineer",
    "AI Engineer",
    "Next.js",
    "FastAPI",
    "Software Engineer",
    "Pune",
    "Eventra",
    "HireLens AI",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: PROFILE.name,
    title: `${PROFILE.name} — Full-Stack & AI Engineer`,
    description:
      "Full-Stack & AI Engineer building practical web applications, FastAPI backends, and agentic AI products.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Full-Stack & AI Engineer`,
    description:
      "Full-Stack & AI Engineer building practical web applications, FastAPI backends, and agentic AI products.",
  },
  robots: { index: true, follow: true },
};

// Inline script to apply theme before first paint — prevents flash
const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('tj-portfolio-theme');
    var theme = stored === 'dark' ? 'dark' : 'light';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: "Full-Stack & AI Engineer",
    email: PROFILE.email,
    sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Nutan College of Engineering & Research",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-[var(--color-bg-base)] text-[var(--color-text-primary)]">
        {/* Anti-flash theme script — runs before React hydration */}
        <Script
          id="theme-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        
        <ThemeProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <FloatingDock />
        </ThemeProvider>
      </body>
    </html>
  );
}
