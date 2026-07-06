'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/common/Button';
import Container from '@/components/common/Container';
import { DEVELOPER_INFO } from '@/utils/constants';

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  const [subText, setSubText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = ['Fullstack Web Developer', 'System Architect', 'UI/UX Enthusiast', 'Problem Solver'];
  const TYPING_SPEED = 100;
  const DELETING_SPEED = 50;
  const PAUSE_DURATION = 1500;

  useEffect(() => {
    let timer;
    const currentFullText = roles[textIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setSubText(currentFullText.substring(0, subText.length - 1));
      }, DELETING_SPEED);
    } else {
      timer = setTimeout(() => {
        setSubText(currentFullText.substring(0, subText.length + 1));
      }, TYPING_SPEED);
    }

    if (!isDeleting && subText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), PAUSE_DURATION);
    } else if (isDeleting && subText === '') {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [subText, isDeleting, textIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-slate-950">
      {/* Dynamic Backgrounds */}
      <div className="absolute inset-0 bg-grid-pattern animate-grid-drift opacity-40 pointer-events-none" />
      
      {/* Radial glow spots */}
      <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] rounded-full glow-spot-primary animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] rounded-full glow-spot-secondary animate-pulse-glow pointer-events-none" style={{ animationDelay: '2s' }} />

      <Container className="relative z-10 text-center flex flex-col items-center">
        {/* Terminal Intro Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-primary mb-6 backdrop-blur-md"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>Available for New Projects</span>
        </motion.div>

        {/* Hello Statement */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-8xl font-black font-display tracking-tight text-white mb-6"
        >
          Hi, I am <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{DEVELOPER_INFO.name}</span>
        </motion.h1>

        {/* Typewritten Role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-10 text-xl sm:text-3xl font-bold font-display text-gray-300 mb-8"
        >
          <span className="typing-cursor border-r-2 border-primary pr-1">I build {subText}</span>
        </motion.div>

        {/* Short Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-xl text-base sm:text-lg text-gray-400 mb-10 leading-relaxed"
        >
          {DEVELOPER_INFO.subtitle}
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/projects">
            <Button variant="primary" size="lg" className="w-full sm:w-auto gap-2">
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="glass" size="lg" className="w-full sm:w-auto gap-2">
              Get in Touch
            </Button>
          </Link>
        </motion.div>
        
        {/* Floating Code Visualizations */}
        <div className="absolute top-[20%] right-[10%] hidden lg:block animate-float pointer-events-none">
          <div className="bg-glass border border-white/10 rounded-lg p-3 text-left text-xs font-mono text-cyan-400">
            <p className="text-gray-500">// TypeScript</p>
            <p><span className="text-purple-400">const</span> server = <span className="text-yellow-400">async</span> () =&gt; &#123;</p>
            <p className="pl-4">await <span className="text-primary">deploy</span>();</p>
            <p>&#125;;</p>
          </div>
        </div>

        <div className="absolute bottom-[20%] left-[10%] hidden lg:block animate-float-delayed pointer-events-none">
          <div className="bg-glass border border-white/10 rounded-lg p-3 text-left text-xs font-mono text-violet-400">
            <p className="text-gray-500">// Styles</p>
            <p><span className="text-purple-400">.wow-card</span> &#123;</p>
            <p className="pl-4">backdrop-filter: blur;</p>
            <p className="pl-4">glow: <span className="text-secondary">active</span>;</p>
            <p>&#125;</p>
          </div>
        </div>

      </Container>
    </section>
  );
}
