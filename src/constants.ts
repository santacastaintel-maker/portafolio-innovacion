export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'Fintech' | 'Productivity' | 'Health';
  categoryColor: string;
  badgeColor: string;
  badgeLabel: string;
  image: string;
  techStack: string[];
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'PRISCA .925',
    subtitle: 'Atelier de Joyería de Plata',
    description: 'Gestión inteligente de inventario y atención personalizada para joyería premium de Taxco. Incluye panel de control, bóveda de piezas y asistente inteligente.',
    category: 'Fintech',
    categoryColor: 'bg-primary',
    badgeColor: 'bg-primary/90',
    badgeLabel: 'Fintech / Luxury',
    image: '/projects/prisca.png',
    techStack: ['JavaScript', 'Vanilla CSS', 'Supabase'],
    demoUrl: '/demo-apps/prisca/index.html',
  },
  {
    id: '2',
    title: 'CAFE_DECK',
    subtitle: 'Sistema de Puntos y Recompensas',
    description: 'Plataforma interactiva para cafeterías de especialidad. Gamificación de la experiencia del cliente mediante decks de beneficios y sistema de puntos.',
    category: 'Productivity',
    categoryColor: 'bg-indigo-500',
    badgeColor: 'bg-indigo-500/90',
    badgeLabel: 'Loyalty / F&B',
    image: '/projects/cafe_deck.png',
    techStack: ['React', 'Vite', 'Tailwind CSS'],
    demoUrl: '/demo-apps/cafe-deck/index.html',
  },
  {
    id: '3',
    title: 'gymRAT (Fitness Flow)',
    subtitle: 'Ecosistema de Salud y Rendimiento',
    description: 'Hub de prototipos NextGen para gestión de gimnasios. Monitoreo de asistencia, recompensas Golden Dumbbells y Coach con IA integrado.',
    category: 'Health',
    categoryColor: 'bg-rose-500',
    badgeColor: 'bg-rose-500/90',
    badgeLabel: 'HealthTech / IA',
    image: '/projects/gymrat.png',
    techStack: ['HTML5', 'Tailwind', 'AI Integration'],
    demoUrl: '/demo-apps/gymrat/index.html',
  },
];
