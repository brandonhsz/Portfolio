import type { Metadata, Viewport } from "next";
import { Inter, Open_Sans, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "600"], variable: "--font-inter" });
const openSans = Open_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-open-sans" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300"], variable: "--font-poppins" });

const siteUrl = "https://brandon.topolabs.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Brandon Hernández — Full-Stack Developer",
  description:
    "Full-stack developer building developer tools, AI agent workflows and real-time web apps with TypeScript, React, Next.js and Rust.",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Brandon Hernández — Full-Stack Developer",
    description: "Developer tools, AI agent workflows and real-time web apps.",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#02021a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${openSans.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
