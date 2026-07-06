'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight, Layers } from 'lucide-react';
import { Github } from '@/components/common/Icons';
import Link from 'next/link';
import Container from '@/components/common/Container';
import SectionTitle from '@/components/common/SectionTitle';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/common/Button';
import Modal from '@/components/ui/Modal';
import { projectsData } from '@/data/projects';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  
  // Showcase only featured projects on home page
  const featuredProjects = projectsData.filter((p) => p.featured);

  return (
    <section className="py-24 bg-slate-950/80 relative">
      <Container>
        <SectionTitle
          title="Featured Creations"
          subtitle="A handpicked collection of applications built with high standards of design and engineering."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card
                className="h-full flex flex-col p-0 overflow-hidden bg-glass border-white/5 hover:border-primary/20 group"
                hoverable={true}
              >
                {/* Image Section */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-white/5">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <Badge variant="primary" className="bg-black/70 uppercase text-[10px]">
                      {project.category}
                    </Badge>
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold font-display text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-[10px]">
                        {tag}
                      </Badge>
                    ))}
                    {project.tags.length > 3 && (
                      <Badge variant="outline" className="text-[10px] text-primary">
                        +{project.tags.length - 3} more
                      </Badge>
                    )}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                    <button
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
        </div>

        {/* View All Projects CTA */}
        <div className="text-center">
          <Link href="/projects">
            <Button variant="outline" size="md" className="gap-2">
              Browse All Projects
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Detail Modal Overlay */}
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject?.title}
        >
          {selectedProject && (
            <div className="flex flex-col gap-6">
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

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Key Features</h4>
                <ul className="list-disc list-inside text-sm text-gray-300 flex flex-col gap-1.5 pl-2">
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx} className="leading-relaxed">{feature}</li>
                  ))}
                </ul>
              </div>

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

              {/* Action row inside Modal */}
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
    </section>
  );
}
