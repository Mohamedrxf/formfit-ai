import { type ReactNode, useState } from 'react';
import { Link, useLocation } from 'wouter';
import {
  Accessibility,
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronRight,
  Dumbbell,
  LayoutDashboard,
  Menu,
  Play,
  ScanLine,
  Search,
  Settings,
  SlidersHorizontal,
  Utensils,
  X,
} from 'lucide-react';
import { navItems, profile } from '@/lib/formfit-data';

const iconMap = {
  LayoutDashboard,
  CalendarDays,
  Dumbbell,
  BookOpen,
  ScanLine,
  Accessibility,
  Utensils,
  ChartNoAxesCombined,
};

export function Icon({ name, size = 18 }: { name: keyof typeof iconMap; size?: number }) {
  const Component = iconMap[name];
  return <Component size={size} strokeWidth={1.8} />;
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/dashboard" className="flex items-center gap-3" data-testid="link-brand">
      <span className="relative grid size-8 place-items-center rounded-[10px] bg-[#baff45] text-[#111319]">
        <span className="absolute h-4 w-[2px] rotate-45 bg-[#111319]" />
        <span className="absolute h-[2px] w-4 rotate-45 bg-[#111319]" />
      </span>
      {!compact && (
        <span className="ff-display text-[17px] font-bold tracking-[-.04em]">
          FORMFIT<span className="text-[#baff45]">.</span>
        </span>
      )}
    </Link>
  );
}

function SidebarLink({ item, active }: { item: (typeof navItems)[number]; active: boolean }) {
  return (
    <Link
      href={item.href}
      data-testid={`link-nav-${item.label.toLowerCase().replaceAll(' ', '-')}`}
      className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-colors ${
        active
          ? 'bg-[#baff45] text-[#111319]'
          : 'text-[#8f969f] hover:bg-[#171b22] hover:text-[#eef0e6]'
      }`}
    >
      <Icon name={item.icon as keyof typeof iconMap} size={17} />
      <span>{item.label}</span>
      {item.accent && !active && <span className="ml-auto size-1.5 rounded-full bg-[#baff45]" />}
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const current = navItems.find(
    (item) => location === item.href || location.startsWith(`${item.href}/`)
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const pageTitle = current?.label ?? 'Formfit AI';

  return (
    <div className="ff-shell ff-noise flex min-h-[100dvh]">
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[238px] flex-col border-r border-[#242a31] bg-[#0d1015] px-4 py-5 transition-transform md:sticky md:top-0 md:h-[100dvh] md:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="mb-8 flex items-center justify-between px-2">
          <Logo />
          <button
            className="rounded-lg p-2 text-[#8f969f] md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            data-testid="button-close-menu"
          >
            <X size={18} />
          </button>
        </div>
        <div className="mb-3 px-3 ff-mono text-[9px] uppercase tracking-[.2em] text-[#555e68]">
          Your training floor
        </div>
        <nav className="flex flex-1 flex-col gap-1">
          {navItems.map((item) => (
            <span key={item.href} onClick={() => setMobileOpen(false)}>
              {<SidebarLink item={item} active={current?.href === item.href} />}
            </span>
          ))}
        </nav>
        <Link
          href="/workouts/lower-power"
          className="ff-button mb-4 flex items-center gap-3 rounded-2xl bg-[#baff45] px-3 py-3 text-[#111319]"
          data-testid="link-start-workout"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-[#10140d] text-[#baff45]">
            <Play size={14} fill="currentColor" />
          </span>
          <span className="flex flex-1 flex-col text-left">
            <span className="text-[11px] font-extrabold uppercase tracking-[.08em]">
              Start workout
            </span>
            <span className="text-[10px] opacity-60">Lower power · 62 min</span>
          </span>
          <ArrowUpRight size={16} />
        </Link>
        <div className="border-t border-[#242a31] pt-4">
          <Link
            href="/profile"
            className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-[#171b22]"
            data-testid="link-profile-sidebar"
          >
            <span className="grid size-8 place-items-center rounded-full bg-[#27332a] ff-mono text-[11px] font-medium text-[#baff45]">
              {profile.initials}
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-[12px] font-bold">{profile.name}</span>
              <span className="text-[10px] text-[#737d87]">Level 04 · Builder</span>
            </span>
            <Settings size={15} className="text-[#737d87]" />
          </Link>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[#242a31]/80 bg-[#111319]/90 px-5 backdrop-blur-xl md:px-9">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 text-[#c6ccd0] md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              data-testid="button-open-menu"
            >
              <Menu size={20} />
            </button>
            <span className="hidden text-[12px] font-semibold text-[#737d87] md:inline">
              Workspace /
            </span>
            <span className="text-[13px] font-bold">{pageTitle}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              className="hidden rounded-lg border border-[#242a31] p-2 text-[#8f969f] hover:text-[#eef0e6] sm:block"
              aria-label="Search"
              data-testid="button-global-search"
            >
              <Search size={17} />
            </button>
            <button
              className="relative rounded-lg border border-[#242a31] p-2 text-[#8f969f] hover:text-[#eef0e6]"
              aria-label="Notifications"
              data-testid="button-notifications"
            >
              <Bell size={17} />
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-[#baff45]" />
            </button>
            <Link
              href="/settings"
              className="rounded-lg border border-[#242a31] p-2 text-[#8f969f] hover:text-[#eef0e6]"
              aria-label="Settings"
              data-testid="link-settings-header"
            >
              <SlidersHorizontal size={17} />
            </Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1420px] px-5 py-7 pb-28 md:px-9 md:py-9 md:pb-12">
          {children}
        </main>
      </div>
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex h-[70px] items-center justify-around border-t border-[#242a31] bg-[#0d1015]/95 px-3 backdrop-blur-xl md:hidden">
        {navItems.slice(0, 5).map((item) => (
          <Link
            href={item.href}
            key={item.href}
            className={`flex min-w-[54px] flex-col items-center gap-1 rounded-lg py-1.5 ${current?.href === item.href ? 'text-[#baff45]' : 'text-[#737d87]'}`}
            data-testid={`link-mobile-${item.label.toLowerCase().replaceAll(' ', '-')}`}
          >
            <Icon name={item.icon as keyof typeof iconMap} size={18} />
            <span className="text-[9px] font-semibold">
              {item.label === 'AI Form Coach' ? 'Coach' : item.label}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div className="ff-reveal">
        <div className="ff-mono mb-3 text-[10px] uppercase tracking-[.2em] text-[#baff45]">
          {eyebrow}
        </div>
        <h1 className="ff-display text-3xl font-semibold leading-[1.04] tracking-[-.05em] text-[#f4f5ee] md:text-[42px]">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-[620px] text-[13px] leading-6 text-[#8f969f]">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
}) {
  const styles =
    variant === 'primary'
      ? 'bg-[#baff45] text-[#111319] hover:bg-[#c9ff68]'
      : variant === 'secondary'
        ? 'border border-[#343b43] bg-[#191e26] text-[#eef0e6] hover:border-[#baff45]/50'
        : 'text-[#a3abb2] hover:bg-[#1a2027] hover:text-[#eef0e6]';
  return (
    <button
      {...props}
      className={`ff-button inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[12px] font-extrabold ${styles} ${className}`}
    />
  );
}

export function Chip({
  children,
  tone = 'default',
}: {
  children: ReactNode;
  tone?: 'default' | 'lime' | 'cyan' | 'orange';
}) {
  const colors = {
    default: 'border-[#30373f] bg-[#171c22] text-[#9da5ab]',
    lime: 'border-[#baff45]/25 bg-[#baff45]/10 text-[#baff45]',
    cyan: 'border-[#7fe7d6]/25 bg-[#7fe7d6]/10 text-[#7fe7d6]',
    orange: 'border-[#f5b35e]/25 bg-[#f5b35e]/10 text-[#f5b35e]',
  };
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-1 ff-mono text-[9px] uppercase tracking-[.1em] ${colors[tone]}`}
    >
      {children}
    </span>
  );
}

