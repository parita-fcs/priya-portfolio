import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Priya Patel | Flutter & Mobile Developer",
  description:
    "Portfolio of Priya Patel — Flutter & Mobile App Developer specializing in cross-platform mobile development, UI/UX design, and scalable app solutions.",
  keywords: [
    "Priya Patel",
    "Flutter Developer",
    "Mobile Developer",
    "Dart",
    "Android",
    "iOS",
    "Portfolio",
  ],
  authors: [{ name: "Priya Patel" }],
  openGraph: {
    title: "Priya Patel | Flutter & Mobile Developer",
    description:
      "Portfolio of Priya Patel — Flutter & Mobile App Developer specializing in cross-platform mobile development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
