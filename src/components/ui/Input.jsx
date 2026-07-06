'use client';

import { cn } from '@/lib/helpers';

export default function Input({
  label,
  id,
  type = 'text',
  rows = 4,
  error,
  className,
  ...props
}) {
  const isTextArea = type === 'textarea';
  const isSelect = type === 'select';
  
  const inputStyles = cn(
    'w-full px-4 py-3 rounded-lg border bg-slate-950/40 text-white placeholder-gray-500 focus:outline-none transition-all duration-200',
    error 
      ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
      : 'border-white/10 focus:border-primary focus:ring-1 focus:ring-primary',
    className
  );

  return (
    <div className="w-full flex flex-col gap-1.5 text-left">
      {label && (
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          {label}
        </label>
      )}
      
      {isTextArea ? (
        <textarea
          id={id}
          rows={rows}
          className={inputStyles}
          {...props}
        />
      ) : isSelect ? (
        <select
          id={id}
          className={inputStyles}
          {...props}
        />
      ) : (
        <input
          id={id}
          type={type}
          className={inputStyles}
          {...props}
        />
      )}
      
      {error && (
        <span className="text-xs text-red-500 font-medium">
          {error}
        </span>
      )}
    </div>
  );
}
