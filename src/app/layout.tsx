import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pratik Patidar | Full Stack & Frontend Engineer",
  description:
    "Full Stack & Frontend Engineer specializing in React, Next.js, SvelteKit, TypeScript, Node.js, and AI/MCP integrations.",
  openGraph: {
    title: "Pratik Patidar | Full Stack & Frontend Engineer",
    description:
      "Full Stack & Frontend Engineer building high-performance web applications with React, Next.js, SvelteKit, Node.js, and TypeScript.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratik Patidar | Full Stack & Frontend Engineer",
    description:
      "Full Stack & Frontend Engineer building high-performance web applications with React, Next.js, SvelteKit, Node.js, and TypeScript.",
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
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
