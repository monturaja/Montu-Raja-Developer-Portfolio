'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import Container from '@/components/common/Container';
import SectionTitle from '@/components/common/SectionTitle';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { experienceData } from '@/data/experience';

export default function Experience() {
  return (
    <section className="py-24 bg-slate-950/90 relative">
      <Container>
        <SectionTitle
          title="Career Journey"
          subtitle="My professional history and engineering contributions in software development."
        />

        {/* Timeline thread container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-slate-800 shadow-[0_0_8px_rgba(6,182,212,0.4)]" />

          <div className="flex flex-col gap-12">
            {experienceData.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className={`flex flex-col md:flex-row items-start relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline node node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-[7px] w-4 h-4 rounded-full bg-slate-950 border-2 border-primary shadow-[0_0_10px_rgba(6,182,212,0.8)] z-10 flex items-center justify-center" />

                  {/* Left spacer / right layout content */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, type: 'spring' }}
                    >
                      <Card className="bg-glass border-white/5 p-6 hover:border-secondary/20">
                        {/* Title Row */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                          <div>
                            <h3 className="text-lg font-bold font-display text-white">
                              {exp.role}
                            </h3>
                            <p className="text-sm font-semibold text-primary">
                              {exp.company}
                            </p>
                          </div>
                          {exp.duration && (
                            <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {exp.duration}
                              </span>
                            </div>
                          )}
                        </div>

                        <span className="flex items-center gap-1 text-xs text-gray-500 mb-4">
                          <MapPin className="w-3 h-3" />
                          {exp.location}
                        </span>

                        {/* Bullet description */}
                        <ul className="list-disc list-outside pl-4 text-xs text-gray-400 flex flex-col gap-2 mb-6">
                          {exp.description.map((bullet, bIdx) => (
                            <li key={bIdx} className="leading-relaxed">
                              {bullet}
                            </li>
                          ))}
                        </ul>

                        {/* Tech tags */}
                        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                          {exp.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-[10px]">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </Card>
                    </motion.div>
                  </div>
                  
                  {/* Empty node spacer for opposite side alignment */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
