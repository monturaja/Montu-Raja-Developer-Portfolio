'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, RefreshCw, Layers } from 'lucide-react';
import { Github } from '@/components/common/Icons';
import Container from '@/components/common/Container';
import SectionTitle from '@/components/common/SectionTitle';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/common/Button';
import Modal from '@/components/ui/Modal';
import Loader from '@/components/common/Loader';
import { PROJECT_CATEGORIES } from '@/utils/constants';
import { fetchProjects } from '@/services/projectService';
import { projectsData } from '@/data/projects';

export default function ProjectsClient() {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const loadProjects = async () => {
    setLoading(true);
    setError(null);
    const result = await fetchProjects();
    if (result.success && result.projects.length > 0) {
      setProjects(result.projects);
      setFilteredProjects(result.projects);
    } else {
      // Fallback
      setProjects(projectsData);
      setFilteredProjects(projectsData);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  // Handle filtering
  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(
        projects.filter((p) => p.category === selectedCategory)
      );
    }
  }, [selectedCategory, projects]);

  return (
    <main className="py-8 bg-slate-950/40 min-h-screen">
      <Container>
        <SectionTitle
          title="All Creations"
          subtitle="Explore the complete registry of open-source projects, SaaS products, and custom API systems."
        />

        {/* Tab Controls with sliding animation */}
        <nav aria-label="Projects Categories" className="flex flex-wrap justify-center gap-2 mb-12 relative z-10">
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                id={`projects-page-tab-${category.id}`}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 border relative focus:outline-none focus:ring-1 focus:ring-cyan-500/50 ${
                  isActive
                    ? 'border-cyan-400 text-black font-extrabold shadow-[0_4px_15px_rgba(6,182,212,0.3)]'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectsCategory"
                    className="absolute inset-0 bg-cyan-400 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{category.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Dynamic content rendering */}
        {loading ? (
          <Loader />
        ) : error ? (
          <div className="text-center py-12 flex flex-col items-center gap-4">
            <p className="text-red-400">Error loading projects: {error}</p>
            <Button variant="outline" className="gap-2" onClick={loadProjects}>
              <RefreshCw className="w-4 h-4" />
              Retry
            </Button>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No projects found in this category.
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    className="h-full flex flex-col p-0 overflow-hidden bg-glass border-white/5 hover:border-primary/20 group"
                    hoverable={true}
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-white/5">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge variant="primary" className="bg-black/70 uppercase text-[10px]">
                          {project.category}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-lg font-bold font-display text-white mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      
                      <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-1">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-[10px]">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                        <button
                          id={`proj-card-detail-btn-${project.id}`}
                          onClick={() => setSelectedProject(project)}
                          className="text-xs font-bold text-primary hover:text-white flex items-center gap-1 transition-colors focus:outline-none"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          View Details
                        </button>
                        
                        <div className="flex items-center gap-3">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                            title="GitHub Repository"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                            title="Live Site Demo"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Modal Overlay */}
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject?.title}
        >
          {selectedProject && (
            <div className="flex flex-col gap-6 text-left">
              <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-white/10 bg-slate-950">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="object-cover w-full h-full"
                />
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Overview</h4>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {selectedProject.longDescription}
                </p>
              </div>

              {selectedProject.features && selectedProject.features.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Key Features</h4>
                  <ul className="list-disc list-inside text-sm text-gray-300 flex flex-col gap-1.5 pl-2">
                    {selectedProject.features.map((feature, idx) => (
                      <li key={idx} className="leading-relaxed">{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-white/5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="glass" className="w-full gap-2">
                    <Github className="w-4 h-4" />
                    GitHub Repo
                  </Button>
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="primary" className="w-full gap-2">
                    <ExternalLink className="w-4 h-4" />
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
