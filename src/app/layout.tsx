import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "@/lib/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "Siddhbali Hospital | %s",
    default: "Siddhbali Hospital | Advanced Healthcare with Compassion",
  },
  description: "Siddhbali Hospital premium multi-page bilingual healthcare website.",
};

export const viewport = {
  themeColor: "#0d6ea8",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <RevealObserver />
        <Providers>
          <Header />
          <main id="main-content" className="page-main">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
