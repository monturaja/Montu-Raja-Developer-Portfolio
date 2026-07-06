'use client';

import { motion } from 'framer-motion';
import { Mail, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { DEVELOPER_INFO } from '@/utils/constants';

export default function ContactCTA() {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[20rem] rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 blur-[80px] pointer-events-none" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto bg-glass border border-white/5 rounded-2xl p-8 md:p-16 text-center flex flex-col items-center"
        >
          <div className="p-3 bg-primary/10 rounded-full border border-primary/20 text-primary mb-6">
            <MessageSquare className="w-8 h-8" />
          </div>

          <h2 className="text-2xl md:text-4xl font-bold font-display tracking-tight text-white mb-4">
            Have a project in mind? Let's build something together.
          </h2>

          <p className="text-sm md:text-base text-gray-400 max-w-xl mb-8 leading-relaxed">
            Whether you need a SaaS dashboard, a custom fullstack API, or a fast-rendering landing page, I can help you architect and deploy your vision.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link href="/contact">
              <Button variant="primary" size="lg" className="w-full sm:w-auto gap-2">
                <Mail className="w-4 h-4" />
                Get In Touch
              </Button>
            </Link>
            
            <a
              href={`mailto:${DEVELOPER_INFO.email}`}
              className="text-sm text-gray-400 hover:text-white font-semibold flex items-center gap-1 transition-colors"
            >
              Or email me directly
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
