export interface ThemeConfig {
  // Background Colors
  backgroundColor?: string;
  cardBackgroundColor?: string;
  headerBackgroundColor?: string;
  footerBackgroundColor?: string;
  marqueeBackgroundColor?: string;
  preloaderBackgroundColor?: string;
  modalBackgroundColor?: string;

  // Text & Accent Colors
  textColor?: string;
  headingColor?: string;
  mutedColor?: string;
  accentColor?: string;
  accentColor2?: string;
  marqueeTextColor?: string;

  // Typography
  fontHeading?: string;
  fontBody?: string;
  fontHeadingWeight?: string;
  headingLetterSpacing?: string;

  // Photo Frames & Images
  frameBackgroundColor?: string;
  frameBorderColor?: string;
  frameBorderWidth?: string;
  frameBorderStyle?: string;
  frameBorderRadius?: string;
  frameShadowColor?: string;
  frameBorderHoverColor?: string;

  // Buttons & Controls
  buttonBackgroundColor?: string;
  buttonTextColor?: string;
  buttonBorderColor?: string;
  buttonHoverBackgroundColor?: string;
  buttonHoverTextColor?: string;
  buttonBorderRadius?: string;
  cardBorderColor?: string;

  // Cursor & Effects
  cursorColor?: string;
  cursorBorderColor?: string;
  grainOpacity?: number | string;
}

export const DEFAULT_THEME: ThemeConfig = {
  backgroundColor: "#EDE7DE",
  cardBackgroundColor: "#E2DACF",
  headerBackgroundColor: "rgba(237, 231, 222, 0.85)",
  footerBackgroundColor: "#2C2A28",
  marqueeBackgroundColor: "#2C2A28",
  preloaderBackgroundColor: "#2C2A28",
  modalBackgroundColor: "#EDE7DE",

  textColor: "#2C2A28",
  headingColor: "#2C2A28",
  mutedColor: "#8C8C8C",
  accentColor: "#657B69",
  accentColor2: "#8A6D53",
  marqueeTextColor: "#EDE7DE",

  fontHeading: "'Cormorant Garamond', serif",
  fontBody: "'DM Sans', sans-serif",
  fontHeadingWeight: "700",
  headingLetterSpacing: "-0.02em",

  frameBackgroundColor: "transparent",
  frameBorderColor: "rgba(44, 42, 40, 0.15)",
  frameBorderWidth: "1px",
  frameBorderStyle: "solid",
  frameBorderRadius: "20px",
  frameShadowColor: "rgba(0, 0, 0, 0.05)",
  frameBorderHoverColor: "#657B69",

  buttonBackgroundColor: "#2C2A28",
  buttonTextColor: "#EDE7DE",
  buttonBorderColor: "rgba(44, 42, 40, 0.2)",
  buttonHoverBackgroundColor: "#657B69",
  buttonHoverTextColor: "#FFFFFF",
  buttonBorderRadius: "50px",
  cardBorderColor: "rgba(26, 26, 26, 0.1)",

  cursorColor: "#2C2A28",
  cursorBorderColor: "rgba(44, 42, 40, 0.4)",
  grainOpacity: "0.04"
};

export function fontVarToFontFamily(font?: string): string | undefined {
  if (!font) return undefined;
  if (font === "var(--font-cormorant)") return "'Cormorant Garamond', serif";
  if (font === "var(--font-dm-serif)") return "'DM Serif Display', serif";
  if (font === "var(--font-playfair)") return "'Playfair Display', serif";
  if (font === "var(--font-italiana)") return "'Italiana', serif";
  if (font === "var(--font-dm-sans)") return "'DM Sans', sans-serif";
  if (font === "var(--font-inter)") return "'Inter', sans-serif";
  if (font === "var(--font-roboto)") return "'Roboto', sans-serif";
  if (!font.includes("'") && !font.includes("serif") && !font.includes("sans-serif")) {
    return `'${font}', sans-serif`;
  }
  return font;
}

