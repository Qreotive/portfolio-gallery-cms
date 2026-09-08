"use client";

import { useState } from "react";
import { updateSettings } from "@/app/actions/settings";
import styles from "./SettingsManager.module.css";

// Helper to safely parse initial json strings
function safeParse(jsonStr: string, fallback: any) {
  try {
    return JSON.parse(jsonStr || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

const isCustomFont = (font: string) => font && !font.startsWith("var(");

function FontPreview({ fontName, text, isHeading = false }: { fontName: string, text: string, isHeading?: boolean }) {
  const isCustom = isCustomFont(fontName);
  const url = isCustom && fontName ? `https://fonts.googleapis.com/css2?family=${fontName.replace(/ /g, '+')}:wght@300;400;700&display=swap` : null;

  return (
    <div style={{ marginTop: '0.5rem', padding: '1rem', background: '#f5f5f0', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
      {url && <link href={url} rel="stylesheet" />}
      <div style={{ 
        fontFamily: isCustom ? `'${fontName}', sans-serif` : fontName, 
        fontSize: isHeading ? '2rem' : '1rem',
        fontWeight: isHeading ? 700 : 400
      }}>
        {text}
      </div>
    </div>
  );
}

export default function SettingsManager({ initialSettings }: { initialSettings: any }) {
  const [formData, setFormData] = useState({
    headingFont: initialSettings.headingFont || "var(--font-cormorant)",
    bodyFont: initialSettings.bodyFont || "var(--font-dm-sans)",
    contactEmail: initialSettings.contactEmail || "",
    heroText: initialSettings.heroText || "",
    aboutTitle: initialSettings.aboutTitle || "",
    aboutText: initialSettings.aboutText || "",
    footerTitle: initialSettings.footerTitle || "",
    footerText: initialSettings.footerText || "",
    creditText: initialSettings.creditText || "Crafted by",
    agencyName: initialSettings.agencyName || "Your Studio",
    agencyUrl: initialSettings.agencyUrl || "https://example.com",
    smtpHost: initialSettings.smtpHost || "",
    smtpPort: initialSettings.smtpPort || "",
    smtpUser: initialSettings.smtpUser || "",
    smtpPass: initialSettings.smtpPass || "",
  });

  const [headingMode, setHeadingMode] = useState(isCustomFont(initialSettings.headingFont) ? "custom" : "preset");
  const [bodyMode, setBodyMode] = useState(isCustomFont(initialSettings.bodyFont) ? "custom" : "preset");

  const [footerLinks, setFooterLinks] = useState<{label: string, url: string}[]>(safeParse(initialSettings.footerLinks, []));

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateSettings({
        ...formData,
        footerLinks: JSON.stringify(footerLinks)
      });
      alert("Settings saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.section}>
        <h2>Typography (Fonts)</h2>
        <p className={styles.hint}>Changing these will instantly update the site's typography.</p>
        
        <div className={styles.inputGroup}>
          <label>Heading Font</label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <select 
              value={headingMode} 
              onChange={e => {
                setHeadingMode(e.target.value);
                if (e.target.value === 'preset') setFormData({...formData, headingFont: 'var(--font-cormorant)'});
                if (e.target.value === 'custom') setFormData({...formData, headingFont: 'Oswald'});
              }}
              className={styles.select}
              style={{ width: '150px' }}
            >
              <option value="preset">Preset</option>
              <option value="custom">Google Font</option>
            </select>

            {headingMode === 'preset' ? (
              <select 
                value={formData.headingFont} 
                onChange={e => setFormData({...formData, headingFont: e.target.value})}
                className={styles.select}
                style={{ flex: 1 }}
              >
                <option value="var(--font-cormorant)">Cormorant Garamond (Classic Serif)</option>
                <option value="var(--font-dm-serif)">DM Serif Display (Thick Serif / Editorial)</option>
                <option value="var(--font-playfair)">Playfair Display (Elegant Serif)</option>
                <option value="var(--font-italiana)">Italiana (Modern Serif)</option>
                <option value="var(--font-dm-sans)">DM Sans (Clean Sans-Serif)</option>
                <option value="var(--font-inter)">Inter (Neutral Sans-Serif)</option>
                <option value="var(--font-roboto)">Roboto (Standard Sans-Serif)</option>
              </select>
            ) : (
              <input 
                type="text" 
                value={formData.headingFont} 
                onChange={e => setFormData({...formData, headingFont: e.target.value})}
                placeholder="e.g. Oswald, Montserrat, Lato"
                style={{ flex: 1 }}
              />
            )}
          </div>
          <FontPreview fontName={formData.headingFont} text="YOUR NAME" isHeading={true} />
        </div>

        <div className={styles.inputGroup}>
          <label>Body Text Font</label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <select 
              value={bodyMode} 
              onChange={e => {
                setBodyMode(e.target.value);
                if (e.target.value === 'preset') setFormData({...formData, bodyFont: 'var(--font-dm-sans)'});
                if (e.target.value === 'custom') setFormData({...formData, bodyFont: 'Open Sans'});
              }}
              className={styles.select}
              style={{ width: '150px' }}
            >
              <option value="preset">Preset</option>
              <option value="custom">Google Font</option>
            </select>

            {bodyMode === 'preset' ? (
              <select 
                value={formData.bodyFont} 
                onChange={e => setFormData({...formData, bodyFont: e.target.value})}
                className={styles.select}
                style={{ flex: 1 }}
              >
                <option value="var(--font-dm-sans)">DM Sans (Clean Sans-Serif)</option>
                <option value="var(--font-inter)">Inter (Neutral Sans-Serif)</option>
                <option value="var(--font-roboto)">Roboto (Standard Sans-Serif)</option>
                <option value="var(--font-cormorant)">Cormorant Garamond (Classic Serif)</option>
              </select>
            ) : (
              <input 
                type="text" 
                value={formData.bodyFont} 
                onChange={e => setFormData({...formData, bodyFont: e.target.value})}
                placeholder="e.g. Open Sans, Roboto"
                style={{ flex: 1 }}
              />
            )}
          </div>
          <FontPreview fontName={formData.bodyFont} text="The quick brown fox jumps over the lazy dog." />
        </div>
      </div>

      <div className={styles.section}>
        <h2>Home Page Texts</h2>
        <div className={styles.inputGroup}>
          <label>Hero Title (Top Center Text)</label>
          <input 
            type="text" 
            value={formData.heroText} 
            onChange={e => setFormData({...formData, heroText: e.target.value})} 
            placeholder="YOUR NAME"
          />
        </div>
        <div className={styles.inputGroup}>
          <label>About Board Title</label>
          <input 
            type="text" 
            value={formData.aboutTitle} 
            onChange={e => setFormData({...formData, aboutTitle: e.target.value})} 
          />
        </div>
        <div className={styles.inputGroup}>
          <label>About Board Text</label>
          <textarea 
            value={formData.aboutText} 
            onChange={e => setFormData({...formData, aboutText: e.target.value})}
            rows={4}
          />
        </div>
      </div>

      <div className={styles.section}>
        <h2>Footer Texts</h2>
        <div className={styles.inputGroup}>
          <label>Footer Title</label>
          <input 
            type="text" 
            value={formData.footerTitle} 
            onChange={e => setFormData({...formData, footerTitle: e.target.value})} 
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Footer Text</label>
          <textarea 
            value={formData.footerText} 
            onChange={e => setFormData({...formData, footerText: e.target.value})}
            rows={2}
          />
        </div>
      </div>

      <div className={styles.section}>
        <h2>Credit Section (Bottom Right)</h2>
        <div className={styles.inputGroup}>
          <label>Credit Text</label>
          <input 
            type="text" 
            value={formData.creditText} 
            onChange={e => setFormData({...formData, creditText: e.target.value})} 
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Agency Name</label>
          <input 
            type="text" 
            value={formData.agencyName} 
            onChange={e => setFormData({...formData, agencyName: e.target.value})} 
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Agency URL</label>
          <input 
            type="text" 
            value={formData.agencyUrl} 
            onChange={e => setFormData({...formData, agencyUrl: e.target.value})} 
          />
        </div>
      </div>

      <div className={styles.section}>
        <h2>Footer Links</h2>
        <p className={styles.hint}>Links like Instagram, LinkedIn, Privacy Policy.</p>
        <div className={styles.dynamicList}>
          {footerLinks.map((link, i) => (
            <div key={i} className={styles.dynamicRow}>
              <input 
                type="text" 
                value={link.label}
                placeholder="Label (e.g. Instagram)"
                onChange={e => {
                  const newLinks = [...footerLinks];
                  newLinks[i].label = e.target.value;
                  setFooterLinks(newLinks);
                }}
              />
              <input 
                type="text" 
                value={link.url}
                placeholder="URL (e.g. https://instagram.com/...)"
                onChange={e => {
                  const newLinks = [...footerLinks];
                  newLinks[i].url = e.target.value;
                  setFooterLinks(newLinks);
                }}
              />
              <button type="button" onClick={() => setFooterLinks(footerLinks.filter((_, idx) => idx !== i))} className={styles.removeBtn}>Remove</button>
            </div>
          ))}
          <button type="button" onClick={() => setFooterLinks([...footerLinks, {label: "", url: ""}])} className={styles.addBtn}>+ Add Footer Link</button>
        </div>
      </div>

      <div className={styles.section}>
        <h2>Contact Email</h2>
        <p className={styles.hint}>Where form messages will be sent if you add a contact form.</p>
        <div className={styles.inputGroup}>
          <label>Receiver Email</label>
          <input 
            type="email" 
            required 
            value={formData.contactEmail} 
            onChange={e => setFormData({...formData, contactEmail: e.target.value})} 
          />
        </div>
      </div>

      <div className={styles.section}>
        <h2>SMTP Email Server Settings</h2>
        <p className={styles.hint}>Configure these so the contact form can send emails.</p>
        <div className={styles.inputGroup}>
          <label>SMTP Host (e.g. smtp.gmail.com)</label>
          <input 
            type="text" 
            value={formData.smtpHost} 
            onChange={e => setFormData({...formData, smtpHost: e.target.value})} 
          />
        </div>
        <div className={styles.inputGroup}>
          <label>SMTP Port (e.g. 587 or 465)</label>
          <input 
            type="text" 
            value={formData.smtpPort} 
            onChange={e => setFormData({...formData, smtpPort: e.target.value})} 
          />
        </div>
        <div className={styles.inputGroup}>
          <label>SMTP Username / Email</label>
          <input 
            type="text" 
            value={formData.smtpUser} 
            onChange={e => setFormData({...formData, smtpUser: e.target.value})} 
          />
        </div>
        <div className={styles.inputGroup}>
          <label>SMTP Password / App Password</label>
          <input 
            type="password" 
            value={formData.smtpPass} 
            onChange={e => setFormData({...formData, smtpPass: e.target.value})} 
          />
        </div>
      </div>

      <button type="submit" disabled={loading} className={styles.saveBtn}>
        {loading ? "Saving..." : "Save All Settings"}
      </button>
    </form>
  );
}
