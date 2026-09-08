export const dynamic = 'force-dynamic';

import prisma from "@/lib/prisma";
import ThemeCustomizer from "./ThemeCustomizer";

export default async function ThemePage() {
  let initialTheme = {};

  try {
    const settings = await prisma.siteSettings.findUnique({ where: { id: 'global' } });
    if (settings?.themeConfig) {
      try {
        initialTheme = JSON.parse(settings.themeConfig);
      } catch (e) {}
    }
  } catch (error: any) {
    if (error?.code === 'P2022' || error?.message?.includes('themeConfig')) {
      try {
        await prisma.$executeRawUnsafe(`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "themeConfig" TEXT DEFAULT '{}';`);
      } catch (rawErr) {}
    }
  }

  return (
    <div style={{ padding: '2rem 1.5rem 4rem 1.5rem' }}>
      <ThemeCustomizer initialTheme={initialTheme} />
    </div>
  );
}
