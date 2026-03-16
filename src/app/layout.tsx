import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import ChatFAB from "@/components/ui/ChatFAB";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KANAN | Study Abroad AI Platform",
  description:
    "Get instant AI-powered answers to your study abroad questions. KANAN helps students with university admissions, visa processing, IELTS prep, scholarships, and more.",
  openGraph: {
    title: "KANAN | Study Abroad AI Platform",
    description:
      "Your trusted AI-powered study abroad consultancy — guiding students from dream to destination.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body className="font-sans antialiased bg-[var(--navy)] text-white overflow-x-hidden">
        <Navbar />
        {children}
        <ChatFAB />
      </body>
    </html>
  );
}
