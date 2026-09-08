"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/admin/login") {
    return null;
  }

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <h2>Portfolio</h2>
        <span>Admin</span>
      </div>

      <nav className={styles.nav}>
        <Link href="/admin" className={`${styles.navItem} ${pathname === '/admin' ? styles.active : ''}`}>
          Dashboard
        </Link>
        <Link href="/admin/theme" className={`${styles.navItem} ${pathname === '/admin/theme' ? styles.active : ''}`}>
          🎨 Visual Customizer
        </Link>
        <Link href="/admin/photos" className={`${styles.navItem} ${pathname === '/admin/photos' ? styles.active : ''}`}>
          Photos
        </Link>
        <Link href="/admin/settings" className={`${styles.navItem} ${pathname === '/admin/settings' ? styles.active : ''}`}>
          Settings
        </Link>
        <Link href="/admin/users" className={`${styles.navItem} ${pathname === '/admin/users' ? styles.active : ''}`}>
          Admins
        </Link>
      </nav>

      <button onClick={handleLogout} className={styles.logoutBtn}>
        Log Out
      </button>
    </aside>
  );
}
