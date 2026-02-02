import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scale Excellence, Multiply Margins | Nteractive AI Transformation",
  description: "Strategic AI Transformation Proposal by Francesca Tabor - Transform Nteractive from agency scale to platform-enabled capability through intelligent automation.",
  keywords: ["AI Transformation", "Nteractive", "Proposal Automation", "RAG", "Enterprise AI", "Francesca Tabor"],
  authors: [{ name: "Francesca Tabor" }],
  openGraph: {
    title: "Scale Excellence, Multiply Margins | Nteractive AI Transformation",
    description: "Strategic AI Transformation Proposal by Francesca Tabor",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased bg-[#0a0a0a] text-white`}
        style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
