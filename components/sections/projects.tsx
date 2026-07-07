"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Star } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

export function Projects() {
  return (
    <section id="projects" className="px-6 md:px-16 py-20 md:py-28 max-w-5xl mx-auto">
      <SectionHeading
        index="03"
        filename="projects/"
        title="Projects"
        subtitle="A mix of desktop systems, applied NLP, and OOP fundamentals."
      />

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group rounded-xl glass overflow-hidden hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col"
          >
            <div className="h-40 relative overflow-hidden bg-gradient-to-br from-ink-elevated to-ink flex items-center justify-center dark:from-ink-elevated dark:to-ink">
              <span className="font-mono text-3xl font-bold gradient-text opacity-80 group-hover:scale-110 transition-transform duration-300">
                {project.name}
              </span>
              {project.featured && (
                <span className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-mono px-2 py-1 rounded-full bg-accent/90 text-white">
                  <Star size={10} fill="currentColor" /> featured
                </span>
              )}
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <h3 className="font-mono font-bold text-lg mb-2">{project.name}</h3>
              <p className="text-sm opacity-70 mb-4 leading-relaxed">{project.description}</p>

              <div className="mb-4">
                <p className="font-mono text-[11px] uppercase tracking-wider opacity-50 mb-2">
                  Key features
                </p>
                <ul className="space-y-1">
                  {project.features.map((f) => (
                    <li key={f} className="text-xs opacity-70 flex gap-2">
                      <span className="text-accent">›</span> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-4">
                <p className="font-mono text-[11px] uppercase tracking-wider opacity-50 mb-2">
                  Challenge solved
                </p>
                <p className="text-xs opacity-70 leading-relaxed">{project.challenge}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                {project.technologies.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>

              <div className="flex gap-3 pt-4 border-t border-black/10 dark:border-ink-border">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-mono hover:text-accent transition-colors focus-ring rounded"
                >
                  <Github size={14} /> Source
                </a>
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-mono hover:text-accent transition-colors focus-ring rounded"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                ) : (
                  <span className="flex items-center gap-1.5 text-xs font-mono opacity-40">
                    <ExternalLink size={14} /> No live demo yet
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
