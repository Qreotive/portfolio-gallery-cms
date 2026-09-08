"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import styles from "./PhotoDetailOverlay.module.css";
import { useEffect } from "react";
import { useLenis } from "lenis/react";

export default function PhotoDetailOverlay({ photoId, photos = [], onClose }: { photoId: string | null, photos?: any[], onClose: () => void }) {
  const photo = photoId ? photos.find(p => p.id === photoId) : null;

  const lenis = useLenis();

  // Lock body scroll and Lenis when overlay is open
  useEffect(() => {
    if (photoId) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }
    return () => { 
      document.body.style.overflow = ''; 
      lenis?.start();
    };
  }, [photoId, lenis]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div 
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Close area triggers onClose */}
          <button onClick={onClose} className={styles.closeArea} data-cursor-close="true" />
          
          <div className={styles.content}>
            <motion.div 
              className={styles.largeFrame}
              layoutId={`photo-frame-${photo.id}`}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <motion.div 
                className={styles.imageContainer}
                layoutId={`photo-img-${photo.id}`}
              >
                <Image src={photo.src} alt={photo.text} fill style={{ objectFit: 'cover' }} />
              </motion.div>
              <div className={styles.details}>
                <motion.h2 layoutId={`photo-caption-${photo.id}`}>{photo.text}</motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  style={{ whiteSpace: 'pre-wrap' }}
                >
                  {photo.subtitle || "No description provided."}
                </motion.p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
