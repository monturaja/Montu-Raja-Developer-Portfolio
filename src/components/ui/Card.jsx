'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/helpers';

export default function Card({
  children,
  className,
  hoverable = true,
  onClick,
  ...props
}) {
  const Component = onClick ? 'button' : 'div';
  const classNames = cn(
    'bg-glass rounded-xl p-6 relative overflow-hidden transition-all duration-300 text-left border border-white/5',
    hoverable && 'hover:border-transparent hover:shadow-[0_10px_40px_-15px_rgba(6,182,212,0.2)] group hologram-border',
    onClick && 'cursor-pointer w-full focus:outline-none focus:ring-2 focus:ring-primary/50',
    className
  );

  const cardContent = (
    <>
      {/* Decorative top corner glow */}
      {hoverable && (
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      )}
      {children}
    </>
  );

  if (onClick) {
    return (
      <motion.button
        whileHover={hoverable ? { y: -4 } : {}}
        onClick={onClick}
        className={classNames}
        {...props}
      >
        {cardContent}
      </motion.button>
    );
  }

  return (
    <motion.div
      whileHover={hoverable ? { y: -4 } : {}}
      className={classNames}
      {...props}
    >
      {cardContent}
    </motion.div>
  );
}
