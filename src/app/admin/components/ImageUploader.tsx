"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import styles from "./ImageUploader.module.css";

interface ImageUploaderProps {
  images: string[];
  onChange: (urls: string[]) => void;
  maxImages?: number;
}

export default function ImageUploader({ images, onChange, maxImages = 50 }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (images.length + files.length > maxImages) {
      alert(`You can only upload up to ${maxImages} images at once.`);
      return;
    }

    setUploading(true);

    const newUrls: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        
        if (res.ok) {
          const data = await res.json();
          newUrls.push(data.url);
        } else {
          const data = await res.json().catch(() => ({}));
          alert(`Failed to upload ${file.name}: ${data.error || 'Server error'}`);
        }
      } catch (err) {
        console.error("Upload error", err);
        alert(`Error uploading ${file.name}`);
      }
    }

    if (newUrls.length > 0) {
      onChange([...images, ...newUrls]);
    }

    setUploading(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeImage = (indexToRemove: number) => {
    onChange(images.filter((_, idx) => idx !== indexToRemove));
  };

  const moveLeft = (index: number) => {
    if (index === 0) return;
    const newImages = [...images];
    [newImages[index - 1], newImages[index]] = [newImages[index], newImages[index - 1]];
    onChange(newImages);
  };

  const moveRight = (index: number) => {
    if (index === images.length - 1) return;
    const newImages = [...images];
    [newImages[index], newImages[index + 1]] = [newImages[index + 1], newImages[index]];
    onChange(newImages);
  };

  return (
    <div className={styles.uploaderContainer}>
      <div className={styles.imageGrid}>
        {images.map((url, idx) => (
          <div key={idx} className={styles.imagePreview}>
            {idx === 0 && <span className={styles.thumbnailBadge}>🌟 THUMBNAIL</span>}
            <Image src={url} alt={`Preview ${idx}`} fill className={styles.img} unoptimized />
            
            <div className={styles.controls}>
              {idx > 0 && (
                <button type="button" className={styles.moveBtn} onClick={() => moveLeft(idx)}>
                  &larr;
                </button>
              )}
              {idx < images.length - 1 && (
                <button type="button" className={styles.moveBtn} onClick={() => moveRight(idx)}>
                  &rarr;
                </button>
              )}
            </div>

            <button 
              type="button" 
              className={styles.removeBtn} 
              onClick={() => removeImage(idx)}
            >
              &times;
            </button>
          </div>
        ))}
        
        {images.length < maxImages && (
          <div 
            className={styles.uploadBox}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? "Uploading..." : "+ Add Image"}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              multiple 
              className={styles.hiddenInput}
            />
          </div>
        )}
      </div>
      <p className={styles.helperText}>
        İstediğiniz görselleri yükledikten sonra altlarındaki oklara tıklayarak sırasını değiştirebilirsiniz. İlk sıradaki görsel (🌟 THUMBNAIL) projenin ana kapak görseli olarak kullanılır. Max {maxImages} images.
      </p>
    </div>
  );
}
