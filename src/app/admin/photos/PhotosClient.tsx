"use client";

import { useState } from 'react';
import { createPhoto, deletePhoto, updatePhoto, reorderPhotos } from '@/app/actions/photo';
import styles from './photos.module.css';

type Photo = {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  order: number;
};

export default function PhotosClient({ initialPhotos }: { initialPhotos: Photo[] }) {
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos);
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState<Photo | null>(null);
  
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOrderChanged, setIsOrderChanged] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragEnter = (index: number) => {
    if (draggedIndex === null || draggedIndex === index) return;
    
    const newPhotos = [...photos];
    const draggedPhoto = newPhotos[draggedIndex];
    
    newPhotos.splice(draggedIndex, 1);
    newPhotos.splice(index, 0, draggedPhoto);
    
    setPhotos(newPhotos);
    setDraggedIndex(index);
    setIsOrderChanged(true);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleSaveOrder = async () => {
    setLoading(true);
    try {
      const updates = photos.map((p, index) => ({ id: p.id, order: index }));
      await reorderPhotos(updates);
      setIsOrderChanged(false);
    } catch (err: any) {
      alert("Error saving order: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (photo?: Photo) => {
    if (photo) {
      setEditingPhoto(photo);
      setTitle(photo.title);
      setSubtitle(photo.subtitle);
      setFile(null);
    } else {
      setEditingPhoto(null);
      setTitle('');
      setSubtitle('');
      setFile(null);
    }
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!title || !subtitle) return alert("Title and subtitle are required.");
    setLoading(true);

    try {
      let finalUrl = editingPhoto?.url || '';

      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        });
        const uploadData = await res.json();
        if (!uploadData.success) throw new Error(uploadData.error);
        finalUrl = uploadData.url;
      }

      if (!finalUrl) throw new Error("An image file is required.");

      if (editingPhoto) {
        await updatePhoto(editingPhoto.id, { title, subtitle, url: finalUrl });
      } else {
        await createPhoto({
          title, subtitle, url: finalUrl, order: photos.length
        });
      }

      window.location.reload();
    } catch (err: any) {
      alert("Error: " + err.message);
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this photo?")) {
      await deletePhoto(id);
      window.location.reload();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Gallery Photos</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {isOrderChanged && (
            <button 
              className={styles.saveBtn} 
              style={{ padding: '0.8rem 1.5rem', borderRadius: '4px', border: 'none', cursor: 'pointer' }} 
              onClick={handleSaveOrder} 
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save New Order'}
            </button>
          )}
          <button className={styles.addButton} onClick={() => openModal()}>+ Add Photo</button>
        </div>
      </div>

      <div className={styles.grid}>
        {photos.map((p, index) => (
          <div 
            key={p.id} 
            className={styles.card}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragEnter={() => handleDragEnter(index)}
            onDragEnd={handleDragEnd}
            onDragOver={(e) => e.preventDefault()}
            style={{ opacity: draggedIndex === index ? 0.5 : 1 }}
          >
            <div className={styles.imageWrapper}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.url} alt={p.title} className={styles.image} draggable={false} />
            </div>
            <div className={styles.content}>
              <h3>{p.title}</h3>
              <p style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.subtitle}</p>
              <div className={styles.actions}>
                <button onClick={() => openModal(p)}>Edit</button>
                <button className={styles.deleteBtn} onClick={() => handleDelete(p.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <h2>{editingPhoto ? 'Edit Photo' : 'Add New Photo'}</h2>
            
            <div className={styles.formGroup}>
              <label>Title</label>
              <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Urban Echo" />
            </div>

            <div className={styles.formGroup}>
              <label>Description / Story (Shown on click)</label>
              <textarea value={subtitle} onChange={e => setSubtitle(e.target.value)} placeholder="e.g. Shot on 35mm analog film..." />
            </div>

            <div className={styles.formGroup}>
              <label>Image File {editingPhoto && "(Leave empty to keep current)"}</label>
              <input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)} />
            </div>

            <div className={styles.modalActions}>
              <button onClick={() => setModalOpen(false)}>Cancel</button>
              <button className={styles.saveBtn} onClick={handleSave} disabled={loading}>
                {loading ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
