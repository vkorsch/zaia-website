import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAIA - Research reimagined",
  description:
    "ZAIA is an AI-powered Zotero plugin for smarter search, source analysis, and research workflows.",
  icons: {
    icon: "/brand/IconPlugin.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
