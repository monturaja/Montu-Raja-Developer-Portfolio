'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import Container from '@/components/common/Container';
import SectionTitle from '@/components/common/SectionTitle';
import Card from '@/components/ui/Card';
import { testimonialsData } from '@/data/testimonials';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const current = testimonialsData[currentIndex];

  return (
    <section className="py-24 bg-slate-950/80 relative overflow-hidden">
      {/* Decorative backdrop spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-secondary/5 blur-[80px] pointer-events-none" />

      <Container>
        <SectionTitle
          title="Client Feedback"
          subtitle="Testimonials from product managers, founders, and engineering leads who have worked with me."
        />

        <div className="max-w-3xl mx-auto relative px-4 sm:px-12">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="bg-glass border-white/5 p-8 md:p-12 relative flex flex-col items-center text-center">
                {/* Quote Icon */}
                <div className="absolute top-6 left-6 text-primary/10 pointer-events-none">
                  <Quote className="w-16 h-16 transform -rotate-12" />
                </div>

                {/* Rating stars */}
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote body */}
                <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-medium mb-8 max-w-xl italic">
                  "{current.feedback}"
                </p>

                {/* Profile row */}
                <div className="flex flex-col items-center">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-14 h-14 rounded-full object-cover border border-white/25 shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-3"
                  />
                  <h4 className="text-white font-bold font-display text-base">
                    {current.name}
                  </h4>
                  <p className="text-xs text-gray-500 font-semibold">
                    {current.role} &bull; <span className="text-primary">{current.company}</span>
                  </p>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex justify-center gap-4 mt-8 sm:absolute sm:inset-y-0 sm:left-0 sm:right-0 sm:justify-between sm:items-center sm:mt-0 sm:pointer-events-none">
            
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all focus:outline-none sm:pointer-events-auto shadow-lg backdrop-blur-md"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all focus:outline-none sm:pointer-events-auto shadow-lg backdrop-blur-md"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            
          </div>

        </div>
      </Container>
    </section>
  );
}
