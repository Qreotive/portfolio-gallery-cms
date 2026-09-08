"use client";

import { useScroll, useTransform, motion, useSpring } from "framer-motion";
import { useRef, useState, useMemo, useEffect } from "react";
import styles from "./Gallery3D.module.css";
import scrollStyles from "./ScrollIndicator.module.css";
import GalleryItem from "./GalleryItem";
import IntroSequence from "./IntroSequence";
import PhotoDetailOverlay from "./PhotoDetailOverlay";

export default function Gallery3D({ 
  initialPhotos = [], 
  siteTitle = "YOUR NAME",
  aboutTitle,
  aboutText,
  initialPhotoId = null
}: { 
  initialPhotos?: any[], 
  siteTitle?: string,
  aboutTitle?: string,
  aboutText?: string,
  initialPhotoId?: string | null
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [introDone, setIntroDone] = useState(false);
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(initialPhotoId);

  // Sync state with browser back/forward buttons if URL changes
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setSelectedPhotoId(params.get('photo'));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate dynamic properties (depth, position)
  const photos = useMemo(() => {
    return initialPhotos.map((p, i) => ({
      ...p,
      src: p.url, // Map DB url to src
      text: p.title, // Map DB title to text
      position: i % 2 === 0 ? "left" : "right",
      depth: (i + 1) * 1000
    }));
  }, [initialPhotos]);

  // If no photos, prevent camera math crash
  const safePhotos = photos.length > 0 ? photos : [{ depth: 1000 }];
  const numItems = safePhotos.length;

  const cameraScrollMap = [0];
  const cameraZMap = [0];
  const sliceSize = 1.0 / (numItems + 1);

  safePhotos.forEach((photo, i) => {
    const sliceStart = i * sliceSize;
    const pStart = sliceStart + (sliceSize * 0.25);
    const pEnd = sliceStart + sliceSize;
    
    const pauseZ = photo.depth - 400; // Stop 400px before the photo

    cameraScrollMap.push(pStart);
    cameraZMap.push(pauseZ);
    cameraScrollMap.push(pEnd);
    cameraZMap.push(pauseZ);
  });

  cameraScrollMap.push(1);
  cameraZMap.push(safePhotos[numItems - 1].depth - 400);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001
  });

  const zTransform = useTransform(smoothProgress, cameraScrollMap, cameraZMap);
  const aboutOpacity = useTransform(smoothProgress, [0, 0.05], [1, 0]);
  const logoScale = useTransform(smoothProgress, [0, 0.05], [1.5, 1]);
  const logoY = useTransform(smoothProgress, [0, 0.05], ["15vh", "4vh"]);
  const blurFilter = useTransform(smoothProgress, [0, 0.02], ["blur(15px)", "blur(0px)"]);
  const aboutPointerEvents = useTransform(smoothProgress, (v) => v > 0.05 ? "none" : "auto");

  return (
    <div className={styles.scrollContainer} ref={containerRef}>
      {!introDone && photos.length > 0 && <IntroSequence photos={photos} onComplete={() => setIntroDone(true)} />}

      <motion.div 
        className={styles.topCenterName} 
        style={{ x: "-50%", scale: logoScale, y: logoY }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        {siteTitle}
      </motion.div>

      <div className={styles.stickyViewport}>
        <div className={styles.scene}>
          <motion.div 
            className={styles.camera} 
            style={{ translateZ: zTransform }}
          >
            <div className={styles.hallway}>
              <motion.div 
                className={styles.aboutBoard} 
                style={{ 
                  opacity: aboutOpacity, 
                  pointerEvents: aboutPointerEvents as any,
                  transform: 'translateZ(-100px) translateY(30vh)'
                }}
              >
                <h2>{aboutTitle || "Art Director & Independent Creative"}</h2>
                <p>
                  {aboutText || "A short bio goes here. Describe your background, your craft, and what drives your creative work."}
                </p>

                <div className={scrollStyles.scrollIndicator}>
                  <span>Scroll</span>
                  <div className={scrollStyles.scrollLine}></div>
                </div>
              </motion.div>
              
              {photos.map((photo, i) => (
                <GalleryItem 
                  key={photo.id}
                  photo={photo} 
                  index={i} 
                  scrollYProgress={smoothProgress} 
                  blurFilter={blurFilter}
                  sliceSize={sliceSize}
                  onPhotoSelect={(id) => {
                    setSelectedPhotoId(id);
                    window.history.pushState(null, '', `/?photo=${id}`);
                  }}
                />
              ))}

            </div>
          </motion.div>
        </div>
      </div>
      <PhotoDetailOverlay 
        photoId={selectedPhotoId} 
        photos={photos} 
        onClose={() => {
          setSelectedPhotoId(null);
          window.history.pushState(null, '', '/');
        }} 
      />
    </div>
  );
}
