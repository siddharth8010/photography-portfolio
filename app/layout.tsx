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
  title: "Siddharth Suresh Photography | Photographer in Kannur, Kerala",
  description:
    "Professional photographer based in Kannur, Kerala. Explore my portfolio featuring portraits, landscapes, motography, and event photography.",

  keywords: [
    "Siddharth Suresh Photography",
    "Photographer in Kannur",
    "Kerala Photographer",
    "Portrait Photography",
    "Landscape Photography",
    "Motography",
    "Event Photography",
    "Photography Portfolio",
  ],

  authors: [{ name: "Siddharth Suresh" }],
  creator: "Siddharth Suresh",

  openGraph: {
    title: "Siddharth Suresh Photography",
    description:
      "Professional photography portfolio featuring portraits, landscapes, motography, and creative photography.",
    url: "https://your-vercel-url.vercel.app",
    siteName: "Siddharth Suresh Photography",
    locale: "en_IN",
    type: "website",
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
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
