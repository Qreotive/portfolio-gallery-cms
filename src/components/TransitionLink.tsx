"use client";

import { useRouter } from 'next/navigation';
import React from 'react';
import Link from 'next/link';

interface TransitionLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  onMouseEnter?: (e: React.MouseEvent) => void;
  onMouseLeave?: (e: React.MouseEvent) => void;
}

export default function TransitionLink({ href, children, className, onClick, onMouseEnter, onMouseLeave }: TransitionLinkProps) {
  const router = useRouter();

  const handleTransition = (e: React.MouseEvent) => {
    if (onClick) onClick(e);

    // If it's the current page, just do nothing or scroll to top
    if (window.location.pathname === href) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Trigger the Preloader immediately BEFORE routing
    window.dispatchEvent(new Event('show-preloader'));
  };

  return (
    <Link 
      href={href} 
      className={className} 
      onClick={handleTransition}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      prefetch={true}
    >
      {children}
    </Link>
  );
}
