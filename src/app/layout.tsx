import type { Metadata } from "next";
import type { ReactNode } from "react";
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
  title: "SYNCVIBE — One Network. Every Connection.",
  description:
    "Discover SYNCVIBE, a new social experience designed to bring people, moments and connections together.",
  applicationName: "SYNCVIBE",
  metadataBase: new URL("https://syncvibe.social"),
  openGraph: {
    title: "SYNCVIBE — One Network. Every Connection.",
    description:
      "A new social experience is taking shape. Discover the vision of SYNCVIBE.",
    url: "https://syncvibe.social",
    siteName: "SYNCVIBE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}