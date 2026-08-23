import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Signalix | AI Company Intelligence",
  description:
    "An AI-powered company intelligence platform combining financials, market data, news, filings, hiring, patents, macro data, and generated insights."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
