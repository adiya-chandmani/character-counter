import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Character Counter | Free Online Character, Word & Space Count Tool",
    template: "%s | Character Counter",
  },
  description:
    "Free online character counter with live word, sentence, paragraph, and space counts for essays, SEO titles, social posts, and more.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Character Counter",
    description:
      "Count characters, words, spaces, sentences, and paragraphs instantly with a fast, simple, SEO-friendly text tool.",
    url: siteUrl,
    siteName: "Character Counter",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Character Counter",
    description:
      "A free character counter for writers, students, marketers, and social media teams.",
  },
};

const navLinks = [
  ["About", "/about"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Contact", "/contact"],
] as const;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <div className="site-shell">
          <header className="site-header">
            <div className="container header-inner">
              <Link href="/" className="brand">
                Character Counter
              </Link>
              <nav aria-label="Primary">
                <ul className="nav-list">
                  {navLinks.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </header>
          <main className="container main-content">{children}</main>
          <footer className="site-footer">
            <div className="container footer-inner">
              <p>© {new Date().getFullYear()} Character Counter. Built for fast, simple text analysis.</p>
              <ul className="footer-links">
                {navLinks.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
