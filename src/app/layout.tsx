import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Toast } from "@/components/ui/toast";
import { AmbientGlow } from "@/components/ui/ambient-glow";
import { SmoothMotionProvider } from "@/components/ui/smooth-motion-provider";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: "400",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Lumino — Premium Candles",
  description:
    "Hand-poured candles crafted from natural waxes and essential oils. Each scent is a chapter — earthy, warm, unforgettable.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal font-body">
        <SmoothMotionProvider />
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <AmbientGlow />
        <div data-barba="wrapper" className="relative flex min-h-full flex-col">
          <Nav />
          <main id="main-content" className="relative z-10 flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <Toast />
      </body>
    </html>
  );
}
