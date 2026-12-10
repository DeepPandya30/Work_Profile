import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Outfit, Playfair_Display } from "next/font/google";
import { links, profile, site } from "@/data/profile";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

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
  themeColor: "#fbfaf7",
};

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
      className={`${outfit.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
