import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { links, profile, site } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url + "/"),
  title: site.title,
  description: site.description,
  authors: [{ name: profile.name, url: links.github }],
  keywords: [
    "Deep Pandya",
    "Quantitative Risk Analyst",
    "High-Frequency Trading",
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Data Engineering",
    "Portfolio",
  ],
  openGraph: {
    type: "profile",
    title: site.title,
    description: site.description,
    url: site.url + "/",
    siteName: profile.name,
  },
  twitter: { card: "summary", title: site.title, description: site.description },
  alternates: { canonical: site.url + "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090b" },
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
  ],
};

// Dark-first: apply stored preference before paint to avoid a theme flash.
const themeScript = `try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.remove('dark')}}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  address: { "@type": "PostalAddress", addressLocality: "Gandhinagar", addressRegion: "Gujarat", addressCountry: "IN" },
  alumniOf: ["Dhirubhai Ambani University", "Ahmedabad Institute of Technology"],
  url: site.url,
  sameAs: [links.github, links.linkedin].filter(Boolean),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
