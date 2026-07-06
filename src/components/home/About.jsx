'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Server, Code } from 'lucide-react';
import Container from '@/components/common/Container';
import SectionTitle from '@/components/common/SectionTitle';
import Card from '@/components/ui/Card';
import { DEVELOPER_INFO } from '@/utils/constants';

export default function About() {
  const highlights = [
    {
      title: 'Frontend Architecture',
      description: 'Crafting pixel-perfect responsive layouts using React, Next.js, and modern styling solutions. Obsessed with Lighthouse score speeds.',
      icon: Code,
      color: 'text-cyan-400'
    },
    {
      title: 'Backend Engineering',
      description: 'Building secure microservices, REST APIs, and GraphQL schemas. Skilled in PostgreSQL indexing, database transactions, and data modeling.',
      icon: Server,
      color: 'text-violet-400'
    },
    {
      title: 'Performance Tuning',
      description: 'Enforcing client-side caching, image optimization, payload compressions, and server response time optimizations.',
      icon: Zap,
      color: 'text-yellow-400'
    },
    {
      title: 'Secure Workflows',
      description: 'Setting up cookie-based session verification, rate limits, web headers security, and validating API fields securely.',
      icon: ShieldCheck,
      color: 'text-emerald-400'
    }
  ];

  return (
    <section className="py-24 bg-slate-950/80 relative">
      <Container>
        <SectionTitle
          title="Core Capabilities"
          subtitle="A summary of architectural principles and design methodologies I apply to build premium web applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full flex gap-4 items-start p-6 bg-glass">
                  <div className={`p-3 rounded-lg bg-white/5 border border-white/10 ${item.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold font-display text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
