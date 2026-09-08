export const dynamic = 'force-dynamic';

import prisma from "@/lib/prisma";
import styles from "./page.module.css";
import Link from "next/link";

export default async function AdminDashboard() {
  let photoCount = 0;
  try {
    photoCount = await prisma.photo.count();
  } catch (error) {
    console.error("Dashboard DB fetch error:", error);
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1>Dashboard Overview</h1>
        <p>Welcome to the 3D Gallery control panel.</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Total Photos</h3>
          <p className={styles.statNumber}>{photoCount}</p>
          <Link href="/admin/photos" className={styles.statLink}>Manage Photos &rarr;</Link>
        </div>
      </div>
    </div>
  );
}
