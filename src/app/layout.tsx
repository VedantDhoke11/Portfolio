import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const description =
  "Vedant Dhoke is a final-year AI & Data Science engineering student who builds applied AI systems: document processing, retrieval pipelines, and the Flask, Next.js and Flutter apps around them.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-rho-five-lme4abo9wx.vercel.app"),
  title: "Vedant Dhoke · AI & Software Engineering",
  description,
  keywords: [
    "Vedant Dhoke",
    "AI Engineer",
    "Software Developer",
    "RAG",
    "OCR",
    "Flask",
    "Next.js",
    "Flutter",
    "Supabase",
  ],
  authors: [{ name: "Vedant Dhoke" }],
  openGraph: {
    title: "Vedant Dhoke · AI & Software Engineering",
    description,
    siteName: "Vedant Dhoke",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Vedant Dhoke · AI & Software Engineering",
    description,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4efe6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Font variables go on <html> so the theme tokens defined on :root can resolve them.
    <html lang="en" className={`${inter.variable} ${geistMono.variable} ${bricolage.variable}`}>
      <body>{children}</body>
    </html>
  );
}
