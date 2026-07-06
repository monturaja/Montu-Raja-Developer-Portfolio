'use client';

import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import dynamic from 'next/dynamic';
import LeftSidebar from './LeftSidebar';
import Header from './Header';

const ThreeBg = dynamic(() => import('@/components/common/ThreeBg'), {
  ssr: false,
});

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    let currentMagneticTarget = null;

    const handleMouseMove = (e) => {
      const target = e.target.closest('.magnetic-item');
      
      if (target) {
        currentMagneticTarget = target;
        const rect = target.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(target, {
          x: x * 0.25,
          y: y * 0.25,
          scale: 1.02,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      } else if (currentMagneticTarget) {
        const targetToReset = currentMagneticTarget;
        currentMagneticTarget = null;
        gsap.to(targetToReset, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'elastic.out(1.1, 0.4)',
          overwrite: 'auto'
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="flex h-screen h-[100dvh] w-screen overflow-hidden bg-slate-950 text-white font-sans antialiased relative">
      <ThreeBg />
      
      {/* Dynamic ambient backgrounds */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full glow-spot-primary opacity-25 pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full glow-spot-secondary opacity-30 pointer-events-none animate-float-delayed" />
      
      {/* Persistent Left Sidebar */}
      <LeftSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content Window (Right Side) */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        
        {/* Top Header */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Scrollable Right Viewport with animated grid backdrop */}
        <div className="flex-grow overflow-y-auto scroll-smooth bg-slate-950/30 bg-grid-animated relative">
          {/* Soft linear fade on bottom */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950 pointer-events-none z-0" />
          <div className="relative z-10">
            {children}
          </div>
        </div>

      </div>
    </div>
  );
}
