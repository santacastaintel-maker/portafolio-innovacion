import React from 'react';
import { motion } from 'motion/react';
import { Filter, ArrowRight, BarChart3, LayoutGrid, HeartPulse } from 'lucide-react';
import { projects, Project } from '../constants';
import BottomNav from './BottomNav';

interface ProjectsProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

// Map category to icon
const CATEGORY_ICONS: Record<Project['category'], React.ReactNode> = {
  Fintech: <BarChart3 size={18} aria-hidden="true" />,
  Productivity: <LayoutGrid size={18} aria-hidden="true" />,
  Health: <HeartPulse size={18} aria-hidden="true" />,
};

export default function Projects({ onNavigate, currentPage, isDark }: ProjectsProps) {
  return (
    <div className={`relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-white dark:bg-slate-900 shadow-2xl ${isDark ? 'dark' : ''}`}>

      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between bg-white/80 dark:bg-slate-900/80 px-6 py-4 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Mis Proyectos
        </h2>
        <button
          aria-label="Filtrar proyectos"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <Filter size={20} aria-hidden="true" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 py-6 space-y-6">
        {/* Intro Text */}
        <div className="px-2 pb-2">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 mb-2">
            Innovación <span className="text-primary">Digital</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
            Explora una colección de aplicaciones diseñadas para resolver problemas reales con soluciones elegantes y escalables.
          </p>
        </div>

        {/* Project Cards */}
        <ul role="list" aria-label="Lista de proyectos" className="space-y-6">
          {projects.map((project, index) => (
            <motion.li
              key={project.id}
              role="listitem"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-lg"
            >
              {/* Card Image */}
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-700 relative">
                <img
                  src={project.image}
                  alt={`Interfaz de ${project.title}`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm text-white">
                    {CATEGORY_ICONS[project.category]}
                  </div>
                  <span className={`rounded-full ${project.badgeColor} px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-sm`}>
                    {project.badgeLabel}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5">
                <div className="mb-3">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack + CTA */}
                <div className="flex items-center justify-between pt-2 gap-2">
                  <div
                    className="flex flex-wrap gap-1"
                    aria-label={`Stack tecnológico de ${project.title}`}
                  >
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      aria-label={`Ver demo de ${project.title}`}
                      className="group/btn flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                    >
                      Ver Demo
                      <ArrowRight
                        size={18}
                        aria-hidden="true"
                        className="transition-transform group-hover/btn:translate-x-0.5"
                      />
                    </a>
                  )}
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </main>

      {/* Bottom Navigation */}
      <BottomNav currentPage={currentPage} onNavigate={onNavigate} />
    </div>
  );
}