export const PRESET_THEMES: { name: string; id: string; theme: ThemeConfig }[] = [
  {
    name: "☀️ Editorial Sand (Default)",
    id: "sand",
    theme: { ...DEFAULT_THEME }
  },
  {
    name: "🌙 Studio Dark Mode",
    id: "dark",
    theme: {
      ...DEFAULT_THEME,
      backgroundColor: "#121212",
      cardBackgroundColor: "#1E1E1E",
      headerBackgroundColor: "rgba(18, 18, 18, 0.85)",
      footerBackgroundColor: "#0A0A0A",
      marqueeBackgroundColor: "#1E1E1E",
      preloaderBackgroundColor: "#0A0A0A",
      modalBackgroundColor: "#181818",

      textColor: "#E5E5E5",
      headingColor: "#FFFFFF",
      mutedColor: "#A0A0A0",
      accentColor: "#7AA880",
      accentColor2: "#D4A373",
      marqueeTextColor: "#FFFFFF",

      frameBorderColor: "rgba(255, 255, 255, 0.15)",
      frameBorderHoverColor: "#7AA880",
      frameShadowColor: "rgba(0, 0, 0, 0.5)",

      buttonBackgroundColor: "#FFFFFF",
      buttonTextColor: "#121212",
      buttonHoverBackgroundColor: "#7AA880",
      buttonHoverTextColor: "#FFFFFF",
      cardBorderColor: "rgba(255, 255, 255, 0.1)",

      cursorColor: "#FFFFFF",
      cursorBorderColor: "rgba(255, 255, 255, 0.5)"
    }
  },
  {
    name: "⚡ Cyber OLED & Neon",
    id: "cyber",
    theme: {
      ...DEFAULT_THEME,
      backgroundColor: "#050508",
      cardBackgroundColor: "#0E0E15",
      headerBackgroundColor: "rgba(5, 5, 8, 0.9)",
      footerBackgroundColor: "#020204",
      marqueeBackgroundColor: "#00FF9D",
      preloaderBackgroundColor: "#050508",
      modalBackgroundColor: "#0A0A10",

      textColor: "#E0E6ED",
      headingColor: "#FFFFFF",
      mutedColor: "#6B7280",
      accentColor: "#00FF9D",
      accentColor2: "#00E5FF",
      marqueeTextColor: "#050508",

      fontHeading: "'Syne', sans-serif",
      fontBody: "'Space Grotesk', sans-serif",

      frameBorderColor: "#00FF9D",
      frameBorderWidth: "2px",
      frameBorderRadius: "12px",
      frameBorderHoverColor: "#00E5FF",
      frameShadowColor: "rgba(0, 255, 157, 0.25)",

      buttonBackgroundColor: "#00FF9D",
      buttonTextColor: "#050508",
      buttonHoverBackgroundColor: "#00E5FF",
      buttonHoverTextColor: "#050508",
      buttonBorderRadius: "8px",

      cursorColor: "#00FF9D",
      cursorBorderColor: "#00E5FF"
    }
  },
  {
    name: "🧈 Vanilla & Terracotta",
    id: "vanilla",
    theme: {
      ...DEFAULT_THEME,
      backgroundColor: "#FDFBF7",
      cardBackgroundColor: "#F7F2EA",
      headerBackgroundColor: "rgba(253, 251, 247, 0.88)",
      footerBackgroundColor: "#3D2E28",
      marqueeBackgroundColor: "#C86D51",
      preloaderBackgroundColor: "#3D2E28",

      textColor: "#2B211E",
      headingColor: "#2B211E",
      mutedColor: "#8C7B75",
      accentColor: "#C86D51",
      accentColor2: "#D9A05B",
      marqueeTextColor: "#FFFBF7",

      fontHeading: "'Playfair Display', serif",
      fontBody: "'Outfit', sans-serif",

      frameBorderColor: "rgba(200, 109, 81, 0.3)",
      frameBorderRadius: "24px",
      frameBorderHoverColor: "#C86D51",

      buttonBackgroundColor: "#C86D51",
      buttonTextColor: "#FFFFFF",
      buttonHoverBackgroundColor: "#3D2E28",
      buttonHoverTextColor: "#FFFFFF",

      cursorColor: "#C86D51",
      cursorBorderColor: "rgba(200, 109, 81, 0.4)"
    }
  },
  {
    name: "💎 Luxury Emerald & Gold",
    id: "emerald",
    theme: {
      ...DEFAULT_THEME,
      backgroundColor: "#071B15",
      cardBackgroundColor: "#0D2720",
      headerBackgroundColor: "rgba(7, 27, 21, 0.9)",
      footerBackgroundColor: "#04100D",
      marqueeBackgroundColor: "#D4AF37",
      preloaderBackgroundColor: "#04100D",

      textColor: "#E2ECE9",
      headingColor: "#F4F7F6",
      mutedColor: "#6B8E85",
      accentColor: "#D4AF37",
      accentColor2: "#E6C665",
      marqueeTextColor: "#071B15",

      fontHeading: "'Cinzel', serif",
      fontBody: "'Plus Jakarta Sans', sans-serif",

      frameBorderColor: "#D4AF37",
      frameBorderWidth: "1px",
      frameBorderRadius: "4px",
      frameBorderHoverColor: "#E6C665",
      frameShadowColor: "rgba(212, 175, 55, 0.2)",

      buttonBackgroundColor: "#D4AF37",
      buttonTextColor: "#071B15",
      buttonHoverBackgroundColor: "#E6C665",
      buttonHoverTextColor: "#071B15",
      buttonBorderRadius: "2px",

      cursorColor: "#D4AF37",
      cursorBorderColor: "rgba(212, 175, 55, 0.5)"
    }
  }
];

