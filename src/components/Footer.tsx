"use client";

import React, { useState } from 'react';
import styles from './Footer.module.css';
import SocialIcon from './SocialIcon';

interface FooterProps {
  footerLinks?: { label: string; url: string }[];
  footerTitle?: string;
  footerText?: string;
  contactEmail?: string;
  creditText?: string;
  agencyName?: string;
  agencyUrl?: string;
}

const Footer: React.FC<FooterProps> = ({ 
  footerLinks = [],
  footerTitle = "Let's work together.",
  footerText = "Open for commissions and creative collaborations.",
  contactEmail = "hello@example.com",
  creditText = "Crafted by",
  agencyName = "Your Studio",
  agencyUrl = "https://example.com"
}) => {
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('loading');
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch (err) {
      setFormStatus('error');
    }
  };
  
  return (
    <footer className={styles.footer}>
      <div className={styles.gridContainer}>
        <div className={styles.leftColumn}>
          <h3>{footerTitle}</h3>
          <p>{footerText}</p>
          
          <a href={`mailto:${contactEmail}`} className={styles.emailLink}>
            <span className={styles.emailText}>{contactEmail}</span>
            <div className={styles.emailArrow}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </a>
        </div>

        <div className={styles.rightColumn}>
          <form className={styles.nicheForm} onSubmit={handleFormSubmit}>
            <div className={styles.inputGroup}>
              <input type="text" className={styles.input} placeholder=" " required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              <label className={styles.label}>Name</label>
            </div>
            <div className={styles.inputGroup}>
              <input type="email" className={styles.input} placeholder=" " required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              <label className={styles.label}>Email</label>
            </div>
            <div className={styles.inputGroup}>
              <textarea className={styles.textarea} placeholder=" " required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
              <label className={styles.label}>Message</label>
            </div>
            <button type="submit" className={styles.submitBtn} disabled={formStatus === 'loading'}>
              {formStatus === 'loading' ? 'Sending...' : formStatus === 'success' ? 'Sent!' : 'Send Message'}
            </button>
            {formStatus === 'error' && <p style={{ color: 'red', marginTop: '0.5rem', fontSize: '0.9rem' }}>Failed to send message. Please try again.</p>}
          </form>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p className={styles.copyright}>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        
        <div className={styles.socialLogos}>
          {footerLinks.map((link, idx) => (
            <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label={link.label} title={link.label}>
              <SocialIcon label={link.label} />
            </a>
          ))}
        </div>

        <div className={styles.agencyCredit}>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={styles.backToTopBtn}
            aria-label="Back to Top"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
            <span>Top</span>
          </button>
          
          <div className={styles.creditDivider}></div>
          
          <span className={styles.creditText}>{creditText}</span>
          <a 
            href={agencyUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.agencyLink}
          >
            <span className={styles.agencyNameText}>{agencyName}</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
