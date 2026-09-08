"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Gallery3D.module.css";

interface Photo {
  id: number;
  src: string;
  text: string;
  position: "left" | "right";
  depth: number;
}

interface GalleryItemProps {
  photo: Photo;
  index: number;
  scrollYProgress: MotionValue<number>;
  blurFilter: MotionValue<string>;
  sliceSize: number;
  onPhotoSelect: (id: string) => void;
}

export default function GalleryItem({ photo, index, scrollYProgress, blurFilter, sliceSize, onPhotoSelect }: GalleryItemProps) {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  const isLeft = photo.position === "left";
  const baseX = isLeft ? "-40vw" : "40vw";
  const baseRot = isLeft ? "20deg" : "-20deg";

  // Calculate percentage checkpoints dynamically
  const sliceStart = index * sliceSize;
  
  const pStart = sliceStart + (sliceSize * 0.25);      // Camera arrives
  const pCenterIn = sliceStart + (sliceSize * 0.40);   // Photo is fully centered
  const pCenterOut = sliceStart + (sliceSize * 0.85);  // Photo starts moving back
  const pEnd = sliceStart + sliceSize;                 // Photo is back on wall

  const x = useTransform(
    scrollYProgress,
    [0, pStart, pCenterIn, pCenterOut, pEnd, 1],
    [baseX, baseX, "0vw", "0vw", baseX, baseX]
  );

  const rotateY = useTransform(
    scrollYProgress,
    [0, pStart, pCenterIn, pCenterOut, pEnd, 1],
    [baseRot, baseRot, "0deg", "0deg", baseRot, baseRot]
  );

  // We slightly scale it up when it's centered for extra emphasis
  const scale = useTransform(
    scrollYProgress,
    [0, pStart, pCenterIn, pCenterOut, pEnd, 1],
    [1, 1, 1.2, 1.2, 1, 1]
  );

  return (
    <motion.div 
      className={`${styles.photoWrapper} ${isLeft ? styles.leftWall : styles.rightWall}`}
      style={{
        z: -photo.depth,
        x: x,
        rotateY: rotateY,
        scale: scale,
      }}
    >
      <div 
        onClick={() => onPhotoSelect(photo.id.toString())} 
        style={{ cursor: 'none' }}
        data-cursor-text="CLICK"
      >
          <motion.div 
            className={styles.frame}
            layoutId={isMounted ? `photo-frame-${photo.id}` : undefined}
            style={{ filter: blurFilter } as any}
          >
          <motion.div 
            className={styles.imageContainer}
            layoutId={isMounted ? `photo-img-${photo.id}` : undefined}
          >
            <Image src={photo.src} alt={photo.text} fill style={{ objectFit: 'cover' }} />
          </motion.div>
          <motion.div 
            className={`${styles.caption}`} 
            layoutId={isMounted ? `photo-caption-${photo.id}` : undefined}
          >
            {photo.text}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