export const AVAILABLE_FONTS_HEADING = [
  { name: "Cormorant Garamond (Editorial Serif)", value: "'Cormorant Garamond', serif" },
  { name: "Playfair Display (Classic Luxury)", value: "'Playfair Display', serif" },
  { name: "Syne (Modern Avant-Garde)", value: "'Syne', sans-serif" },
  { name: "Cinzel (Architectural Serif)", value: "'Cinzel', serif" },
  { name: "Outfit (Modern Geometric)", value: "'Outfit', sans-serif" },
  { name: "Bodoni Moda (High Fashion)", value: "'Bodoni Moda', serif" },
  { name: "Space Grotesk (Tech Minimal)", value: "'Space Grotesk', sans-serif" },
  { name: "Plus Jakarta Sans (Clean Modern)", value: "'Plus Jakarta Sans', sans-serif" },
  { name: "DM Sans (Balanced Sans)", value: "'DM Sans', sans-serif" },
  { name: "Inter (Ultra Clean)", value: "'Inter', sans-serif" },
  { name: "Roboto (Universal)", value: "'Roboto', sans-serif" }
];

export const AVAILABLE_FONTS_BODY = [
  { name: "DM Sans (Modern Clean)", value: "'DM Sans', sans-serif" },
  { name: "Inter (Neutral Clean)", value: "'Inter', sans-serif" },
  { name: "Outfit (Geometric)", value: "'Outfit', sans-serif" },
  { name: "Space Grotesk (Tech Monospace Feel)", value: "'Space Grotesk', sans-serif" },
  { name: "Plus Jakarta Sans (Friendly Corporate)", value: "'Plus Jakarta Sans', sans-serif" },
  { name: "Roboto (Universal)", value: "'Roboto', sans-serif" },
  { name: "Cormorant Garamond (Editorial Serif)", value: "'Cormorant Garamond', serif" }
];

