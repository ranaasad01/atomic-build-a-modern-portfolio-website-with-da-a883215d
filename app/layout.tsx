import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocaleProvider from "@/components/LocaleProvider";
import LanguageToggle from "@/components/LanguageToggle";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  formatDetection: { telephone: false, date: false, email: false, address: false },
  title: "Ajwa Asif — Business Analyst & Project Manager",
  description:
    "Technical Business Analyst and Project Manager bridging clients and engineering teams across AI, Data Marketplace, and Capital Markets domains.",
  keywords: [
    "Business Analyst",
    "Project Manager",
    "AI",
    "Data Marketplace",
    "Capital Markets",
    "Agile",
    "Scrum",
    "Requirements Engineering",
  ],
  authors: [{ name: "Ajwa Asif" }],
  openGraph: {
    title: "Ajwa Asif — Business Analyst & Project Manager",
    description:
      "Bridging clients and engineering teams across AI, Data Marketplace, and Capital Markets domains.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${dmSans.variable} ${dmMono.variable} font-sans bg-[#0f0f13] text-slate-200 antialiased`}
      >
        <LocaleProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <LanguageToggle />
        </LocaleProvider>
      </body>
    </html>
  );
}