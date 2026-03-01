import React from 'react';
import { motion } from 'motion/react';
import { Menu, Search, ChevronDown, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { projects } from '../constants';
import BottomNav from './BottomNav';

interface HomeProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Home({ onNavigate, currentPage, isDark, onToggleTheme }: HomeProps) {
  return (
    <div className={`flex flex-col min-h-screen ${isDark ? 'dark' : ''}`}>
      {/* Header */}
      <header
        className="sticky top-0 z-50 flex items-center bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md p-4 pb-2 justify-between border-b border-slate-200 dark:border-slate-800 transition-colors"
      >
        <button
          aria-label="Abrir menú de navegación"
          className="text-slate-900 dark:text-slate-100 flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Menu size={24} aria-hidden="true" />
        </button>

        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Portafolio
        </h2>

        <div className="flex items-center gap-1">
          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleTheme}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            aria-pressed={isDark}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-slate-100"
          >
            {isDark
              ? <Sun size={20} aria-hidden="true" />
              : <Moon size={20} aria-hidden="true" />
            }
          </button>
          <button
            aria-label="Buscar proyectos"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-slate-100"
          >
            <Search size={20} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        aria-labelledby="hero-heading"
        className="flex flex-col items-center justify-center px-6 pt-12 pb-8 text-center min-h-[40vh]"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 inline-flex h-10 items-center justify-center rounded-full bg-primary/10 dark:bg-primary/20 px-4"
        >
          <span className="text-sm font-semibold text-primary">Desarrollador iOS & Web</span>
        </motion.div>

        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-900 dark:text-slate-100 tracking-tight text-5xl font-extrabold leading-[1.1] mb-6"
        >
          Mis<br />Aplicaciones
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-slate-500 dark:text-slate-400 text-lg font-normal leading-relaxed max-w-sm mx-auto mb-10"
        >
          Innovación en cada píxel. Descubre mis proyectos destacados diseñados para el futuro.
        </motion.p>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-4 text-slate-400 dark:text-slate-500"
          aria-hidden="true"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Projects Grid */}
      <section aria-label="Proyectos destacados" className="flex flex-col gap-6 p-4 pb-6">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:shadow-lg"
          >
            {/* Card Image */}
            <div className="w-full aspect-[4/3] bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
              <img
                src={project.image}
                alt={`Captura de pantalla de ${project.title}`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4">
                <span className={`${project.categoryColor} text-white text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider`}>
                  {project.category}
                </span>
              </div>
            </div>

            {/* Card Content */}
            <div className="flex flex-col gap-3 p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight tracking-tight mb-1">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{project.subtitle}</p>
                </div>
                <ArrowUpRight
                  className="text-slate-400 dark:text-slate-500 group-hover:text-primary transition-colors shrink-0"
                  size={24}
                  aria-hidden="true"
                />
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-2">
                {project.description}
              </p>

              {/* Tech Stack tags */}
              <div className="flex flex-wrap gap-1.5" aria-label={`Tecnologías de ${project.title}`}>
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                onClick={() => onNavigate('projects')}
                aria-label={`Ver detalles de ${project.title}`}
                className="mt-2 w-full flex cursor-pointer items-center justify-center rounded-lg h-10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-semibold hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors border border-slate-200 dark:border-slate-700"
              >
                Ver Detalles
              </button>
            </div>
          </motion.article>
        ))}
      </section>

      {/* Footer CTA */}
      <div className="px-4 pb-6 pt-2">
        <div className="rounded-2xl bg-primary p-8 text-center shadow-lg shadow-primary/30">
          <h3 className="text-white text-2xl font-bold mb-3">¿Tienes una idea?</h3>
          <p className="text-white/80 text-sm mb-6 max-w-xs mx-auto">
            Convierte tu visión en una aplicación móvil de alto impacto.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-white text-primary hover:bg-slate-50 active:scale-95 px-6 py-3 rounded-full font-bold text-sm transition-all shadow-sm"
          >
            Contáctame
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentPage={currentPage} onNavigate={onNavigate} />
    </div>
  );
}