/**
 * Converts a ThemeConfig object into CSS Custom Properties (CSS variables) object
 */
export function themeToCssVariables(theme: ThemeConfig = {}): Record<string, string> {
  const merged = { ...DEFAULT_THEME, ...theme };
  const vars: Record<string, string> = {};

  if (merged.backgroundColor) vars["--color-bg"] = merged.backgroundColor;
  if (merged.cardBackgroundColor) vars["--color-card-bg"] = merged.cardBackgroundColor;
  if (merged.headerBackgroundColor) vars["--color-header-bg"] = merged.headerBackgroundColor;
  if (merged.footerBackgroundColor) vars["--color-footer-bg"] = merged.footerBackgroundColor;
  if (merged.marqueeBackgroundColor) vars["--color-marquee-bg"] = merged.marqueeBackgroundColor;
  if (merged.preloaderBackgroundColor) vars["--color-preloader-bg"] = merged.preloaderBackgroundColor;
  if (merged.modalBackgroundColor) vars["--color-modal-bg"] = merged.modalBackgroundColor;

  if (merged.textColor) vars["--color-text"] = merged.textColor;
  if (merged.headingColor) vars["--color-heading"] = merged.headingColor;
  if (merged.mutedColor) vars["--color-muted"] = merged.mutedColor;
  if (merged.accentColor) vars["--color-accent"] = merged.accentColor;
  if (merged.accentColor2) vars["--color-accent-2"] = merged.accentColor2;
  if (merged.marqueeTextColor) vars["--color-marquee-text"] = merged.marqueeTextColor;

  if (merged.fontHeading) vars["--font-heading"] = fontVarToFontFamily(merged.fontHeading) || merged.fontHeading;
  if (merged.fontBody) vars["--font-body"] = fontVarToFontFamily(merged.fontBody) || merged.fontBody;
  if (merged.fontHeadingWeight) vars["--font-heading-weight"] = merged.fontHeadingWeight;
  if (merged.headingLetterSpacing) vars["--heading-letter-spacing"] = merged.headingLetterSpacing;

  if (merged.frameBackgroundColor) vars["--color-frame-bg"] = merged.frameBackgroundColor;
  if (merged.frameBorderColor) vars["--color-frame-border"] = merged.frameBorderColor;
  if (merged.frameBorderWidth) vars["--frame-border-width"] = merged.frameBorderWidth;
  if (merged.frameBorderStyle) vars["--frame-border-style"] = merged.frameBorderStyle;
  if (merged.frameBorderRadius) vars["--frame-border-radius"] = merged.frameBorderRadius;
  if (merged.frameShadowColor) vars["--color-frame-shadow"] = merged.frameShadowColor;
  if (merged.frameBorderHoverColor) vars["--color-frame-border-hover"] = merged.frameBorderHoverColor;

  if (merged.buttonBackgroundColor) vars["--color-btn-bg"] = merged.buttonBackgroundColor;
  if (merged.buttonTextColor) vars["--color-btn-text"] = merged.buttonTextColor;
  if (merged.buttonBorderColor) vars["--color-btn-border"] = merged.buttonBorderColor;
  if (merged.buttonHoverBackgroundColor) vars["--color-btn-hover-bg"] = merged.buttonHoverBackgroundColor;
  if (merged.buttonHoverTextColor) vars["--color-btn-hover-text"] = merged.buttonHoverTextColor;
  if (merged.buttonBorderRadius) vars["--btn-border-radius"] = merged.buttonBorderRadius;
  if (merged.cardBorderColor) vars["--color-card-border"] = merged.cardBorderColor;

  if (merged.cursorColor) vars["--color-cursor"] = merged.cursorColor;
  if (merged.cursorBorderColor) vars["--color-cursor-border"] = merged.cursorBorderColor;
  if (merged.grainOpacity !== undefined) vars["--grain-opacity"] = String(merged.grainOpacity);

  return vars;
}
