"use server";

import prisma from "@/lib/prisma";
import { fontVarToFontFamily } from "@/lib/theme";
import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/require-auth";

export async function updateSettings(inputData: any) {
  await requireAuth();
  const data = { ...inputData };

  try {
    // 1. Fetch current settings to sync fonts properly
    const current = await prisma.siteSettings.findUnique({ where: { id: 'global' } }).catch(() => null);
    
    let currentThemeConfig: any = {};
    if (current?.themeConfig) {
      try { currentThemeConfig = JSON.parse(current.themeConfig); } catch (e) {}
    }

    // If updating from /admin/theme (themeConfig provided)
    if (data.themeConfig) {
      try {
        const newTheme = typeof data.themeConfig === 'string' ? JSON.parse(data.themeConfig) : data.themeConfig;
        if (newTheme.fontHeading) {
          data.headingFont = newTheme.fontHeading;
        }
        if (newTheme.fontBody) {
          data.bodyFont = newTheme.fontBody;
        }
        data.themeConfig = typeof data.themeConfig === 'string' ? data.themeConfig : JSON.stringify(data.themeConfig);
      } catch (e) {}
    }

    // If updating from /admin/settings (headingFont or bodyFont provided)
    if (data.headingFont || data.bodyFont) {
      const updatedTheme = {
        ...currentThemeConfig,
        ...(data.headingFont ? { fontHeading: fontVarToFontFamily(data.headingFont) } : {}),
        ...(data.bodyFont ? { fontBody: fontVarToFontFamily(data.bodyFont) } : {})
      };
      data.themeConfig = JSON.stringify(updatedTheme);
    }

    await prisma.siteSettings.upsert({
      where: { id: 'global' },
      update: data,
      create: { id: 'global', ...data }
    });
  } catch (error: any) {
    console.error("updateSettings initial error:", error);
    // Auto-migrate: Add themeConfig column if missing from live DB
    if (error?.code === 'P2022' || error?.message?.includes('themeConfig')) {
      try {
        await prisma.$executeRawUnsafe(`ALTER TABLE "SiteSettings" ADD COLUMN IF NOT EXISTS "themeConfig" TEXT DEFAULT '{}';`);
        await prisma.siteSettings.upsert({
          where: { id: 'global' },
          update: data,
          create: { id: 'global', ...data }
        });
      } catch (rawError) {
        console.error("Failed auto-alter table:", rawError);
      }
    }
  }

  revalidatePath("/", "layout");
  revalidatePath("/admin/settings", "layout");
  revalidatePath("/admin/theme", "layout");
  revalidatePath("/admin/photos", "layout");
  revalidatePath("/admin", "layout");
  return { success: true };
}
