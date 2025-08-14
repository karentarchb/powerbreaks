'use client';

import React from 'react';

type Props = {
  href: string;
  label: string;
  dataCta?: string;
  className?: string;
  variant?: 'primary' | 'secondary';
};

export default function CTAButton({ 
  href, 
  label, 
  dataCta, 
  className = '',
  variant = 'primary'
}: Props) {
  const handleClick = () => {
    // Analytics tracking
    if (typeof window !== 'undefined') {
      (window as any).dataLayer?.push({ 
        event: 'cta_click', 
        cta: dataCta ?? 'unknown' 
      });
    }
    
    // Open Hotmart link in new tab
    window.open(href, '_blank');
  };

  const baseClasses = variant === 'primary' 
    ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500/50"
    : "bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-500/50";

  return (
    <button
      onClick={handleClick}
      data-cta={dataCta}
      className={`${baseClasses} ${className}`}
    >
      {label}
    </button>
  );
}