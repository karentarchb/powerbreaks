"use client";

import React, { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';

export default function StickyCtaButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Show button after scrolling past the first viewport
      setIsVisible(scrollPosition > windowHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-2/1 transform -translate-x-2/1 z-50">
      <button
        data-cta="sticky"
        onClick={() => window.open('https://pay.hotmart.com/J101347062P?bid=1755185266193', '_blank')}
        className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-full font-semibold shadow-2xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500/50 animate-bounce"
        style={{ animationDuration: '2s' }}
      >
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-5 h-5" />
          <span>Buy Now!</span>
        </div>
      </button>
    </div>
  );
}