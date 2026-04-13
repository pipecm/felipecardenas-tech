import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Felipe Cardenas | Full Stack Developer",
  description: "Full Stack Developer based in Santiago, Chile with 15+ years of experience in software development. Expert in Java, Spring, React, Docker, AWS, and Jenkins.",
  keywords: ["Full Stack Developer", "Software Engineer", "Java", "React", "Docker", "AWS", "Santiago, Chile"],
  authors: [{ name: "Felipe Cardenas" }],
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "Felipe Cardenas | Full Stack Developer",
    description: "Full Stack Developer based in Santiago, Chile with 15+ years of experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}