import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { PropsWithChildren } from "react";

import { Footer } from "@/components/main/footer";
import { Navbar } from "@/components/main/navbar";
import { StarsCanvas } from "@/components/main/star-background";
import { siteConfig } from "@/config";
import { cn } from "@/lib/utils";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// Render the site at laptop width (1280px) on phones too, so mobile
// browsers show the same desktop layout scaled to fit the screen
// (pinch to zoom), instead of the stacked mobile layout.
// initialScale 0.3 fits a ~1280px-wide layout onto a typical phone
// screen (~390px) in browsers that honour width + initial-scale.
export const viewport: Viewport = {
  width: 1280,
  initialScale: 0.3,
  themeColor: "#030014",
};

export const metadata: Metadata = siteConfig;

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body
        className={cn(
          "bg-[#030014] overflow-y-scroll overflow-x-hidden",
          inter.className
        )}
      >
        <StarsCanvas />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
