/**
 * layout.js / layout.jsx
 * Phase 2 – Core Viewport Engine
 *
 * Root layout integrating typography, SEO metadata, global styles,
 * and the iOS Hardware Viewport Frame.
 */

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import IosFrame from "@/components/IosFrame";

/* ─── Google Fonts ─────────────────────────────────────────────────────────── */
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

/* ─── SEO Metadata ─────────────────────────────────────────────────────────── */
export const metadata = {
  title: "Uzair – iOS Portfolio",
  description:
    "Full-stack & AI engineer portfolio disguised as an interactive iPhone home screen. Built with Next.js, Framer Motion, and Tailwind CSS.",
  keywords: ["portfolio", "iOS", "Next.js", "Framer Motion", "full-stack", "AI"],
  openGraph: {
    title: "Uzair – iOS Portfolio",
    description:
      "An interactive iOS-style developer portfolio built with Next.js and Framer Motion.",
    type: "website",
  },
};

/* ─── Root Layout ──────────────────────────────────────────────────────────── */
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full bg-neutral-950">
        <IosFrame>{children}</IosFrame>
      </body>
    </html>
  );
}

