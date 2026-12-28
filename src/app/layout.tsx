import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@fontsource-variable/figtree";
import "./globals.css";

const besley = localFont({ src: "./fonts/Besley.woff2", weight: "400 900", variable: "--font-besley", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Department CBT", template: "%s | Department CBT" },
  description: "Timed practice exams for year one courses, with corrections and explanations.",
};

export const viewport: Viewport = { themeColor: "#5b21b6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${besley.variable} h-full antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col overflow-x-clip">{children}</body>
    </html>
  );
}
