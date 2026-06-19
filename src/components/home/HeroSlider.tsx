/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Info, Award } from 'lucide-react';
import { HERO_SLIDES } from '../../data';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const total = HERO_SLIDES.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 5500);
    return () => clearInterval(timer);
  }, [total]);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % total);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + total) % total);

  return (
    <section className="relative h-full w-full min-h-[440px] md:min-h-[520px] rounded-3xl overflow-hidden group bg-slate-950">
      
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${HERO_SLIDES[current].image}')` }}
        />
      </AnimatePresence>

      {/* Modern High-contrast Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-black/20" />

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8 md:p-10 max-w-2xl text-left z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-3 sm:space-y-4"
          >
            {/* Animated Badge */}
            <span className="inline-flex items-center gap-1 bg-emerald-500/90 text-white backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm border border-emerald-400">
              <Award size={12} className="animate-pulse" />
              {HERO_SLIDES[current].badge}
            </span>

            {/* Title / Header */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight drop-shadow-md">
              {HERO_SLIDES[current].title}
            </h1>

            {/* Subtext */}
            <p className="text-slate-200 text-sm sm:text-base md:text-lg font-medium max-w-xl leading-relaxed drop-shadow-sm">
              {HERO_SLIDES[current].subtitle}
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-2.5 pt-2 sm:pt-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition shadow-lg shadow-emerald-950/20 active:scale-95 cursor-pointer"
              >
                <Info size={16} />
                <span>Learn Our Vision</span>
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 transition cursor-pointer"
              >
                <Play size={14} className="fill-current text-white" />
                <span>Meet the Squad</span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Navigation - Previous & Next Arrow buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/60 hover:bg-emerald-600 border border-slate-700/50 text-white hover:text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hidden sm:flex items-center justify-center cursor-pointer hover:scale-110 z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/60 hover:bg-emerald-600 border border-slate-700/50 text-white hover:text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hidden sm:flex items-center justify-center cursor-pointer hover:scale-110 z-20"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Bullet Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              current === idx ? 'w-6 bg-emerald-500' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
