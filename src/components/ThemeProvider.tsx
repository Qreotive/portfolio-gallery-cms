"use client";

import React, { useEffect, useState } from "react";
import { ThemeConfig, themeToCssVariables } from "@/lib/theme";

const FONT_IMPORTS: Record<string, string> = {
  "'Cormorant Garamond', serif": "Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400",
  "'Playfair Display', serif": "Playfair+Display:ital,wght@0,400;0,600;0,800;1,400",
  "'Syne', sans-serif": "Syne:wght@400;600;700;800",
  "'Cinzel', serif": "Cinzel:wght@400;600;700;800",
  "'Outfit', sans-serif": "Outfit:wght@300;400;500;600;700",
  "'Bodoni Moda', serif": "Bodoni+Moda:ital,wght@0,400;0,600;0,800;1,400",
  "'Space Grotesk', sans-serif": "Space+Grotesk:wght@300;400;500;600;700",
  "'Plus Jakarta Sans', sans-serif": "Plus+Jakarta+Sans:wght@300;400;500;600;700",
  "'DM Sans', sans-serif": "DM+Sans:ital,wght@0,400;0,500;0,700;1,400",
  "'Inter', sans-serif": "Inter:wght@300;400;500;600;700",
  "'Roboto', sans-serif": "Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400"
};

export default function ThemeProvider({
  theme,
  children
}: {
  theme?: ThemeConfig;
  children: React.ReactNode;
}) {
  const [currentTheme, setCurrentTheme] = useState<ThemeConfig | undefined>(theme);

  useEffect(() => {
    setCurrentTheme(theme);
  }, [theme]);

  // Real-time postMessage listener from admin customizer iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data && event.data.type === "THEME_UPDATE") {
        if (event.data.cssVars) {
          Object.entries(event.data.cssVars).forEach(([key, val]) => {
            document.documentElement.style.setProperty(key, val as string);
          });
        }
        if (event.data.theme) {
          setCurrentTheme(event.data.theme);
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  // Inject Google fonts when currentTheme updates
  useEffect(() => {
    if (!currentTheme) return;
    
    const fontFamilies = [currentTheme.fontHeading, currentTheme.fontBody].filter(Boolean) as string[];
    
    fontFamilies.forEach((font) => {
      const fontQuery = FONT_IMPORTS[font];
      if (fontQuery) {
        const id = `font-link-${fontQuery.replace(/[^a-zA-Z0-9]/g, "")}`;
        if (!document.getElementById(id)) {
          const link = document.createElement("link");
          link.id = id;
          link.rel = "stylesheet";
          link.href = `https://fonts.googleapis.com/css2?family=${fontQuery}&display=swap`;
          document.head.appendChild(link);
        }
      }
    });
  }, [currentTheme]);

  const cssVars = themeToCssVariables(currentTheme);
  const styleString = Object.entries(cssVars)
    .map(([key, val]) => `${key}: ${val} !important;`)
    .join(" ");

  return (
    <>
      {styleString && (
        <style dangerouslySetInnerHTML={{ __html: `:root { ${styleString} }` }} />
      )}
      {children}
    </>
  );
}
