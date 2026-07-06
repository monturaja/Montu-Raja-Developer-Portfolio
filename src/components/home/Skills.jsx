'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Container from '@/components/common/Container';
import SectionTitle from '@/components/common/SectionTitle';
import Card from '@/components/ui/Card';
import { SKILL_CATEGORIES } from '@/utils/constants';
import { skillsData } from '@/data/skills';

function SkillIcon({ skill, IconComponent }) {
  const [imgError, setImgError] = useState(false);

  if (skill.image && !imgError) {
    return (
      <img
        src={skill.image}
        alt={skill.name}
        className="w-5 h-5 object-contain transition-transform duration-300 group-hover:scale-110"
        onError={() => setImgError(true)}
      />
    );
  }

  return <IconComponent className="w-5 h-5 text-primary transition-transform duration-300 group-hover:scale-110" />;
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const filteredSkills = skillsData.filter(
    (skill) => skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 bg-slate-950/90 relative">
      <Container>
        <SectionTitle
          title="Technical Toolkit"
          subtitle="Modern web technologies, backend databases, and cloud infrastructure I work with daily."
        />

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                activeCategory === category.id
                  ? 'bg-primary border-primary text-black shadow-[0_4px_15px_rgba(6,182,212,0.3)]'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              // Dynamically pick the icon component
              const IconComponent = Icons[skill.icon] || Icons.Code;

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full bg-glass flex flex-col p-6 border-white/5 relative overflow-hidden group">
                    {/* Top hover glow strip */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center w-10 h-10">
                        <SkillIcon skill={skill} IconComponent={IconComponent} />
                      </div>
                      <h3 className="text-base font-bold font-display text-white">
                        {skill.name}
                      </h3>
                    </div>

                    <p className="text-xs text-gray-400 flex-1 leading-relaxed mb-2">
                      {skill.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
