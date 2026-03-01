/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import Home from './components/Home';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { AnimatePresence, motion } from 'motion/react';

type Page = 'home' | 'projects' | 'about' | 'contact';

// Page order for directional slide transitions
const PAGE_ORDER: Page[] = ['home', 'projects', 'about', 'contact'];

function getDirection(from: Page, to: Page): number {
  return PAGE_ORDER.indexOf(to) > PAGE_ORDER.indexOf(from) ? 1 : -1;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [direction, setDirection] = useState(1);
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Sync dark class on <body>
  useEffect(() => {
    document.body.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleNavigate = useCallback((page: string) => {
    const to = page as Page;
    setDirection(getDirection(currentPage, to));
    setCurrentPage(to);
  }, [currentPage]);

  const toggleTheme = useCallback(() => setIsDark((prev) => !prev), []);

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir * -40 }),
  };

  const renderPage = () => {
    const props = { onNavigate: handleNavigate, currentPage, isDark, onToggleTheme: toggleTheme };
    switch (currentPage) {
      case 'home': return <Home {...props} />;
      case 'projects': return <Projects {...props} />;
      case 'contact': return <Contact {...props} />;
      default: return <Home {...props} />;
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-background-dark' : 'bg-background-light'}`}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentPage}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.28, ease: 'easeInOut' }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
