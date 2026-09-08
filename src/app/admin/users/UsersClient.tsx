"use client";

import { useState } from "react";
import styles from "./UsersClient.module.css";
import { createUser, updateUser, deleteUser } from "@/app/actions/users";

type User = {
  id: string;
  email: string;
  createdAt: Date;
};

export default function UsersClient({ initialUsers }: { initialUsers: User[] }) {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const openModal = (user?: User) => {
    setError("");
    if (user) {
      setEditingUser(user);
      setEmail(user.email);
      setPassword(""); // Don't show existing hash
    } else {
      setEditingUser(null);
      setEmail("");
      setPassword("");
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
    setEmail("");
    setPassword("");
    setError("");
  };

  const handleSave = async () => {
    if (!email) {
      setError("Email is required.");
      return;
    }

    if (!editingUser && !password) {
      setError("Password is required for new users.");
      return;
    }

    setIsLoading(true);
    setError("");

    let res;
    if (editingUser) {
      res = await updateUser(editingUser.id, { email, password });
    } else {
      res = await createUser({ email, password });
    }

    setIsLoading(false);

    if (res.success) {
      // Reload page to get fresh data from server
      window.location.reload();
    } else {
      setError(res.error || "An error occurred.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    
    const res = await deleteUser(id);
    if (res.success) {
      window.location.reload();
    } else {
      alert(res.error || "Failed to delete user.");
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Admin Users</h1>
          <p>Manage access to the admin dashboard.</p>
        </div>
        <button onClick={() => openModal()} className={styles.addBtn}>
          + Add New User
        </button>
      </header>

      <div className={styles.list}>
        {users.map((user) => (
          <div key={user.id} className={styles.card}>
            <div className={styles.info}>
              <h3>{user.email}</h3>
              <p>Added: {new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
            <div className={styles.actions}>
              <button onClick={() => openModal(user)} className={styles.editBtn}>
                Edit
              </button>
              <button onClick={() => handleDelete(user.id)} className={styles.deleteBtn}>
                Delete
              </button>
            </div>
          </div>
        ))}
        {users.length === 0 && (
          <p>No users found. You shouldn't be seeing this if you're logged in!</p>
        )}
      </div>

      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <h2>{editingUser ? "Edit User" : "Add New User"}</h2>
            
            {error && <div className={styles.error}>{error}</div>}

            <div className={styles.formGroup}>
              <label>Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className={styles.input}
                placeholder="admin@example.com"
              />
            </div>

            <div className={styles.formGroup}>
              <label>Password</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className={styles.input}
                placeholder={editingUser ? "Leave blank to keep current password" : "Enter a secure password"}
              />
            </div>
            {editingUser && (
              <p className={styles.helpText}>
                Only enter a password if you want to change it.
              </p>
            )}

            <div className={styles.modalActions}>
              <button onClick={closeModal} className={styles.cancelBtn} disabled={isLoading}>
                Cancel
              </button>
              <button onClick={handleSave} className={styles.saveBtn} disabled={isLoading}>
                {isLoading ? "Saving..." : "Save User"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
