import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono, Playfair_Display, Questrial, Fraunces, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Toaster } from "react-hot-toast";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const questrial = Questrial({
  variable: "--font-questrial",
  subsets: ["latin"],
  weight: "400",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  title: {
    default: "Dhomes — Premium Real Estate",
    template: "%s | Dhomes",
  },
  description:
    "Discover exceptional properties with Dhomes. Your trusted partner in premium real estate — from luxurious villas to modern city apartments.",
  keywords: ["real estate", "luxury homes", "premium properties", "buy home", "rent property"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Dhomes",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${jakartaSans.variable} ${geistMono.variable} ${playfair.variable} ${questrial.variable} ${fraunces.variable} ${instrumentSerif.variable}`}
    >
      <body className="antialiased">
        <CustomCursor />
        <LenisProvider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#1a1a1a",
                color: "#f8f5f0",
                borderRadius: "4px",
                fontSize: "14px",
              },
            }}
          />
        </LenisProvider>
      </body>
    </html>
  );
}
