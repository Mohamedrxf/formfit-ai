import { NavItem } from '@/types';

export const NAV_ITEMS: NavItem[] = [
  { href: '/dashboard', label: 'Today', icon: 'LayoutDashboard' },
  { href: '/my-plan', label: 'My plan', icon: 'CalendarDays' },
  { href: '/workouts', label: 'Workouts', icon: 'Dumbbell' },
  { href: '/exercise-library', label: 'Exercise library', icon: 'BookOpen' },
  { href: '/ai-coach', label: 'AI Form Coach', icon: 'ScanLine', accent: true },
  { href: '/muscles', label: 'Muscles', icon: 'Accessibility' },
  { href: '/nutrition', label: 'Nutrition', icon: 'Utensils' },
  { href: '/progress', label: 'Progress', icon: 'ChartNoAxesCombined' },
];
