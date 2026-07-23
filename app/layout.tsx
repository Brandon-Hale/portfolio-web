import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile, seo } from "@/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(seo.url),
  title: seo.title,
  description: seo.description,
  applicationName: profile.name,
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: seo.url,
    siteName: profile.name,
    title: seo.title,
    description: seo.description,
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    creator: seo.handle,
  },
  robots: {
    index: true,
    follow: true,
  },
};

/** Paper, so mobile browser chrome matches the page ground. */
export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: seo.jobTitle,
  worksFor: seo.worksFor.map((name) => ({ "@type": "Organization", name })),
  alumniOf: { "@type": "CollegeOrUniversity", name: seo.alumniOf },
  address: {
    "@type": "PostalAddress",
    addressLocality: seo.address.locality,
    addressRegion: seo.address.region,
    addressCountry: seo.address.country,
  },
  email: `mailto:${profile.email}`,
  sameAs: [profile.github, profile.linkedin, profile.x],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <noscript>
          {/* Progressive enhancement: with JS off, un-reveal everything. */}
          <style>{`[data-animate]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
