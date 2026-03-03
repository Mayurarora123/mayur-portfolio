import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteNavbar } from "@/components/ui/site-navbar";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "Mayur Arora | Full-Stack Software Developer";
const description =
  "Full-Stack Software Developer with 3.5+ years of Java experience and enterprise .NET systems expertise. I build reliable APIs, databases, and clean UIs.";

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
  title,
  description,
  alternates: {
    canonical: siteUrl,
  },
  keywords: [
    "Mayur Arora",
    "Full Stack Developer",
    "Software Developer",
    "Java Developer",
    ".NET Developer",
    "C#",
    "ASP.NET",
    "SQL Server",
    "React",
    "Next.js",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "Mayur Arora",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Mayur Arora | Full-Stack Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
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
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SiteNavbar />
        {children}
      </body>
    </html>
  );
}