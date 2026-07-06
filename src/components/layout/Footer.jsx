import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Github, Linkedin, Twitter } from '@/components/common/Icons';
import { DEVELOPER_INFO } from '@/utils/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-white/5 py-12 text-gray-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo / Text */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-display font-bold text-white text-base">
            {DEVELOPER_INFO.name}
          </span>
          <span className="text-xs text-gray-500 max-w-xs text-center md:text-left">
            Fullstack Developer specializing in premium user experiences.
          </span>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-6">
          <a
            href={DEVELOPER_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors p-2 bg-white/5 hover:bg-primary/10 rounded-full border border-white/5"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={DEVELOPER_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors p-2 bg-white/5 hover:bg-primary/10 rounded-full border border-white/5"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={DEVELOPER_INFO.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors p-2 bg-white/5 hover:bg-primary/10 rounded-full border border-white/5"
            aria-label="Twitter Profile"
          >
            <Twitter className="w-5 h-5" />
          </a>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center md:items-end gap-1 text-xs">
          <p>&copy; {currentYear} {DEVELOPER_INFO.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-current" /> using Next.js & Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
}
