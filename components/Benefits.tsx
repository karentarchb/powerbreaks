"use client";

import React, { useEffect, useState, useRef } from 'react';
import { Battery, Clock, TrendingUp, Users, BookOpen, Target } from 'lucide-react';

const benefits = [
  {
    icon: Battery,
    title: "Sustained Energy",
    description: "Learn scientifically-backed techniques to maintain consistent energy levels from morning to evening."
  },
  {
    icon: Clock,
    title: "Time Management",
    description: "Optimize your schedule with energy-aware planning that maximizes your productive hours."
  },
  {
    icon: TrendingUp,
    title: "Peak Performance",
    description: "Discover how to align your most demanding tasks with your natural energy peaks."
  },
  {
    icon: Users,
    title: "Team Leadership",
    description: "Apply energy management principles to boost your team's collective productivity."
  },
  {
    icon: BookOpen,
    title: "Actionable Insights",
    description: "Get 50+ practical strategies you can implement immediately in your daily routine."
  },
  {
    icon: Target,
    title: "Proven Results",
    description: "Based on research from leading productivity experts and workplace psychology studies."
  }
];

export default function Benefits() {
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

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 to-purple-900/20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Why Choose 
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Workday Energy Hacks?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transform your workday with evidence-based strategies that have helped thousands of professionals reclaim their energy and productivity.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className={`group bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:transform hover:scale-105 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-xl group-hover:from-purple-600/30 group-hover:to-blue-600/30 transition-all duration-300">
                    <Icon className="w-8 h-8 text-purple-400 group-hover:text-purple-300" />
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-purple-300 transition-colors">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
        
        <div className={`text-center mt-16 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-gradient-to-r from-gray-800/80 to-purple-900/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">What You'll Get Inside</h3>
            <div className="grid sm:grid-cols-2 gap-6 text-left">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0" />
                  <span>Morning energy optimization routines</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0" />
                  <span>Nutrition strategies for sustained focus</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0" />
                  <span>Micro-break techniques that actually work</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0" />
                  <span>Workspace design for energy enhancement</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0" />
                  <span>Energy management frameworks</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0" />
                  <span>Recovery strategies for busy professionals</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}