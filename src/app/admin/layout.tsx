import Sidebar from "./components/Sidebar";
import styles from "./layout.module.css";

export const metadata = {
  title: "Portfolio Admin Panel",
  description: "Manage portfolio content",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.adminContainer}>
      <Sidebar />
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
}
