'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FolderKanban, GraduationCap, Mail, User, Cpu, Circle } from 'lucide-react';
import { cn } from '@/lib/helpers';
import { DEVELOPER_INFO } from '@/utils/constants';

export default function LeftSidebar({ isOpen, setIsOpen }) {
  const pathname = usePathname();

  const links = [
    { label: 'Overview', path: '/', icon: LayoutDashboard },
    { label: 'Featured Work', path: '/projects', icon: FolderKanban },
    { label: 'Professional Journey', path: '/about', icon: GraduationCap },
    { label: 'Get in Touch', path: '/contact', icon: Mail },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-64 bg-glass border-r border-white/5 flex flex-col transition-transform duration-300 md:translate-x-0 md:static md:h-screen',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand Logo Header */}
        <div className="h-16 flex items-center gap-2.5 px-6 border-b border-white/5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.3)]">
            <Cpu className="w-4.5 h-4.5 text-black font-bold" />
          </div>
          <span className="font-display font-bold text-base text-white">
            {DEVELOPER_INFO.name.split(' ')[0]}<span className="text-primary">.dev</span>
          </span>
        </div>

        {/* Profile Card Summary */}
        <div className="p-6 border-b border-white/5 flex flex-col items-center text-center">
          <div className="relative w-20 h-20 mb-3.5 group">
            {/* Spinning ambient border gradient */}
            <div className="absolute inset-[-3.5px] bg-gradient-to-tr from-primary via-secondary to-accent rounded-full animate-spin-slow opacity-75 blur-[2px] group-hover:opacity-100 group-hover:blur-[4px] transition-all duration-300" />
            
            {/* Actual avatar border frame */}
            <div className="relative w-full h-full rounded-full overflow-hidden border border-slate-950/60 bg-slate-900">
              <img
                src="/profile.jpg"
                alt="Montu Raja Avatar"
                className="object-cover object-top w-full h-full grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-500"
              />
            </div>
          </div>
          <h4 className="font-bold text-white text-sm font-display leading-tight">{DEVELOPER_INFO.name}</h4>
          <span className="text-[10px] text-gray-500 font-semibold mt-0.5">{DEVELOPER_INFO.title.split('&')[0]}</span>
          
          {/* Availability Badge */}
          <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-bold">
            <Circle className="w-2 h-2 fill-current animate-pulse" />
            <span>Available for hire</span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-4 py-6 flex flex-col gap-1.5">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'flex items-center gap-3.5 px-4 py-3 rounded-lg text-xs font-bold tracking-wide uppercase transition-all duration-300 text-left w-full relative overflow-hidden group',
                  isActive
                    ? 'bg-gradient-to-r from-primary/15 via-secondary/10 to-transparent text-primary border border-primary/20 shadow-[0_0_15px_rgba(6,182,212,0.1)] font-extrabold'
                    : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                )}
              >
                {/* Active link border accent line */}
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-primary to-secondary" />
                )}
                <Icon className={cn("w-4 h-4 transition-transform duration-300", isActive ? "text-primary scale-110" : "text-gray-400 group-hover:scale-110 group-hover:text-primary")} />
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer version details */}
        <div className="p-4 border-t border-white/5 text-[10px] text-gray-600 font-semibold text-center">
          <p>Console OS v1.0.0</p>
          <p className="mt-0.5">&copy; {new Date().getFullYear()} {DEVELOPER_INFO.name.split(' ')[0]}</p>
        </div>
      </aside>
    </>
  );
}
