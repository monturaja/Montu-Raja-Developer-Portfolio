'use client';

import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Terminal, Cpu, Database, Cloud, ShieldCheck, 
  Calendar, Activity, ExternalLink, Layers, Award, GraduationCap, 
  Mail, MapPin, Send, MessageSquare, CheckCircle, AlertTriangle, 
  Star, Quote, RefreshCw, Search, Sliders, User, Info, FileText
} from 'lucide-react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/common/Button';
import Container from '@/components/common/Container';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Loader from '@/components/common/Loader';
import { Github, Linkedin, Instagram, Telegram } from '@/components/common/Icons';
import { DEVELOPER_INFO, PROJECT_CATEGORIES, SKILL_CATEGORIES } from '@/utils/constants';
import { skillsData } from '@/data/skills';
import { experienceData } from '@/data/experience';
import { projectsData } from '@/data/projects';
import { fetchProjects } from '@/services/projectService';
import { submitContactForm } from '@/services/contactService';
import { validateContactForm } from '@/lib/validations';
import confetti from 'canvas-confetti';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      type: 'spring', 
      stiffness: 260, 
      damping: 25 
    } 
  }
};

export default function HomeClient() {
  // --- Active Tab State ---
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'projects' | 'about' | 'skills' | 'contact'

  // --- Interactive Terminal Simulator State ---
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'system', content: '# Initializing fullstack profile dashboard...' },
    { type: 'system', content: 'Welcome back! Type "help" to view all available commands.' }
  ]);
  const [terminalInput, setTerminalInput] = useState('');
  const [isTerminalFocused, setIsTerminalFocused] = useState(false);
  const terminalEndRef = useRef(null);
  const terminalInputRef = useRef(null);

  // Auto-scroll terminal to bottom
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalHistory]);

  // GSAP Entrance Animations on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('#greeting-banner', {
        opacity: 0,
        y: -40,
        duration: 0.8,
      });

      tl.from("[id^='stat-card-']", {
        opacity: 0,
        scale: 0.9,
        y: 20,
        stagger: 0.08,
        duration: 0.6,
      }, '-=0.5');

      tl.from(".magnetic-item", {
        opacity: 0,
        x: -10,
        stagger: 0.05,
        duration: 0.5,
      }, '-=0.4');

      tl.from('#interactive-terminal-card', {
        opacity: 0,
        y: 35,
        duration: 0.8,
      }, '-=0.4');
    });

    return () => {
      ctx.revert();
    };
  }, []);

  const focusTerminalInput = () => {
    if (terminalInputRef.current) {
      terminalInputRef.current.focus();
    }
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...terminalHistory, { type: 'input', content: `terminal@montu-raja-cli:~$ ${terminalInput}` }];

    switch (cmd) {
      case 'clear':
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      case 'help':
        newHistory.push({
          type: 'output',
          content: 'Available commands:\n  help     - List all commands\n  about    - Developer biography & info\n  projects - Show portfolio creations list\n  skills   - List technical tools stack\n  socials  - Display github & linkedin redirects\n  contact  - Jump directly to get in touch\n  secret   - Discover developers Easter egg\n  clear    - Clear console display'
        });
        break;
      case 'about':
        newHistory.push({
          type: 'output',
          content: `Name: ${DEVELOPER_INFO.name}\nRole: ${DEVELOPER_INFO.title}\nLocation: ${DEVELOPER_INFO.location}\nBio: I build high-performance backend systems and elegant, fluid user interfaces. Currently specialized in Next.js, Redux, Node.js, and Cloud services.`
        });
        break;
      case 'projects':
        const projectTitles = projects.map(p => `• ${p.title} (${p.category})`).join('\n');
        newHistory.push({
          type: 'output',
          content: `Creations List:\n${projectTitles || 'No projects loaded yet.'}`
        });
        break;
      case 'skills':
        const skillTitles = skillsData.slice(0, 8).map(s => `• ${s.name}`).join('\n');
        newHistory.push({
          type: 'output',
          content: `Top Technical Skills:\n${skillTitles}\nType 'skills' on the main tab to view full matrix.`
        });
        break;
      case 'socials':
        newHistory.push({
          type: 'output',
          content: `GitHub:   ${DEVELOPER_INFO.github}\nLinkedIn: ${DEVELOPER_INFO.linkedin}\nTwitter:  ${DEVELOPER_INFO.twitter}`
        });
        break;
      case 'contact':
        newHistory.push({
          type: 'output',
          content: `Routing console to Get in Touch...`
        });
        setTimeout(() => setActiveTab('contact'), 800);
        break;
      case 'secret':
        newHistory.push({
          type: 'output',
          content: `🚀 LAUNCHING CORE MODULE...\n   /\\   \n  /  \\  \n  |  |  \n /|##|\\ \n  |  |  \n  ^^^^  \n"The only way to do great work is to love what you do." - Steve Jobs`
        });
        break;
      default:
        newHistory.push({
          type: 'output',
          content: `Command not found: "${cmd}". Type "help" for a list of available actions.`
        });
    }

    setTerminalHistory(newHistory);
    setTerminalInput('');
  };

  // --- Projects Loading & Filtering State ---
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const loadProjects = async () => {
    setLoadingProjects(true);
    const result = await fetchProjects();
    if (result.success && result.projects.length > 0) {
      setProjects(result.projects);
      setFilteredProjects(result.projects);
    } else {
      // Offline fallback
      setProjects(projectsData);
      setFilteredProjects(projectsData);
    }
    setLoadingProjects(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  // Filter projects by category & search query
  useEffect(() => {
    let filtered = projects;
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query))
      );
    }
    setFilteredProjects(filtered);
  }, [selectedCategory, searchQuery, projects]);

  // --- Skills Filter State ---
  const [activeSkillCategory, setActiveSkillCategory] = useState('frontend');
  const filteredSkills = skillsData.filter((skill) => skill.category === activeSkillCategory);

  // --- Contact Form State ---
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactErrors, setContactErrors] = useState({});
  const [contactLoading, setContactLoading] = useState(false);
  const [contactStatus, setContactStatus] = useState(null); // 'success' | 'error' | null

  const handleContactChange = (e) => {
    const { id, value } = e.target;
    setContactForm((prev) => ({ ...prev, [id]: value }));
    if (contactErrors[id]) {
      setContactErrors((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus(null);
    setContactErrors({});

    const { isValid, errors: validationErrors } = validateContactForm(contactForm);
    if (!isValid) {
      setContactErrors(validationErrors);
      return;
    }

    setContactLoading(true);
    const result = await submitContactForm(contactForm);
    setContactLoading(false);

    if (result.success) {
      setContactStatus('success');
      setContactForm({ name: '', email: '', subject: '', message: '' });
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      setContactStatus('error');
      setContactErrors({ api: result.error });
    }
  };

  // --- Dashboard Data Constants ---
  const stats = [
    { label: 'Total Experience', value: '1 Year', color: 'text-cyan-400', desc: 'Bootcamp & Internship projects' },
    { label: 'Creations Completed', value: `${projects.length || '25'}+`, color: 'text-violet-400', desc: 'Open source & client systems' },
    { label: 'Tech Stack', value: `${skillsData.length || '15'}+`, color: 'text-cyan-400', desc: 'Languages, frameworks & libraries' },
    { label: 'Client Response Rate', value: '< 2 Hours', color: 'text-violet-400', desc: 'Guaranteed email response times' }
  ];

  const highlights = [
    { 
      title: 'Collaborative SaaS Dashboards', 
      desc: 'Drag-and-drop Kanban panels, live sprint metrics, and Socket.io WebSocket notifications built for agile teams.', 
      icon: Layers 
    },
    { 
      title: 'AI-Powered Code Analytics', 
      desc: 'Integrating OpenAI models for secure commit scans, parsing git diffs, and automating reviews via GitHub Webhooks.', 
      icon: ShieldCheck 
    },
    { 
      title: 'Headless E-commerce Solutions', 
      desc: 'Decoupled web storefronts boasting sub-second speeds, Redux-managed shopping carts, and Stripe payments.', 
      icon: Database 
    },
    { 
      title: 'Real-Time Text Collaborations', 
      desc: 'Rich-text collaborative editors using conflict-free replication, synchronized cursors, WebRTC, Y.js, and Redis.', 
      icon: FileText 
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Amity University, Noida',
      year: '2024 - Present',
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



  // Pick top 3 projects for the home-preview
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);
  // Pick top 4 skills for preview
  const featuredSkills = skillsData.slice(0, 4);
  // Pick top 2 experience timeline items
  const featuredExperience = experienceData.slice(0, 2);

  return (
    <main id="main-content" className="py-8 bg-slate-950/20 min-h-screen text-left">
      <Container>
        
        {/* ROW 1: Console / Greeting Banner */}
        <section id="greeting-banner" aria-label="Console Core Status" className="mb-8">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-cyan-500/10 via-violet-500/10 to-transparent border border-white/5 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="absolute top-0 right-0 w-[20rem] h-[10rem] rounded-full glow-spot-primary opacity-25 pointer-events-none" />
            
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-cyan-500/15 border border-cyan-500/25 text-[10px] text-cyan-400 font-bold uppercase tracking-wider mb-3">
                <Terminal className="w-3.5 h-3.5" />
                <span>Console Core Hub Active</span>
              </div>
              <h1 className="text-xl sm:text-3xl font-bold font-display text-white mb-2 leading-snug">
                Welcome to the Executive Portfolio Dashboard.
              </h1>
              <p className="text-xs sm:text-sm text-gray-400 max-w-xl">
                Explore the complete digital identity of <span className="text-white font-semibold">{DEVELOPER_INFO.name}</span>. A single screen to view project hubs, skills metrics, career journey, and initiate direct inbox contact.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button 
                id="header-tab-projects"
                variant={activeTab === 'projects' ? 'primary' : 'glass'} 
                size="sm" 
                onClick={() => setActiveTab('projects')}
                className="font-bold uppercase tracking-wider text-[10px] magnetic-item"
              >
                Project Hub
              </Button>
              <Button 
                id="header-tab-contact"
                variant={activeTab === 'contact' ? 'primary' : 'glass'} 
                size="sm" 
                onClick={() => setActiveTab('contact')}
                className="font-bold uppercase tracking-wider text-[10px] magnetic-item"
              >
                Connect Now
              </Button>
            </div>
          </div>
        </section>

        {/* ROW 2: Statistics Grid (Interactive - click a card to hop to that tab) */}
        <motion.section 
          id="statistics-summary" 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          aria-label="Statistics Summary" 
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, idx) => {
            let targetTab = 'all';
            if (idx === 0) targetTab = 'about';
            if (idx === 1) targetTab = 'projects';
            if (idx === 2) targetTab = 'skills';
            if (idx === 3) targetTab = 'contact';

            return (
              <motion.button
                key={stat.label}
                id={`stat-card-${idx}`}
                variants={itemVariants}
                onClick={() => setActiveTab(targetTab)}
                className="focus:outline-none w-full text-left focus:ring-1 focus:ring-cyan-500/50 rounded-xl"
              >
                <Card 
                  className={`bg-glass border-white/5 p-4 flex flex-col justify-between h-full hover:border-cyan-500/20 hover:shadow-[0_4px_20px_-4px_rgba(6,182,212,0.15)] group relative overflow-hidden ${
                    activeTab === targetTab ? 'border-cyan-500/30 bg-cyan-950/10' : ''
                  }`}
                  hoverable={true}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">
                      {stat.label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-cyan-400 transition-colors transform group-hover:translate-x-1" />
                  </div>
                  <span className={`text-xl sm:text-2xl font-extrabold font-display mt-2 ${stat.color}`}>
                    {stat.value}
                  </span>
                  <span className="text-[10px] text-gray-400 mt-1 line-clamp-1 leading-normal font-medium">
                    {stat.desc}
                  </span>
                </Card>
              </motion.button>
            );
          })}
        </motion.section>

        {/* ROW 3: Tab Selector Menu (Segmented Hub controls with layoutId animations) */}
        <nav id="dashboard-tabs" aria-label="Dashboard Navigation" className="flex items-center justify-start gap-1 p-1 mb-8 bg-slate-900/60 backdrop-blur-md rounded-xl border border-white/5 overflow-x-auto no-scrollbar max-w-full relative z-10">
          {[
            { id: 'all', label: 'Overview', icon: Sliders },
            { id: 'projects', label: 'Featured Work', icon: Layers },
            { id: 'about', label: 'Professional Journey', icon: GraduationCap },
            { id: 'skills', label: 'Tech Stack', icon: Cpu },
            { id: 'contact', label: 'Get in Touch', icon: Mail }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 relative focus:outline-none magnetic-item ${
                  isActive 
                    ? 'text-cyan-400 font-extrabold' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500/15 via-violet-500/10 to-transparent border border-cyan-500/25 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.1)] -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-gray-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* ROW 4: Dynamic Tab Content Area */}
        <div id="dashboard-viewport" className="relative z-10">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: ALL PREVIEWS (CONSOLIDATED DASHBOARD) */}
            {activeTab === 'all' && (
              <motion.div
                key="tab-all"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left side: Interactive CLI Terminal & Capabilities */}
                  <div className="lg:col-span-7 flex flex-col gap-6">
                    {/* Interactive Console CLI */}
                    <Card 
                      id="interactive-terminal-card"
                      className={`bg-slate-950/90 p-6 font-mono text-xs shadow-xl relative overflow-hidden h-72 flex flex-col justify-between cursor-text transition-all duration-300 ${
                        isTerminalFocused 
                          ? 'border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.15)] animate-border-glow' 
                          : 'border-white/5'
                      }`}
                      onClick={focusTerminalInput}
                    >
                      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500 to-violet-500" />
                      
                      {/* Header bar */}
                      <div className="flex items-center gap-1.5 border-b border-white/5 pb-3 mb-3 text-gray-500 shrink-0 select-none">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        <span className="ml-2 text-[10px] font-semibold text-gray-600">terminal@montu-raja-cli</span>
                      </div>

                      {/* Scrollable terminal logs history */}
                      <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2 mb-2 scrollbar-thin scroll-smooth">
                        {terminalHistory.map((item, index) => (
                          <div key={index} className="whitespace-pre-wrap leading-relaxed text-left">
                            {item.type === 'system' && (
                              <span className="text-gray-500">{item.content}</span>
                            )}
                            {item.type === 'input' && (
                              <span className="text-gray-300">{item.content}</span>
                            )}
                            {item.type === 'output' && (
                              <span className="text-cyan-400 font-semibold">{item.content}</span>
                            )}
                          </div>
                        ))}
                        <div ref={terminalEndRef} />
                      </div>

                      {/* Input Prompt Form */}
                      <form onSubmit={handleTerminalSubmit} className="flex items-center gap-1.5 shrink-0 border-t border-white/5 pt-2 select-none">
                        <span className="hidden sm:inline text-violet-400 font-semibold">terminal@montu-raja-cli:~$</span>
                        <span className="inline sm:hidden text-violet-400 font-semibold">~$</span>
                        <input
                          ref={terminalInputRef}
                          type="text"
                          value={terminalInput}
                          onChange={(e) => setTerminalInput(e.target.value)}
                          onFocus={() => setIsTerminalFocused(true)}
                          onBlur={() => setIsTerminalFocused(false)}
                          className="flex-1 bg-transparent border-none text-white focus:ring-0 focus:outline-none p-0 caret-cyan-400 m-0 text-xs"
                          autoComplete="off"
                          spellCheck="false"
                          aria-label="Terminal Input prompt"
                        />
                      </form>
                    </Card>

                    {/* Capabilities Grid */}
                    <motion.div 
                      variants={containerVariants}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, margin: "-40px" }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      {highlights.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <motion.div key={item.title} variants={itemVariants}>
                            <Card className="bg-glass border-white/5 p-5 hover:border-cyan-500/10">
                              <div className="p-2 rounded bg-white/5 border border-white/10 text-cyan-400 w-fit mb-3">
                                <Icon className="w-4 h-4" />
                              </div>
                              <h3 className="text-sm font-bold font-display text-white mb-1.5">{item.title}</h3>
                              <p className="text-xs text-gray-400 leading-normal">{item.desc}</p>
                            </Card>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  </div>

                  {/* Right side: Developer card */}
                  <div className="lg:col-span-5 flex">
                    {/* Bio summary */}
                    <Card className="bg-glass border-white/5 p-6 hover:border-cyan-500/10 flex flex-col justify-between w-full h-full">
                      <div>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/10 bg-slate-900">
                            <img
                              src="/profile.jpg"
                              alt="Montu Raja Portrait"
                              className="object-cover object-top w-full h-full grayscale hover:grayscale-0 transition-all duration-300"
                            />
                          </div>
                          <div>
                            <h3 className="text-base font-bold font-display text-white">{DEVELOPER_INFO.name}</h3>
                            <p className="text-xs text-cyan-400 font-semibold">{DEVELOPER_INFO.location}</p>
                            {/* Social Icons */}
                            <div className="flex items-center gap-2 mt-2">
                              <a href={DEVELOPER_INFO.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="p-1.5 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full border border-white/5 transition-all duration-300">
                                <Github className="w-3.5 h-3.5" />
                              </a>
                              <a href={DEVELOPER_INFO.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="p-1.5 bg-white/5 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-full border border-white/5 transition-all duration-300">
                                <Linkedin className="w-3.5 h-3.5" />
                              </a>
                              <a href={DEVELOPER_INFO.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram Profile" className="p-1.5 bg-white/5 text-gray-400 hover:text-pink-400 hover:bg-pink-500/10 rounded-full border border-white/5 transition-all duration-300">
                                <Instagram className="w-3.5 h-3.5" />
                              </a>
                              <a href={DEVELOPER_INFO.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram Profile" className="p-1.5 bg-white/5 text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-full border border-white/5 transition-all duration-300">
                                <Telegram className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        </div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Professional Profile</h4>
                        <p className="text-xs text-gray-400 leading-relaxed mb-4">
                          Full-stack web engineer specialized in bridging user interface experience with scalable, microservice-powered backend solutions. Obsessed with high database performances, secure token sessions, and sub-second rendering speeds.
                        </p>
                      </div>
                      <Button 
                        id="bio-cta-about-tab"
                        variant="glass" 
                        size="sm" 
                        onClick={() => setActiveTab('about')}
                        className="w-full text-[10px] uppercase font-bold tracking-wider gap-1.5 mt-6"
                      >
                        <span>Read Bio & Credentials</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </Card>
                  </div>
                </div>

                {/* Creations Showcase Panel */}
                <section id="showcase-previews" aria-label="Featured Creations Panel">
                  <Card className="bg-glass border-white/5 p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-sm font-bold font-display text-white uppercase tracking-wider flex items-center gap-2">
                        <Layers className="w-4 h-4 text-cyan-400" />
                        Featured Creations
                      </h3>
                      <button 
                        id="featured-projects-all-cta"
                        onClick={() => setActiveTab('projects')}
                        className="text-xs text-cyan-400 hover:text-white font-bold flex items-center gap-1 transition-colors"
                      >
                        <span>View All</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                    {loadingProjects ? (
                      <Loader />
                    ) : (
                      <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-40px" }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                      >
                        {featuredProjects.map((project) => (
                          <motion.div key={project.id} variants={itemVariants}>
                            <Card 
                              className="p-0 overflow-hidden bg-slate-950/40 border-white/5 group hover:border-cyan-500/20"
                              hoverable={true}
                            >
                              <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-white/5">
                                <img
                                  src={project.imageUrl}
                                  alt={project.title}
                                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-2.5 left-2.5">
                                  <Badge variant="primary" className="bg-black/70 text-[9px] uppercase">
                                    {project.category}
                                  </Badge>
                                </div>
                              </div>
                              <div className="p-4">
                                <h4 className="font-bold text-white text-sm mb-1 group-hover:text-cyan-400 transition-colors line-clamp-1">{project.title}</h4>
                                <p className="text-[11px] text-gray-400 mb-4 line-clamp-2 leading-relaxed">{project.description}</p>
                                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                                  <button
                                    id={`feat-detail-btn-${project.id}`}
                                    onClick={() => setSelectedProject(project)}
                                    className="text-[10px] font-bold text-cyan-400 hover:text-white flex items-center gap-1 transition-colors"
                                  >
                                    <Info className="w-3 h-3" />
                                    Details
                                  </button>
                                  <div className="flex gap-2">
                                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-1 rounded bg-white/5 text-gray-400 hover:text-white transition-colors" title="GitHub Repository">
                                      <Github className="w-3.5 h-3.5" />
                                    </a>
                                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-1 rounded bg-white/5 text-gray-400 hover:text-white transition-colors" title="Live Site Demo">
                                      <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </Card>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </Card>
                </section>

                {/* Skills Toolkit & Career Logs grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Skills Toolkit widget */}
                  <Card className="bg-glass border-white/5 p-6">
                    <div className="flex justify-between items-center mb-5">
                      <h3 className="text-sm font-bold font-display text-white uppercase tracking-wider flex items-center gap-2">
                        <Activity className="w-4 h-4 text-cyan-400" />
                        Tech Stack
                      </h3>
                      <button 
                        id="skills-widget-tab-cta"
                        onClick={() => setActiveTab('skills')}
                        className="text-xs text-cyan-400 hover:text-white font-bold flex items-center gap-1"
                      >
                        <span>Matrix</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillsData.slice(0, 12).map((skill) => (
                        <span
                          key={skill.name}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 cursor-default"
                        >
                          {skill.image && (
                            <img
                              src={skill.image}
                              alt=""
                              className="w-3.5 h-3.5 object-contain"
                              onError={(e) => { e.currentTarget.style.display = 'none'; }}
                            />
                          )}
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </Card>

                  {/* System Activity Timeline Log */}
                  <Card className="bg-glass border-white/5 p-6">
                    <div className="flex justify-between items-center mb-5">
                      <h3 className="text-sm font-bold font-display text-white uppercase tracking-wider flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-violet-400" />
                        Career Logs
                      </h3>
                      <button 
                        id="career-widget-tab-cta"
                        onClick={() => setActiveTab('about')}
                        className="text-xs text-violet-400 hover:text-white font-bold flex items-center gap-1"
                      >
                        <span>Journey</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex flex-col gap-4 text-xs">
                      {featuredExperience.map((exp) => (
                        <div key={exp.id} className="flex gap-3 border-l border-white/10 pb-2 last:pb-0 pl-4 relative">
                          <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-slate-900 border border-cyan-400" />
                          <div className="flex-1">
                            <div className="flex justify-between items-start gap-2 flex-wrap">
                              <span className="font-bold text-white">{exp.role}</span>
                              <span className="text-[10px] text-gray-500">{exp.duration}</span>
                            </div>
                            <p className="text-[10px] text-cyan-400 mt-0.5">{exp.company}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                </div>

                {/* Services & Solutions Panel */}
                <div className="flex flex-col gap-4">
                  <h3 className="text-sm font-bold font-display text-white uppercase tracking-wider flex items-center gap-2">
                    <Activity className="w-4 h-4 text-cyan-400" />
                    Engineering Services & Offerings
                  </h3>
                  <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-40px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                  >
                    {[
                      {
                        title: 'Full-Stack SaaS MVPs',
                        desc: 'Pixel-perfect, fluid Next.js user interfaces paired with highly robust node/database architectures.',
                        icon: Layers,
                        color: 'text-cyan-400'
                      },
                      {
                        title: 'REST & GraphQL APIs',
                        desc: 'Secure cookie session validations, strict data schemas checking, and rate-limited API endpoints.',
                        icon: Cpu,
                        color: 'text-violet-400'
                      },
                      {
                        title: 'Database Tuning',
                        desc: 'PostgreSQL indexing, MongoDB pipelines optimization, Redis query caching configurations.',
                        icon: Database,
                        color: 'text-cyan-400'
                      },
                      {
                        title: 'Cloud DevOps setups',
                        desc: 'AWS EC2 instances provisioning, Docker container builds, and GitHub Actions CI/CD pipelines.',
                        icon: Cloud,
                        color: 'text-violet-400'
                      }
                    ].map((service, idx) => {
                      const Icon = service.icon;
                      return (
                        <motion.div key={idx} variants={itemVariants} className="h-full">
                          <Card className="bg-glass border-white/5 p-5 hover:border-cyan-500/10 flex flex-col justify-between h-full">
                            <div>
                              <div className={`p-2 rounded bg-white/5 border border-white/10 ${service.color} w-fit mb-3.5`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              <h4 className="text-xs font-extrabold text-white mb-1.5 uppercase tracking-wider">{service.title}</h4>
                              <p className="text-[11px] text-gray-400 leading-normal">{service.desc}</p>
                            </div>
                          </Card>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </div>

                {/* Message Quick Widget */}
                <Card className="bg-glass border border-white/5 p-6 relative overflow-hidden">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[15rem] rounded-full bg-gradient-to-r from-cyan-500/5 to-violet-500/5 blur-[70px] pointer-events-none" />
                  <div className="relative flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-left flex-1">
                      <h3 className="text-lg font-bold font-display text-white mb-2">Have a project proposal?</h3>
                      <p className="text-xs text-gray-400 max-w-md leading-relaxed">
                        Send a message directly through the Console. Whether it is a full-stack SaaS project, contract development, or employment logs.
                      </p>
                    </div>
                    <Button 
                      id="contact-quick-widget-cta"
                      variant="primary" 
                      size="md" 
                      onClick={() => setActiveTab('contact')}
                      className="w-full md:w-auto gap-2 text-xs font-bold uppercase tracking-wider"
                    >
                      <Mail className="w-4 h-4" />
                      Open Message Center
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* TAB 2: CREATIONS HUB (PROJECTS PAGE CONSOLIDATED) */}
            {activeTab === 'projects' && (
              <motion.div
                key="tab-projects"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
                  <div>
                    <h2 className="text-xl font-bold font-display text-white">Consolidated Featured Work</h2>
                    <p className="text-xs text-gray-400 mt-1">Explore all software projects, databases, and microservices in real time.</p>
                  </div>

                  {/* Search Bar */}
                  <div className="relative w-full md:w-72">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      id="projects-tab-search-input"
                      type="text"
                      placeholder="Search query (e.g. Next.js, AI)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-xs text-white"
                      aria-label="Search creations by query text"
                    />
                  </div>
                </div>

                {/* Category Pills */}
                <div className="flex flex-wrap gap-2 justify-start mb-4">
                  {PROJECT_CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      id={`pills-cat-${category.id}`}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 ${
                        selectedCategory === category.id
                          ? 'bg-cyan-400 border-cyan-400 text-black shadow-[0_2px_10px_rgba(6,182,212,0.25)]'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>

                {loadingProjects ? (
                  <Loader />
                ) : filteredProjects.length === 0 ? (
                  <div className="text-center py-16 text-gray-500 text-sm">
                    No creations match your active search/category parameters.
                  </div>
                ) : (
                  <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  >
                    {filteredProjects.map((project) => (
                      <motion.div key={project.id} variants={itemVariants} className="h-full">
                        <Card
                          className="h-full flex flex-col p-0 overflow-hidden bg-glass border-white/5 hover:border-cyan-500/20 group"
                          hoverable={true}
                        >
                          <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-white/5">
                            <img
                              src={project.imageUrl}
                              alt={project.title}
                              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-3 left-3">
                              <Badge variant="primary" className="bg-black/70 uppercase text-[9px]">
                                {project.category}
                              </Badge>
                            </div>
                          </div>

                          <div className="p-5 flex flex-col flex-1">
                            <h3 className="text-base font-bold font-display text-white mb-2 group-hover:text-cyan-400 transition-colors">
                              {project.title}
                            </h3>
                            <p className="text-xs text-gray-400 leading-relaxed mb-4 flex-1">
                              {project.description}
                            </p>

                            <div className="flex flex-wrap gap-1.5 mb-5">
                              {project.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-[9px]">
                                  {tag}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                              <button
                                id={`detail-btn-projects-tab-${project.id}`}
                                onClick={() => setSelectedProject(project)}
                                className="text-xs font-bold text-cyan-400 hover:text-white flex items-center gap-1 transition-colors focus:outline-none"
                              >
                                <Layers className="w-3.5 h-3.5" />
                                View Details
                              </button>
                              
                              <div className="flex items-center gap-2">
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                                  title="GitHub Repository"
                                >
                                  <Github className="w-3.5 h-3.5" />
                                </a>
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                                  title="Live Site Demo"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* TAB 3: CAREER & CREDENTIALS (ABOUT PAGE CONSOLIDATED) */}
            {activeTab === 'about' && (
              <motion.div
                key="tab-about"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                {/* Left side: Bio & Education */}
                <div className="flex flex-col gap-6">
                  {/* Bio / philosophy card */}
                  <Card className="bg-glass border-white/5 p-6 h-full flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl font-display font-bold text-white mb-4">The Developer Philosophy</h2>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4">
                        Hello! I'm <span className="text-white font-semibold">Montu Raja</span>, a passionate Full Stack Web Developer currently pursuing a Bachelor of Computer Applications (BCA) from Amity University. I officially entered the tech industry in 2024 and completed my Full Stack Web Development training from Felix IT Systems, where I gained hands-on experience in building modern, scalable, and user-focused web applications.
                      </p>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4">
                        My expertise spans both frontend and backend development, allowing me to transform ideas into complete digital solutions. I enjoy creating responsive user interfaces, designing efficient APIs, managing databases, and developing applications that deliver seamless user experiences across devices. I continuously explore modern technologies and industry best practices to improve performance, security, and maintainability.
                      </p>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4">
                        Beyond web development, I have a strong interest in Cybersecurity. Understanding how systems work, identifying vulnerabilities, and learning secure development practices fascinates me. This interest helps me build applications with a security-first mindset while staying updated with the latest trends in technology.
                      </p>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4">
                        I believe great software is more than just functional—it should be intuitive, reliable, and impactful. My goal is to combine technical expertise, problem-solving skills, and continuous learning to create innovative digital products that provide real value to users and businesses alike.
                      </p>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                        I am always eager to learn, collaborate, and take on new challenges that help me grow as a developer and technology professional.
                      </p>
                    </div>
                    
                    <div className="flex flex-wrap gap-3 mt-4">
                      <a href={DEVELOPER_INFO.resumeUrl} download className="inline-block" title="Download developer CV PDF">
                        <Button id="download-cv-btn-about-tab" variant="primary" className="gap-2 text-xs font-bold uppercase tracking-wider">
                          Download CV Resume
                        </Button>
                      </a>
                      <Button id="write-email-btn-about-tab" variant="outline" onClick={() => setActiveTab('contact')} className="text-xs font-bold uppercase tracking-wider">
                        Write Email Message
                      </Button>
                    </div>
                  </Card>
                </div>

                {/* Right side: Academic Credentials & Career Timeline */}
                <div className="flex flex-col gap-6">
                  {/* Professional Journey Timeline */}
                  <section id="career-journey-timeline" aria-label="Career Logs timeline">
                    <h3 className="text-base font-bold font-display text-white mb-4 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-violet-400" />
                      Career Journeys
                    </h3>
                    <Card className="bg-glass border-white/5 p-6">
                      <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        animate="show"
                        className="flex flex-col gap-6 relative pl-4 border-l border-white/10"
                      >
                        {experienceData.map((exp) => (
                          <motion.div key={exp.id} variants={itemVariants} className="relative last:pb-0">
                            {/* Timeline dot */}
                            <div className="absolute left-[-21px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-900 border border-cyan-400" />
                            <div className="flex justify-between items-start gap-2 flex-wrap">
                              <span className="font-bold text-white text-xs leading-none">{exp.role}</span>
                              <span className="text-[9px] text-gray-500 font-semibold">{exp.duration}</span>
                            </div>
                            <p className="text-[10px] font-semibold text-cyan-400 mt-1">{exp.company}</p>
                            <p className="text-gray-400 text-[11px] leading-relaxed mt-2 line-clamp-3">
                              {exp.description[0]}
                            </p>
                          </motion.div>
                        ))}
                      </motion.div>
                    </Card>
                  </section>

                  {/* Education timeline */}
                  <section id="academic-credentials" aria-label="Academic Credentials Timeline">
                    <h3 className="text-base font-bold font-display text-white mb-4 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-cyan-400" />
                      Academic Credentials
                    </h3>
                    <motion.div 
                      variants={containerVariants}
                      initial="hidden"
                      animate="show"
                      className="flex flex-col gap-4"
                    >
                      {education.map((edu) => (
                        <motion.div key={edu.degree} variants={itemVariants}>
                          <Card className="bg-glass border-white/5 p-5">
                            <div className="flex justify-between items-start mb-2 flex-wrap gap-1">
                              <h4 className="font-bold text-white text-sm">{edu.degree}</h4>
                              <span className="text-[10px] text-cyan-400 font-semibold">{edu.year}</span>
                            </div>
                            <p className="text-xs font-semibold text-gray-400 mb-2">{edu.institution}</p>
                            <p className="text-xs text-gray-500 leading-relaxed">{edu.description}</p>
                          </Card>
                        </motion.div>
                      ))}
                    </motion.div>
                  </section>
                </div>
              </motion.div>
            )}

            {/* TAB 4: SKILLS MATRIX (ABOUT SKILLS COMPONENT) */}
            {activeTab === 'skills' && (
              <motion.div
                key="tab-skills"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-6"
              >
                <div className="border-b border-white/5 pb-6 text-left">
                  <h2 className="text-xl font-bold font-display text-white">Full Stack Skills Matrix</h2>
                  <p className="text-xs text-gray-400 mt-1">Interactively review technologies, devtools, and languages used in implementations.</p>
                </div>

                {/* Skills Tab categories */}
                <div className="flex flex-wrap gap-2 justify-start">
                  {SKILL_CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      id={`pills-skill-${category.id}`}
                      onClick={() => setActiveSkillCategory(category.id)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 ${
                        activeSkillCategory === category.id
                          ? 'bg-cyan-400 border-cyan-400 text-black shadow-[0_2px_10px_rgba(6,182,212,0.25)]'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>

                {/* Skills Cards Grid */}
                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4"
                >
                  {filteredSkills.map((skill) => (
                    <motion.div key={skill.name} variants={itemVariants} className="h-full">
                      <Card 
                        className="h-full bg-glass flex flex-col p-5 border-white/5 relative overflow-hidden group hover:border-cyan-500/10"
                        hoverable={true}
                      >
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 to-violet-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                        <div className="flex items-center gap-2 mb-2.5">
                          {skill.image && (
                            <img
                              src={skill.image}
                              alt=""
                              className="w-4 h-4 object-contain"
                              onError={(e) => { e.currentTarget.style.display = 'none'; }}
                            />
                          )}
                          <h4 className="text-sm font-bold font-display text-white">{skill.name}</h4>
                        </div>
                        <p className="text-[11px] text-gray-400 flex-1 leading-relaxed mb-1">{skill.description}</p>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}

            {/* TAB 5: MESSAGE CENTER (CONTACT PAGE CONSOLIDATED) */}
            {activeTab === 'contact' && (
              <motion.div
                key="tab-contact"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto w-full"
              >
                {/* Contact information details */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  <h2 className="text-xl font-bold font-display text-white">Direct Message Client</h2>
                  <p className="text-xs text-gray-400 leading-relaxed mb-2">
                    Have a contract role, developer vacancy, or custom application in mind? Submit the form, and the request logs will notify me within 24 hours.
                  </p>

                  <Card className="bg-glass border-white/5 p-5 flex items-center gap-4 hover:border-cyan-500/20">
                    <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase font-bold text-gray-500">Email Address</h4>
                      <a
                        href={`mailto:${DEVELOPER_INFO.email}`}
                        className="text-xs font-semibold text-white hover:text-cyan-400 transition-colors mt-0.5 block"
                      >
                        {DEVELOPER_INFO.email}
                      </a>
                    </div>
                  </Card>

                  <Card className="bg-glass border-white/5 p-5 flex items-center gap-4 hover:border-cyan-500/20">
                    <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase font-bold text-gray-500">Location</h4>
                      <p className="text-xs font-semibold text-white mt-0.5">
                        {DEVELOPER_INFO.location}
                      </p>
                    </div>
                  </Card>
                </div>

                {/* Form client interface */}
                <div className="lg:col-span-7">
                  <Card className="bg-glass border-white/5 p-6 relative overflow-hidden">
                    {contactStatus === 'success' ? (
                      <div className="flex flex-col items-center text-center py-8">
                        <CheckCircle className="w-12 h-12 text-emerald-400 mb-4 animate-bounce" />
                        <h3 className="text-lg font-bold text-white mb-1">Message Submitted!</h3>
                        <p className="text-xs text-gray-400 max-w-sm mb-6 leading-relaxed">
                          Thank you for writing. Your message has been safely registered, and I will get back to you shortly.
                        </p>
                        <Button id="reset-contact-btn" variant="outline" size="sm" onClick={() => setContactStatus(null)}>
                          Send Another Message
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
                        {contactStatus === 'error' && (
                          <div className="flex items-center gap-2 p-3 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                            <AlertTriangle className="w-4 h-4" />
                            <span>{contactErrors.api || 'Failed to submit form. Please try again.'}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <Input
                            label="Full Name"
                            id="name"
                            placeholder="Jane Doe"
                            value={contactForm.name}
                            onChange={handleContactChange}
                            error={contactErrors.name}
                            disabled={contactLoading}
                            className="text-xs py-2.5 text-white"
                          />
                          <Input
                            label="Email Address"
                            id="email"
                            type="email"
                            placeholder="jane@example.com"
                            value={contactForm.email}
                            onChange={handleContactChange}
                            error={contactErrors.email}
                            disabled={contactLoading}
                            className="text-xs py-2.5 text-white"
                          />
                        </div>

                        <Input
                          label="Subject"
                          id="subject"
                          placeholder="Project Consultation Quote"
                          value={contactForm.subject}
                          onChange={handleContactChange}
                          error={contactErrors.subject}
                          disabled={contactLoading}
                          className="text-xs py-2.5 text-white"
                        />

                        <Input
                          label="Message Content"
                          id="message"
                          type="textarea"
                          placeholder="Provide details about requirements..."
                          value={contactForm.message}
                          onChange={handleContactChange}
                          error={contactErrors.message}
                          disabled={contactLoading}
                          rows={3}
                          className="text-xs py-2.5 text-white"
                        />

                        <Button
                          id="submit-contact-btn"
                          type="submit"
                          variant="primary"
                          className="w-full mt-2 gap-2 text-xs uppercase font-bold tracking-wider py-2.5"
                          isLoading={contactLoading}
                        >
                          <Send className="w-3.5 h-3.5" />
                          Submit Message
                        </Button>
                      </form>
                    )}
                  </Card>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* DETAILED MODAL OVERLAY FOR PROJECTS INSPECT */}
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject?.title}
        >
          {selectedProject && (
            <div className="flex flex-col gap-5 text-left">
              <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-white/10 bg-slate-950">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="object-cover w-full h-full"
                />
              </div>

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-1.5">Overview</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {selectedProject.longDescription}
                </p>
              </div>

              {selectedProject.features && selectedProject.features.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-1.5">Key Features</h4>
                  <ul className="list-disc list-inside text-xs text-gray-300 flex flex-col gap-1 pl-1">
                    {selectedProject.features.map((feature, idx) => (
                      <li key={idx} className="leading-relaxed">{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-1.5">Technologies Used</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-[10px]">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-3 border-t border-white/5 mt-2">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button id="modal-github-link-btn" variant="glass" className="w-full gap-2 text-xs font-bold py-2.5">
                    <Github className="w-3.5 h-3.5" />
                    GitHub Repo
                  </Button>
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button id="modal-live-link-btn" variant="primary" className="w-full gap-2 text-xs font-bold py-2.5">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live Demo
                  </Button>
                </a>
              </div>
            </div>
          )}
        </Modal>

      </Container>
    </main>
  );
}
