import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import "./globals.css";

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arlind.tech"),
  title: {
    default: "Arlind Metaj — Product Engineer",
    template: "%s · arlind.tech",
  },
  description:
    "Arlind Metaj, product engineer in Tirana working across Flutter, React Native, React/Next.js, SwiftUI and Go. Work, writing and contact.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo-32.png", type: "image/png", sizes: "32x32" },
      { url: "/logo-16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full scroll-smooth ${caveat.variable}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
