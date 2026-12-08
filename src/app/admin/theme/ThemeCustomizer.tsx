"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  ThemeConfig, 
  DEFAULT_THEME, 
  PRESET_THEMES, 
  AVAILABLE_FONTS_HEADING, 
  AVAILABLE_FONTS_BODY,
  themeToCssVariables 
} from "@/lib/theme";
import { updateSettings } from "@/app/actions/settings";
import styles from "./ThemeCustomizer.module.css";

export default function ThemeCustomizer({ initialTheme }: { initialTheme: ThemeConfig }) {
  const [theme, setTheme] = useState<ThemeConfig>(() => ({
    ...DEFAULT_THEME,
    ...initialTheme
  }));

  const [activeTab, setActiveTab] = useState<"backgrounds" | "frames" | "typography" | "buttons" | "effects">("backgrounds");
  const [previewPage, setPreviewPage] = useState<string>("/");
  const [loading, setLoading] = useState<boolean>(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Send real-time CSS variable updates to the preview iframe
  useEffect(() => {
    if (!iframeRef.current || !iframeRef.current.contentWindow) return;
    const vars = themeToCssVariables(theme);
    iframeRef.current.contentWindow.postMessage(
      { type: "THEME_UPDATE", cssVars: vars, theme },
      window.location.origin
    );
  }, [theme, previewPage]);

  const handleChange = (key: keyof ThemeConfig, value: any) => {
    setTheme(prev => ({ ...prev, [key]: value }));
  };

  const applyPreset = (presetTheme: ThemeConfig) => {
    setTheme({ ...presetTheme });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateSettings({
        themeConfig: JSON.stringify(theme)
      });
      alert("🎉 Tema ayarları tüm sitede başarıyla kaydedildi!");
    } catch (err: any) {
      alert("Hata oluştu: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (confirm("Tüm tema ve görsel ayarları varsayılana sıfırlansın mı?")) {
      setTheme({ ...DEFAULT_THEME });
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1>Portfolio - Görsel Tema & Eleman Düzenleyici</h1>
          <p>Elementor tarzı canlı önizleme ile tüm sayfaların, fotoğraf çerçevelerinin, fontların ve renklerin tasarımı</p>
        </div>
        <div className={styles.actionGroup}>
          <select 
            value={previewPage} 
            onChange={(e) => setPreviewPage(e.target.value)}
            className={styles.previewPageSelect}
          >
            <option value="/">Önizleme: Portfolyo Galeri (Home)</option>
          </select>
          <button type="button" onClick={handleReset} className={styles.resetBtn}>
            Sıfırla
          </button>
          <button type="button" onClick={handleSave} disabled={loading} className={styles.saveBtn}>
            {loading ? "Kaydediliyor..." : "Tüm Değişiklikleri Kaydet"}
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className={styles.customizerLayout}>
        {/* Sidebar Controls */}
        <div className={styles.sidebarPanel}>
          {/* Preset Selector Bar */}
          <div className={styles.presetsBar}>
            <h3>Hazır Tasarım Temaları (Presets)</h3>
            <div className={styles.presetList}>
              {PRESET_THEMES.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.theme)}
                  className={styles.presetBtn}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className={styles.tabsHeader}>
            <button
              type="button"
              className={`${styles.tabBtn} ${activeTab === "backgrounds" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("backgrounds")}
            >
              🎨 Renkler & BG
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${activeTab === "frames" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("frames")}
            >
              🖼️ Çerçeveler
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${activeTab === "typography" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("typography")}
            >
              🔤 Fontlar & Yazı
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${activeTab === "buttons" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("buttons")}
            >
              🔘 Butonlar
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${activeTab === "effects" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("effects")}
            >
              🎯 İmleç & Efekt
            </button>
          </div>

          {/* Controls Tab Body */}
          <div className={styles.tabContent}>
            {activeTab === "backgrounds" && (
              <>
                <div className={styles.controlGroup}>
                  <label>Genel Sayfa Arka Plan Rengi (--color-bg)</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.backgroundColor || "#F4EFEA"} 
                      onChange={e => handleChange("backgroundColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.backgroundColor || ""} 
                      onChange={e => handleChange("backgroundColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Kart & Bölüm Arka Plan Rengi (--color-card-bg)</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.cardBackgroundColor || "#EAE3DC"} 
                      onChange={e => handleChange("cardBackgroundColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.cardBackgroundColor || ""} 
                      onChange={e => handleChange("cardBackgroundColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Üst Menü (Header) Arka Plan Rengi</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.headerBackgroundColor?.startsWith("rgba") ? "#F4EFEA" : (theme.headerBackgroundColor || "#F4EFEA")} 
                      onChange={e => handleChange("headerBackgroundColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.headerBackgroundColor || ""} 
                      onChange={e => handleChange("headerBackgroundColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Alt Menü (Footer) Arka Plan Rengi</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.footerBackgroundColor || "#3D212A"} 
                      onChange={e => handleChange("footerBackgroundColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.footerBackgroundColor || ""} 
                      onChange={e => handleChange("footerBackgroundColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Açılış Ekranı (Preloader) Arka Plan Rengi</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.preloaderBackgroundColor || "#3D212A"} 
                      onChange={e => handleChange("preloaderBackgroundColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.preloaderBackgroundColor || ""} 
                      onChange={e => handleChange("preloaderBackgroundColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>
              </>
            )}

            {activeTab === "frames" && (
              <>
                <div className={styles.controlGroup}>
                  <label>Fotoğraf Çerçevesi Çizgi Rengi (Frame Border)</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.frameBorderColor?.startsWith("rgba") ? "#5C323E" : (theme.frameBorderColor || "#5C323E")} 
                      onChange={e => handleChange("frameBorderColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.frameBorderColor || ""} 
                      onChange={e => handleChange("frameBorderColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Üzerine Gelince (Hover) Çerçeve Rengi</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.frameBorderHoverColor || "#8B2942"} 
                      onChange={e => handleChange("frameBorderHoverColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.frameBorderHoverColor || ""} 
                      onChange={e => handleChange("frameBorderHoverColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Çerçeve Kalınlığı ({theme.frameBorderWidth || "1px"})</label>
                  <select 
                    value={theme.frameBorderWidth || "1px"} 
                    onChange={e => handleChange("frameBorderWidth", e.target.value)}
                    className={styles.selectInput}
                  >
                    <option value="0px">0px (Çerçevesiz)</option>
                    <option value="1px">1px (İnce İnce Çerçeve)</option>
                    <option value="2px">2px (Belirgin Çerçeve)</option>
                    <option value="3px">3px (Orta Çerçeve)</option>
                    <option value="4px">4px (Kalın Çerçeve)</option>
                    <option value="6px">6px (Vurgulu Kalın)</option>
                    <option value="8px">8px (Sanat Galerisi Tarzı)</option>
                    <option value="12px">12px (Ultra Kalın Çerçeve)</option>
                  </select>
                </div>

                <div className={styles.controlGroup}>
                  <label>Çerçeve Çizgi Tarzı (Border Style)</label>
                  <select 
                    value={theme.frameBorderStyle || "solid"} 
                    onChange={e => handleChange("frameBorderStyle", e.target.value)}
                    className={styles.selectInput}
                  >
                    <option value="solid">Solid (Düz Çizgi)</option>
                    <option value="dashed">Dashed (Kesikli Çizgi)</option>
                    <option value="dotted">Dotted (Noktalı Çizgi)</option>
                    <option value="double">Double (Çift Çizgi)</option>
                  </select>
                </div>

                <div className={styles.controlGroup}>
                  <label>Çerçeve Köşe Yuvarlama / Border Radius ({theme.frameBorderRadius || "20px"})</label>
                  <select 
                    value={theme.frameBorderRadius || "20px"} 
                    onChange={e => handleChange("frameBorderRadius", e.target.value)}
                    className={styles.selectInput}
                  >
                    <option value="0px">0px (Tam Dikdörtgen / Keskin)</option>
                    <option value="4px">4px (Hafif Yumuşak)</option>
                    <option value="8px">8px (Zarif Modern)</option>
                    <option value="16px">16px (Modern Yuvarlak)</option>
                    <option value="24px">24px (Derin Yuvarlak)</option>
                    <option value="50px">50px (Kapsül Köşeler)</option>
                  </select>
                </div>

                <div className={styles.controlGroup}>
                  <label>Çerçeve Gölge / Glow Rengi</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.frameShadowColor?.startsWith("rgba") ? "#000000" : (theme.frameShadowColor || "#000000")} 
                      onChange={e => handleChange("frameShadowColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.frameShadowColor || ""} 
                      onChange={e => handleChange("frameShadowColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Fotoğraf Paspartu / Arka Plan Rengi</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.frameBackgroundColor === "transparent" ? "#000000" : (theme.frameBackgroundColor || "#000000")} 
                      onChange={e => handleChange("frameBackgroundColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.frameBackgroundColor || ""} 
                      onChange={e => handleChange("frameBackgroundColor", e.target.value)} 
                      className={styles.textInput}
                      placeholder="transparent veya #ffffff"
                    />
                  </div>
                </div>
              </>
            )}

            {activeTab === "typography" && (
              <>
                <div className={styles.controlGroup}>
                  <label>Başlık Yazı Tipi (Heading Font)</label>
                  <select 
                    value={theme.fontHeading || AVAILABLE_FONTS_HEADING[0].value}
                    onChange={e => handleChange("fontHeading", e.target.value)}
                    className={styles.selectInput}
                  >
                    {AVAILABLE_FONTS_HEADING.map(font => (
                      <option key={font.value} value={font.value}>{font.name}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.controlGroup}>
                  <label>Metin Yazı Tipi (Body Font)</label>
                  <select 
                    value={theme.fontBody || AVAILABLE_FONTS_BODY[0].value}
                    onChange={e => handleChange("fontBody", e.target.value)}
                    className={styles.selectInput}
                  >
                    {AVAILABLE_FONTS_BODY.map(font => (
                      <option key={font.value} value={font.value}>{font.name}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.controlGroup}>
                  <label>Başlık Rengi (--color-heading)</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.headingColor || "#5C323E"} 
                      onChange={e => handleChange("headingColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.headingColor || ""} 
                      onChange={e => handleChange("headingColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Ana Metin Rengi (--color-text)</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.textColor || "#5C323E"} 
                      onChange={e => handleChange("textColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.textColor || ""} 
                      onChange={e => handleChange("textColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Soluk / İkincil Metin Rengi (--color-muted)</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.mutedColor || "#907B7F"} 
                      onChange={e => handleChange("mutedColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.mutedColor || ""} 
                      onChange={e => handleChange("mutedColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Vurgu Rengi 1 (--color-accent)</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.accentColor || "#8B2942"} 
                      onChange={e => handleChange("accentColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.accentColor || ""} 
                      onChange={e => handleChange("accentColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Başlık Kalınlığı (Weight: {theme.fontHeadingWeight || "700"})</label>
                  <select 
                    value={theme.fontHeadingWeight || "700"}
                    onChange={e => handleChange("fontHeadingWeight", e.target.value)}
                    className={styles.selectInput}
                  >
                    <option value="300">300 (Light / İnce)</option>
                    <option value="400">400 (Regular / Normal)</option>
                    <option value="500">500 (Medium)</option>
                    <option value="600">600 (Semi-Bold)</option>
                    <option value="700">700 (Bold / Kalın)</option>
                    <option value="800">800 (Extra Bold)</option>
                  </select>
                </div>
              </>
            )}

            {activeTab === "buttons" && (
              <>
                <div className={styles.controlGroup}>
                  <label>Buton Arka Plan Rengi</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.buttonBackgroundColor || "#5C323E"} 
                      onChange={e => handleChange("buttonBackgroundColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.buttonBackgroundColor || ""} 
                      onChange={e => handleChange("buttonBackgroundColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Buton Yazı Rengi</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.buttonTextColor || "#F4EFEA"} 
                      onChange={e => handleChange("buttonTextColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.buttonTextColor || ""} 
                      onChange={e => handleChange("buttonTextColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Buton Hover Arka Plan Rengi</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.buttonHoverBackgroundColor || "#8B2942"} 
                      onChange={e => handleChange("buttonHoverBackgroundColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.buttonHoverBackgroundColor || ""} 
                      onChange={e => handleChange("buttonHoverBackgroundColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Buton Hover Yazı Rengi</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.buttonHoverTextColor || "#FFFFFF"} 
                      onChange={e => handleChange("buttonHoverTextColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.buttonHoverTextColor || ""} 
                      onChange={e => handleChange("buttonHoverTextColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Buton Köşe Yuvarlama ({theme.buttonBorderRadius || "50px"})</label>
                  <select 
                    value={theme.buttonBorderRadius || "50px"}
                    onChange={e => handleChange("buttonBorderRadius", e.target.value)}
                    className={styles.selectInput}
                  >
                    <option value="0px">0px (Keskin Dikdörtgen)</option>
                    <option value="6px">6px (Hafif Yuvarlak)</option>
                    <option value="12px">12px (Modern Yuvarlak)</option>
                    <option value="50px">50px (Kapsül Buton)</option>
                  </select>
                </div>
              </>
            )}

            {activeTab === "effects" && (
              <>
                <div className={styles.controlGroup}>
                  <label>Özel İmleç İç Nokta Rengi (--color-cursor)</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.cursorColor || "#8B2942"} 
                      onChange={e => handleChange("cursorColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.cursorColor || ""} 
                      onChange={e => handleChange("cursorColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Özel İmleç Dış Halka Rengi (--color-cursor-border)</label>
                  <div className={styles.colorInputWrapper}>
                    <input 
                      type="color" 
                      value={theme.cursorBorderColor?.startsWith("rgba") ? "#8B2942" : (theme.cursorBorderColor || "#8B2942")} 
                      onChange={e => handleChange("cursorBorderColor", e.target.value)} 
                      className={styles.colorPicker}
                    />
                    <input 
                      type="text" 
                      value={theme.cursorBorderColor || ""} 
                      onChange={e => handleChange("cursorBorderColor", e.target.value)} 
                      className={styles.textInput}
                    />
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <label>Film Doku Efekti (Grain Opacity): {theme.grainOpacity || "0.04"}</label>
                  <input 
                    type="range" 
                    min="0" 
                    max="0.20" 
                    step="0.01" 
                    value={theme.grainOpacity || "0.04"}
                    onChange={e => handleChange("grainOpacity", e.target.value)}
                    className={styles.rangeInput}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Live Preview Panel */}
        <div className={styles.previewPanel}>
          <div className={styles.previewHeader}>
            <div>
              <span className={styles.previewDot}></span>
              Canlı Önizleme Modu: <strong>{previewPage}</strong>
            </div>
            <div>📱 Tam Duyarlı Canlı Görünüm</div>
          </div>
          <div className={styles.iframeWrapper}>
            <iframe 
              ref={iframeRef} 
              src={previewPage} 
              title="Site Live Theme Preview"
              className={styles.previewIframe}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
