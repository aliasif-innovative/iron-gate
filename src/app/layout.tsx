import type { Metadata } from "next";
import { Cormorant_Garamond, Gantari, Geist_Mono } from "next/font/google";
import "./globals.css";

const gantari = Gantari({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-gantari" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-cormorant" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "Irongate Admin",
  robots: { index: false, follow: false },
  icons: { icon: "https://irongate-chi.vercel.app/assets/icons/favicon-32x32.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${gantari.variable} ${cormorant.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
