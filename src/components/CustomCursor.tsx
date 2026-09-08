"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function CustomCursor() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  const [isVisible, setIsVisible] = useState(false);
  const [hoverState, setHoverState] = useState<"default" | "link" | "text" | "close">("default");
  const [cursorText, setCursorText] = useState("");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Super fluid spring for the single dot
  const springConfig = { damping: 30, stiffness: 400, mass: 0.1 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const isTouch = typeof window !== 'undefined' && window.matchMedia("(pointer: coarse)").matches;
    
    if (isAdmin || isTouch) {
      document.documentElement.classList.remove('custom-cursor');
      return;
    }
    
    document.documentElement.classList.add('custom-cursor');
    
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check for exact background hover to show CLOSE
      const closeEl = target.closest('[data-cursor-close="true"]');
      if (closeEl && target === closeEl) {
        setHoverState("close");
        setCursorText("");
        return;
      }

      // Check for custom cursor text attribute
      const textEl = target.closest('[data-cursor-text]');
      if (textEl) {
        setCursorText(textEl.getAttribute('data-cursor-text') || "");
        setHoverState("text");
        return;
      }

      // Check for links/buttons
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        setHoverState("link");
        return;
      }

      setHoverState("default");
      setCursorText("");
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.classList.remove('custom-cursor');
    };
  }, [cursorX, cursorY, isVisible, isAdmin]);

  if (isAdmin || !isVisible) return null;

  const isHovering = hoverState !== "default";
  const isTextHover = hoverState === "text";
  const isCloseHover = hoverState === "close";

  // Determine size of the cursor based on state
  let size = 16;
  if (isCloseHover || isTextHover) size = 80;
  else if (isHovering) size = 40;

  return (
    <>
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 99999,
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          borderRadius: "50%",
          backgroundColor: "#fff", 
          mixBlendMode: "difference", // The magic trick for high-end look
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#000" // Text inside will inherit difference and "punch out" the original background!
        }}
        animate={{
          width: size,
          height: size,
          opacity: isVisible ? 1 : 0
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <AnimatePresence mode="wait">
          {isCloseHover && (
            <motion.div
              key="cursor-close"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              style={{
                fontFamily: "var(--theme-body-font)",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.1em",
              }}
            >
              CLOSE
            </motion.div>
          )}

          {isTextHover && (
            <motion.div
              key="cursor-text"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              style={{
                fontFamily: "var(--theme-body-font)",
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textAlign: "center"
              }}
            >
              {cursorText}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