export function Card({ children, className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`ff-card rounded-2xl ${className}`} />;
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-[13px] font-extrabold uppercase tracking-[.12em] text-[#e5e9e2]">
        {children}
      </h2>
      {action}
    </div>
  );
}

export function ProgressBar({ value, color = '#baff45' }: { value: number; color?: string }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-[#282e35]">
      <div
        className="ff-bar h-full rounded-full"
        style={{ width: `${value}%`, backgroundColor: color }}
      />
    </div>
  );
}

export function Stat({
  label,
  value,
  delta,
  accent = '#baff45',
}: {
  label: string;
  value: string;
  delta?: string;
  accent?: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <span className="size-1.5 rounded-full" style={{ backgroundColor: accent }} />
        <span className="ff-mono text-[9px] uppercase tracking-[.13em] text-[#737d87]">
          {label}
        </span>
      </div>
      <div className="ff-display text-[27px] font-semibold">{value}</div>
      {delta && <div className="mt-1 text-[11px] font-semibold text-[#baff45]">{delta}</div>}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <Card className="flex min-h-[220px] flex-col items-center justify-center p-8 text-center">
      <div className="mb-4 grid size-11 place-items-center rounded-xl border border-dashed border-[#4a535c] text-[#737d87]">
        <ChevronRight size={18} />
      </div>
      <h3 className="text-sm font-bold">{title}</h3>
      <p className="mt-2 max-w-sm text-xs leading-5 text-[#737d87]">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </Card>
  );
}
