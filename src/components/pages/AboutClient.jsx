'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import { Award, GraduationCap, Code2, Download, ExternalLink, Briefcase } from 'lucide-react';
import Container from '@/components/common/Container';
import SectionTitle from '@/components/common/SectionTitle';
import Card from '@/components/ui/Card';
import Button from '@/components/common/Button';
import { DEVELOPER_INFO } from '@/utils/constants';
import Skills from '@/components/home/Skills';

export default function AboutClient() {
  // GSAP Entrance Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('#developer-bio', {
        opacity: 0,
        y: 30,
        duration: 0.8,
      });

      tl.from('#about-stats-grid > div', {
        opacity: 0,
        scale: 0.9,
        y: 15,
        stagger: 0.1,
        duration: 0.5,
      }, '-=0.5');

      tl.from('#education-milestones', {
        opacity: 0,
        y: 20,
        duration: 0.8,
      }, '-=0.3');
    });

    return () => {
      ctx.revert();
    };
  }, []);

  const stats = [
    { label: 'Years Experience', value: '1 Year' },
    { label: 'Completed Projects', value: '25+' },
    { label: 'Happy Clients', value: '15+' },
    { label: 'API Requests Handled', value: '1M+' }
  ];

  const education = [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Amity University, Noida',
      year: 'Pursuing',
      description: 'Pursuing specialization in Software Engineering, Advanced Data Structures, and Database Management. Actively building full-stack web applications and collaborating on open-source solutions.'
    },
    {
      degree: 'Senior Secondary Certificate (Class XII)',
      institution: 'Board of Secondary Education, Rajasthan',
      year: '2023 - 2024',
      description: 'Completed in Humanities (History, Geography, Economics, Hindi, English). Developed strong analytical logic, data interpretation, and professional communication skills.'
    },
    {
      degree: 'Secondary School Certificate (Class X)',
      institution: 'Board of Secondary Education, Rajasthan',
      year: '2021 - 2022',
      description: 'Acquired core competencies in Mathematics, Science, and logical reasoning, graduating with academic distinction.'
    }
  ];



  return (
    <main className="py-8 bg-slate-950/40 min-h-screen">
      <Container>
        <SectionTitle
          title="About Me"
          subtitle="My professional background, academic credentials, and core philosophy as a software developer."
        />

        {/* Intro Block */}
        <section id="developer-bio" aria-label="Biography Info" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold font-display text-white">
              Designing scalable backend servers and crafting fluid frontend interfaces.
            </h3>
            
            <p className="text-sm text-gray-400 leading-relaxed">
              Hello! I'm <span className="text-white font-semibold">Montu Raja</span>, a passionate Full Stack Web Developer currently pursuing a Bachelor of Computer Applications (BCA) from Amity University. I officially entered the tech industry in 2024 and completed my Full Stack Web Development training from Felix IT Systems, where I gained hands-on experience in building modern, scalable, and user-focused web applications.
            </p>

            <p className="text-sm text-gray-400 leading-relaxed">
              My expertise spans both frontend and backend development, allowing me to transform ideas into complete digital solutions. I enjoy creating responsive user interfaces, designing efficient APIs, managing databases, and developing applications that deliver seamless user experiences across devices. I continuously explore modern technologies and industry best practices to improve performance, security, and maintainability.
            </p>

            <p className="text-sm text-gray-400 leading-relaxed">
              Beyond web development, I have a strong interest in Cybersecurity. Understanding how systems work, identifying vulnerabilities, and learning secure development practices fascinates me. This interest helps me build applications with a security-first mindset while staying updated with the latest trends in technology.
            </p>

            <p className="text-sm text-gray-400 leading-relaxed">
              I believe great software is more than just functional—it should be intuitive, reliable, and impactful. My goal is to combine technical expertise, problem-solving skills, and continuous learning to create innovative digital products that provide real value to users and businesses alike.
            </p>

            <p className="text-sm text-gray-400 leading-relaxed">
              I am always eager to learn, collaborate, and take on new challenges that help me grow as a developer and technology professional.
            </p>

            <div className="flex gap-4 pt-2">
              <a href={DEVELOPER_INFO.resumeUrl} download className="inline-block" title="Download developer CV Resume PDF">
                <Button variant="primary" className="gap-2 magnetic-item">
                  <Download className="w-4 h-4" />
                  Download Resume
                </Button>
              </a>
              <a href={`mailto:${DEVELOPER_INFO.email}`} className="inline-block" title="Write directly to email address">
                <Button variant="outline" className="magnetic-item">Email Me</Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Visual Portrait illustration block */}
            <div className="relative w-full max-w-[20rem] aspect-[4/5] sm:w-80 sm:h-96 rounded-2xl overflow-hidden border border-white/10 bg-glass group shadow-[0_20px_50px_rgba(6,182,212,0.15)]">
              <img
                src="/profile.jpg"
                alt="Montu Raja Portrait"
                className="object-cover object-top w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
            </div>
            {/* Decorative shapes */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary/10 rounded-lg blur-lg animate-float pointer-events-none" />
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/10 rounded-lg blur-lg animate-float-delayed pointer-events-none" />
          </motion.div>
        </section>

        {/* Stats Grid */}
        <section id="about-stats-grid" aria-label="Development Statistics Summary" className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="text-center p-6 bg-glass border-white/5">
                <div className="text-3xl md:text-4xl font-extrabold font-display bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                  {stat.label}
                </div>
              </Card>
            </motion.div>
          ))}
        </section>

        {/* Education */}
        <div className="max-w-3xl mx-auto mb-12">
          {/* Education list */}
          <section id="education-milestones" aria-label="Academic Education History">
            <h4 className="text-xl font-bold font-display text-white mb-6 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              Academic Credentials
            </h4>
            
            <div className="flex flex-col gap-6">
              {education.map((edu) => (
                <Card key={edu.degree} className="bg-glass border-white/5">
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="font-bold text-white text-base">
                      {edu.degree}
                    </h5>
                    <span className="text-xs text-primary font-semibold">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-gray-400 mb-3">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {edu.description}
                  </p>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </Container>

      {/* Detailed Technical Skills Toolkit */}
      <section id="technical-skills-details" aria-label="Detailed technical toolkit skills">
        <Skills />
      </section>
    </main>
  );
}
