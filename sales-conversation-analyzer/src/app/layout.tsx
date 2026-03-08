import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SalesLens - AI Sales Conversation Analyzer",
  description:
    "Analyseer sales gesprekken met AI. Ontdek bleeding neck problemen, stille bezwaren en insider vocabulaire van je prospects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
