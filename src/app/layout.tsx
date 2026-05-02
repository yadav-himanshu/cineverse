import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "CineVerse | Explore the World of Cinema",
  description: "Discover the latest movies, trending actors, and create your personalized watchlist with CineVerse.",
  keywords: ["movies", "tmdb", "cinema", "watchlist", "actors", "trending movies"],
  authors: [{ name: "CineVerse Team" }],
  openGraph: {
    title: "CineVerse",
    description: "Explore the World of Cinema",
    type: "website",
  },
};

import { Suspense } from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} font-sans bg-bg-dark text-white`}>
        <Suspense fallback={<div className="h-20" />}>
          <Header />
        </Suspense>
        <main>{children}</main>
      </body>
    </html>
  );
}
