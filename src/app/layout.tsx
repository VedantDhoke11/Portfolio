import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vedant Dhoke | AI Engineer & Software Engineer",
  description: "Personal portfolio of Vedant Dhoke, a final-year AI & Data Science student specializing in RAG pipelines, OCR systems, and full-stack Next.js and Flask development.",
  keywords: [
    "Vedant Dhoke",
    "AI Engineer",
    "Software Engineer",
    "RAG",
    "Vector Embeddings",
    "OCR",
    "Flask REST API",
    "Next.js Portfolio",
    "Mumbai University"
  ],
  authors: [{ name: "Vedant Dhoke" }],
  openGraph: {
    title: "Vedant Dhoke | AI Engineer & Software Engineer",
    description: "Building intelligent, high-performance applications leveraging RAG, OCR, and modern full-stack web architectures.",
    url: "https://vedantdhoke.dev",
    siteName: "Vedant Dhoke Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vedant Dhoke | AI & Software Engineer",
    description: "Building intelligent, high-performance applications leveraging RAG, OCR, and modern full-stack web architectures.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
