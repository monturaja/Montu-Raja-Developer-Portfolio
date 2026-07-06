'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/helpers';

export default function Button({
  children,
  className,
  variant = 'primary', // 'primary', 'secondary', 'outline', 'glass', 'danger'
  size = 'md', // 'sm', 'md', 'lg'
  type = 'button',
  onClick,
  disabled = false,
  isLoading = false,
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary text-black hover:bg-cyan-400 font-semibold shadow-[0_4px_20px_-4px_rgba(6,182,212,0.5)] active:scale-95',
    secondary: 'bg-secondary text-white hover:bg-violet-600 shadow-[0_4px_20px_-4px_rgba(139,92,246,0.5)] active:scale-95',
    outline: 'border border-primary/40 bg-transparent text-primary hover:bg-primary/10 active:scale-95',
    glass: 'bg-white/5 border border-white/10 text-white backdrop-blur-md hover:bg-white/10 hover:border-white/20 active:scale-95',
    danger: 'bg-red-500 text-white hover:bg-red-600 shadow-[0_4px_20px_-4px_rgba(239,68,68,0.5)] active:scale-95'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base'
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      onClick={onClick}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading...
        </>
      ) : (
        children
      )}
    </motion.button>
  );
}
