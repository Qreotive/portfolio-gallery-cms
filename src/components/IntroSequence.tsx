"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./IntroSequence.module.css";

export default function IntroSequence({ 
  onComplete, 
  photos = [] 
}: { 
  onComplete: () => void,
  photos?: any[]
}) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        document.body.style.overflow = "";
        onComplete();
      }, 800); // Give time for fade out
    }, 2000); // 2 seconds for a smooth run
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  // 6 photos for optimal performance (3 left, 3 right)
  const introPhotos = [...photos, photos[0]].map((p, i) => ({
    ...p,
    uniqueId: `intro-${i}`,
    side: i % 2 === 0 ? 'left' : 'right'
  }));

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={styles.introOverlay}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <motion.div
            className={styles.tunnel}
            initial={{ translateZ: "-2000px" }}
            animate={{ translateZ: "10000px" }}
            transition={{ duration: 2.0, ease: "linear" }}
          >
            {introPhotos.map((photo, i) => {
              const zPos = -1000 - (i * 1000); // spread them out
              
              // Slightly stagger X so they don't perfectly eclipse each other
              const staggerX = (i % 3) * 5; 
              
              const baseLeft = -50 - staggerX;
              const baseRight = 50 + staggerX;
              const xPos = photo.side === 'left' ? `${baseLeft}vw` : `${baseRight}vw`;
              
              // 40deg to see the photo clearly but face inward
              const rotY = photo.side === 'left' ? '40deg' : '-40deg';
              
              return (
                <div 
                  key={photo.uniqueId}
                  className={styles.introPhoto}
                  style={{
                    transform: `translate3d(-50%, -50%, 0) translate3d(${xPos}, 0, ${zPos}px) rotateY(${rotY}) scale(1.5)`
                  }}
                >
                  <div className={styles.imageInner} style={{ filter: "blur(4px) sepia(0.2) contrast(1.1) brightness(0.9)" }}>
                    <Image 
                      src={photo.src} 
                      alt={photo.text} 
                      fill
                      sizes="40vw"
                      priority
                    />
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
