"use client";

import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, Download, Zap } from 'lucide-react';
import CTAButton from './CTAButton';
import Image from 'next/image'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-gray-900/20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="text-gray-300 text-sm">Trusted by 56,700+ professionals</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Master Your
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"> Workday Energy</span>
          </h1>

          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Discover scientifically-proven strategies to maintain peak energy levels throughout your workday. Transform your productivity with actionable techniques that actually work.
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 text-gray-300">
              <Download className="w-5 h-5 text-green-400" />
              <span>Instant Digital Download</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span>+ Energy Hacks</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="group">
              <CTAButton
                href="https://pay.hotmart.com/J101347062P?bid=1755185266193"
                label="Get Your Copy Now"
                dataCta="hero"
                className="px-8 py-4 rounded-lg text-lg flex items-center justify-center gap-2"
              />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-gray-400 text-sm">15-day money-back guarantee</p>
              <p className="text-gray-400 text-sm">✓ Instant access after purchase</p>
            </div>
          </div>
        </div>

        {/* Ebook Preview */}
        <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 blur-2xl rounded-3xl transform rotate-6" />
            <Image
              src="/assets/venta.jpg"
              alt="Workday Energy Hacks eBook cover"
              className="relative w-full max-w-md mx-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
              width={600}
              height={800}
              sizes="(max-width: 800px) 90vw, 600px"
            />
            <div className="absolute -top-4 -right-4 bg-yellow-400 text-black px-4 py-2 rounded-full font-bold text-sm animate-bounce">
              Best Seller!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}