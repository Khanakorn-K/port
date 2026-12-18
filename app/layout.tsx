import type { Metadata } from "next";
import "./globals.css";
import "./portfolio.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Khanakorn Kositkhongchana | Backend & Full-Stack Developer",
  description:
    "Khanakorn Kositkhongchana is a backend and full-stack developer in Thailand building event-driven services in Go and web applications with Next.js.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
