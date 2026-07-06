'use client';

import { usePathname } from 'next/navigation';
import { Menu, Bell, Search } from 'lucide-react';
import { Github } from '@/components/common/Icons';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DEVELOPER_INFO } from '@/utils/constants';

export default function Header({ onMenuClick }) {
  const pathname = usePathname();
  const [showNotifications, setShowNotifications] = useState(false);

  // Derive page name from pathname
  const getPageName = () => {
    switch (pathname) {
      case '/': return 'Overview';
      case '/projects': return 'Featured Work';
      case '/about': return 'Professional Journey';
      case '/contact': return 'Get in Touch';
      default: return 'Page Details';
    }
  };

  const notifications = [
    { id: 1, text: '🎉 Welcome to my dashboard-style portfolio!', time: 'Just now' },
    { id: 2, text: '🔥 Zenith SaaS Dashboard updated inside projects.', time: '2 hours ago' },
    { id: 3, text: '🟢 Available for consulting and fullstack roles.', time: '1 day ago' },
  ];

  return (
    <header className="h-16 shrink-0 bg-slate-900/80 backdrop-blur-xl border-b border-white/5 px-6 flex items-center justify-between sticky top-0 z-30 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.3)]">
      
      {/* Left section: Hamburger & Breadcrumbs */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white md:hidden hover:border-white/20 transition-all focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 font-bold tracking-wider uppercase">
          <span>Console</span>
          <span>/</span>
          <span className="text-primary text-glow-primary">{getPageName()}</span>
        </div>
      </div>

      {/* Right section: Search & Actions */}
      <div className="flex items-center gap-4">
        {/* Search Input Widget (Desktop) */}
        <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-slate-950/60 border border-white/5 text-gray-500 text-xs font-semibold focus-within:border-primary/30 focus-within:shadow-[0_0_10px_rgba(6,182,212,0.15)] transition-all">
          <Search className="w-3.5 h-3.5" />
          <input
            type="text"
            placeholder="Search console..."
            className="bg-transparent border-none text-white focus:outline-none p-0 placeholder-gray-600 w-28"
            disabled
          />
        </div>

        {/* GitHub link */}
        <a
          href={DEVELOPER_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all"
          title="Source Code"
        >
          <Github className="w-4 h-4" />
        </a>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all relative focus:outline-none"
            title="System Updates"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full animate-pulse shadow-[0_0_5px_rgba(6,182,212,0.8)]" />
          </button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2.5 w-[calc(100vw-2rem)] sm:w-80 bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl p-4 z-50 text-left hologram-border"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-white/5 pb-2 mb-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                    System Feed Notifications
                  </h4>
                  <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-1">
                    {notifications.map((n) => (
                      <div key={n.id} className="flex flex-col gap-1 border-b border-white/5 pb-2 last:border-none last:pb-0">
                        <p className="text-xs text-gray-200 leading-normal font-medium">{n.text}</p>
                        <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

    </header>
  );
}
