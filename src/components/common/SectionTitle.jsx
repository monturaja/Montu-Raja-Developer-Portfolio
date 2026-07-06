'use client';

import { motion } from 'framer-motion';

export default function SectionTitle({ title, subtitle, align = 'center' }) {
  const alignStyles = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  };

  return (
    <div className={`flex flex-col mb-12 md:mb-16 ${alignStyles[align]}`}>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white">
          {title}
        </h2>
        {/* Neon Pulsing Indicator */}
        <div className="mt-4 flex gap-1 h-1 w-24 bg-gradient-to-r from-primary to-secondary rounded-full overflow-hidden shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
      </motion.div>
      
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-base md:text-lg text-gray-400 max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
