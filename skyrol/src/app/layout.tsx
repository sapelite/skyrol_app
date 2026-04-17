import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { LangProvider } from "@/components/landing/LangContext";
import ScrollBackdrop from "@/components/landing/ScrollBackdrop";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

const instrument = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://skyrol.com"),
  title: {
    default: "Skyrol · Travel in one click",
    template: "%s · Skyrol",
  },
  description:
    "Skyrol is your Bali concierge. Scooter, driver, villa, visa, activities… pick what you need and we'll sort everything out before you land.",
  keywords: ["Bali", "travel", "Indonesia", "scooter", "villa", "visa", "concierge", "Bali trip"],
  authors: [{ name: "Skyrol" }],
  openGraph: {
    title: "Skyrol · Travel in one click",
    description:
      "Your Bali concierge, right in your pocket. Pick your services, tune the details, and we'll have everything ready for your arrival.",
    url: "https://skyrol.com",
    siteName: "Skyrol",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skyrol · Travel in one click",
    description:
      "Your Bali concierge. Scooter, villa, visa, activities, all in one app.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F3ECE0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${instrument.variable} ${mono.variable}`}>
      <body className="min-h-dvh antialiased grain">
        <LangProvider>
          <ScrollBackdrop />
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
