"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 100);

      // Update active section based on scroll position
      const sections = ['home', 'benefits', 'faq', 'contact'];
      const sectionElements = sections.map(id => document.getElementById(id));
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = sectionElements[i];
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  const handlePurchase = () => {
    window.open('https://pay.hotmart.com/J101347062P?bid=1755185266193', '_blank');
  };

  return (
    <>
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
        <div className={`transition-all duration-500 ${
          isScrolled 
            ? 'bg-gray-900/95 backdrop-blur-md border-b border-gray-700/50 shadow-2xl' 
            : 'bg-transparent'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">PowerBreaks</span>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className={`px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 rounded-md ${
                      activeSection === item.href.replace('#', '')
                        ? 'text-purple-400'
                        : 'text-gray-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  data-cta="nav"
                  onClick={() => window.open('https://pay.hotmart.com/J101347062P?bid=1755185266193', '_blank')}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500/50"
                >
                  Buy Now
                </button>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="text-gray-300 hover:text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  aria-label="Toggle mobile menu"
                >
                  {isMobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className={`md:hidden transition-all duration-300 ${
            isMobileMenuOpen 
              ? 'max-h-64 opacity-100' 
              : 'max-h-0 opacity-0'
          } overflow-hidden`}>
            <div className={`px-4 py-4 space-y-2 border-t border-gray-700/50 ${
              isScrolled 
                ? 'bg-gray-800/95 backdrop-blur-md' 
                : 'bg-gray-900/95 backdrop-blur-md'
            }`}>
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={`block w-full text-left px-3 py-2 text-base font-medium transition-colors duration-200 hover:text-purple-400 hover:bg-gray-700/50 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500/50 ${
                    activeSection === item.href.replace('#', '')
                      ? 'text-purple-400 bg-gray-700/30'
                      : 'text-gray-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                data-cta="nav-mobile"
                onClick={() => window.open('https://pay.hotmart.com/J101347062P?bid=1755185266193', '_blank')}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg font-semibold text-base transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/50 mt-4"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}