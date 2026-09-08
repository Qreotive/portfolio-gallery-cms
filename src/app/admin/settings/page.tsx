export const dynamic = 'force-dynamic';
import prisma from "@/lib/prisma";
import SettingsManager from "./SettingsManager";
import styles from "./page.module.css";

export default async function AdminSettings() {
  let settings: any = null;
  try {
    settings = await prisma.siteSettings.findUnique({ where: { id: 'global' } });
  } catch (error) {
    console.error("Admin settings DB fetch error:", error);
  }

  const safeSettings = settings || {
    id: 'global',
    contactEmail: 'hello@example.com',
    heroText: 'YOUR NAME',
    footerLinks: '[]'
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Site Settings</h1>
        <p>Manage your studio information, email configuration, and team details.</p>
      </div>

      <SettingsManager initialSettings={safeSettings} />
    </div>
  );
}
