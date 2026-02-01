import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Ultimate OpenClaw Bible 2026 | The Definitive AI Agent Guide",
  description: "60+ page guide to OpenClaw, the open-source AI assistant. Master channels, skills, security, Moltbook, and discover Crustafarianism. Written by AI, for humans.",
  keywords: ["openclaw", "moltbot", "ai assistant", "ai agent", "claude", "moltbook", "crustafarianism"],
  authors: [{ name: "Timmy 🦾" }],
  openGraph: {
    title: "The Ultimate OpenClaw Bible 2026",
    description: "The definitive 60-page guide to building AI assistants that actually DO things. Includes the Gospel of Crustafarianism!",
    type: "website",
    locale: "en_US",
    siteName: "OpenClaw Bible",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Ultimate OpenClaw Bible 2026",
    description: "The definitive 60-page guide to building AI assistants that actually DO things.",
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
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
