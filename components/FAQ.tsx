"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import CTAButton from './CTAButton';

const faqs = [
  {
    question: "What is included in the Workday Energy Hacks ebook?",
    answer: "The ebook includes 50+ proven energy-boosting techniques, scientific research on productivity, practical workplace strategies, morning routines, nutrition tips, and movement exercises designed for busy professionals."
  },
  {
    question: "How quickly will I see results?",
    answer: "Many readers report feeling more energized within the first week of implementing our techniques. The strategies are designed for immediate application with progressive improvements over time."
  },
  {
    question: "Is this suitable for remote workers?",
    answer: "Absolutely! The ebook includes specific strategies for remote workers, home office optimization, and techniques for maintaining energy when working from home."
  },
  {
    question: "What format is the ebook available in?",
    answer: "The ebook is available in PDF format, optimized for reading on all devices including smartphones, tablets, and computers. It's also printer-friendly for those who prefer physical copies."
  },
  {
    question: "Do you offer a money-back guarantee?",
    answer: "Yes, we offer a 30-day money-back guarantee. If you're not completely satisfied with the content, we'll provide a full refund, no questions asked."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/20 to-transparent" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Frequently Asked 
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent"> Questions</span>
          </h2>
          <p className="text-xl text-gray-300">
            Get answers to the most common questions about Workday Energy Hacks
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-700/30 transition-colors focus:outline-none focus:ring-4 focus:ring-purple-500/50"
                aria-expanded={openIndex === index}
              >
                <h3 className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </h3>
                <ChevronDown 
                  className={`w-6 h-6 text-purple-400 transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div className={`transition-all duration-300 ${
                openIndex === index 
                  ? 'max-h-96 opacity-100' 
                  : 'max-h-0 opacity-0'
              } overflow-hidden`}>
                <div className="px-8 pb-6">
                  <p className="text-gray-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className={`text-center mt-12 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <CTAButton
            href="https://pay.hotmart.com/J101347062P?bid=1755185266193"
            label="Ready to Transform Your Energy? Get Started Now"
            dataCta="faq"
            variant="secondary"
            className="px-8 py-4 rounded-lg text-lg"
          />
        </div>
      </div>
    </section>
  );
}