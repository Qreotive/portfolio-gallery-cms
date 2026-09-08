import React from 'react';

interface SocialIconProps {
  label: string;
  className?: string;
}

export default function SocialIcon({ label, className }: SocialIconProps) {
  const normalized = label.toLowerCase().trim();

  switch (normalized) {
    case 'instagram':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px' }}>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      );
    case 'linkedin':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px' }}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
          <rect x="2" y="9" width="4" height="12"></rect>
          <circle cx="4" cy="4" r="2"></circle>
        </svg>
      );
    case 'behance':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ width: '24px', height: '24px' }}>
          <path d="M8.2 8.7c.6 0 1.2.1 1.7.3.5.2.9.6 1.1 1 .3.4.4.9.4 1.5 0 .5-.1.9-.3 1.3-.2.4-.4.7-.8.9.5.1.8.4 1.1.7.2.3.4.7.4 1.2 0 .6-.2 1.2-.5 1.7-.3.5-.8.9-1.4 1.2-.6.3-1.3.4-2.1.4H2.4V8.7h5.8zm-.8 3.9c.4 0 .8-.1 1.1-.3.3-.2.4-.5.4-1 0-.4-.1-.8-.4-1-.3-.2-.6-.3-1.1-.3H4.8v2.6h2.6zm.5 4.3c.5 0 .9-.1 1.2-.4.3-.3.4-.6.4-1.1 0-.5-.1-.8-.4-1.1-.3-.3-.7-.4-1.2-.4H4.8v3h3.4zM22 14.5c0-.9-.2-1.7-.6-2.4-.4-.7-1-1.2-1.7-1.5-.7-.3-1.5-.5-2.3-.5-.9 0-1.7.2-2.4.6-.7.4-1.3.9-1.7 1.6-.4.7-.6 1.5-.6 2.4s.2 1.7.6 2.4c.4.7 1 1.2 1.7 1.6.7.4 1.5.6 2.5.6 1.1 0 1.9-.2 2.6-.7.7-.5 1.2-1.2 1.4-2.1h-2.3c-.1.3-.3.5-.6.6-.3.2-.6.2-1.1.2-.6 0-1.1-.2-1.4-.5-.3-.3-.5-.9-.5-1.5h6.4c0-.1 0-.4 0-.7zm-4.7-2.6c.5 0 .9.2 1.2.5.3.3.4.7.4 1.2h-3.2c.1-.5.3-.9.6-1.2.3-.3.7-.5 1-.5z"/>
          <path d="M15.5 8h4.5v1.5h-4.5z"/>
        </svg>
      );
    case 'dribbble':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px' }}>
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"></path>
        </svg>
      );
    case 'twitter':
    case 'x':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px' }}>
          <path d="M4 4l11.733 16h4.267l-11.733 -16z"></path>
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path>
        </svg>
      );
    case 'facebook':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px' }}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
        </svg>
      );
    default:
      return <span>{label}</span>;
  }
}
