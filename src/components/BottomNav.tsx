import React from 'react';
import { LayoutGrid, User, Mail } from 'lucide-react';

interface BottomNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  ariaLabel: string;
}

const navItems: NavItem[] = [
  {
    id: 'projects',
    label: 'Proyectos',
    icon: <LayoutGrid size={20} aria-hidden="true" />,
    ariaLabel: 'Ir a Mis Proyectos',
  },
  {
    id: 'about',
    label: 'Sobre Mí',
    icon: <User size={20} aria-hidden="true" />,
    ariaLabel: 'Ir a Sobre Mí',
  },
  {
    id: 'contact',
    label: 'Contacto',
    icon: <Mail size={20} aria-hidden="true" />,
    ariaLabel: 'Ir a Contacto',
  },
];

export default function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  return (
    <nav
      aria-label="Navegación principal"
      className="sticky bottom-0 z-20 border-t border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 px-4 pb-5 pt-3 backdrop-blur-xl"
    >
      <div className="flex items-center justify-around gap-2" role="list">
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              role="listitem"
              onClick={() => onNavigate(item.id)}
              aria-label={item.ariaLabel}
              aria-current={isActive ? 'page' : undefined}
              className={`group flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 transition-colors ${
                isActive
                  ? 'text-primary'
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                  isActive
                    ? 'bg-primary/10 dark:bg-primary/20'
                    : 'group-hover:bg-slate-100 dark:group-hover:bg-slate-800'
                }`}
              >
                {item.icon}
              </div>
              <span className={`text-[10px] tracking-wide ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
