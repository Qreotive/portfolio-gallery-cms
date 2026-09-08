export const dynamic = 'force-dynamic';
export const revalidate = 0;

import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Italiana, DM_Serif_Display, Playfair_Display, Inter, Roboto } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import GrainOverlay from "@/components/GrainOverlay";
import ThemeProvider from "@/components/ThemeProvider";
import prisma from "@/lib/prisma";
import { fontVarToFontFamily } from "@/lib/theme";

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"] });
const italiana = Italiana({ variable: "--font-italiana", weight: "400", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const dmSerifDisplay = DM_Serif_Display({ variable: "--font-dm-serif", weight: "400", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const roboto = Roboto({ variable: "--font-roboto", weight: ["300", "400", "500", "700"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Portfolio | Art Director & Photographer",
  description: "A portfolio gallery template for photography and art direction.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let themeConfig: any = {};
  try {
    const settings = await prisma.siteSettings.findUnique({ where: { id: 'global' } });
    if (settings?.themeConfig) {
      try { themeConfig = JSON.parse(settings.themeConfig); } catch (e) {}
    }

    // Sync fonts from SiteSettings if present
    if (settings?.headingFont) {
      themeConfig.fontHeading = fontVarToFontFamily(settings.headingFont) || themeConfig.fontHeading;
    }
    if (settings?.bodyFont) {
      themeConfig.fontBody = fontVarToFontFamily(settings.bodyFont) || themeConfig.fontBody;
    }
  } catch (error: any) {
    if (error?.code === 'P2022' || error?.message?.includes('themeConfig')) {
      try {
        await prisma.$executeRawUnsafe(`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "themeConfig" TEXT DEFAULT '{}';`);
      } catch (rawErr) {}
    }
  }

  const fontClasses = `${cormorant.variable} ${dmSans.variable} ${italiana.variable} ${dmSerifDisplay.variable} ${playfair.variable} ${inter.variable} ${roboto.variable}`;

  return (
    <html lang="en" className={fontClasses}>
      <body>
        <ThemeProvider theme={themeConfig}>
          <GrainOverlay />
          <CustomCursor />
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
