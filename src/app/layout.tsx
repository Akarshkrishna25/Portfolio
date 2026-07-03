import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akarsh Krishna | Portfolio",
  description: "Computer Science Graduate specializing in Data Analysis, Machine Learning, and AI. Portfolio showcasing data-driven solutions.",
  authors: [{ name: "Akarsh Krishna" }],
  keywords: ["Data Science", "Machine Learning", "AI", "Python", "Data Analyst", "Computer Science Graduate"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen bg-warm-bg text-text-dark font-inter selection:bg-accent-sage/20 selection:text-primary-navy">
        {children}
      </body>
    </html>
  );
}
