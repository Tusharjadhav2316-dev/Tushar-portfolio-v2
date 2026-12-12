import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { FloatingDock } from "@/components/dock/floating-dock";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio-data";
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
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0A0F1E] text-[#F8FAFC]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <FloatingDock />
      </body>
    </html>
  );
}
