import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Upload,
  SlidersHorizontal,
  Headphones,
  BookMarked,
  ClipboardCheck,
  TrendingUp,
  Settings,
  Menu,
  X,
  Sun,
  Moon,
  Contrast,
  LogOut,
  Home,
} from 'lucide-react';
import { Logo } from '../components/common/Logo';
import { SkipLink } from '../components/common/SkipLink';
import { useAccessibility } from '../context/AccessibilityContext';
import { useAuth } from '../context/AuthContext';

interface DashboardLayoutProps {
  children: React.ReactNode;
  pageTitle: string;
  breadcrumb?: string;
}

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/upload', label: 'Document Upload', icon: Upload },
  { to: '/configure', label: 'Teaching Setup', icon: SlidersHorizontal },
  { to: '/teach', label: 'AI Teaching Studio', icon: Headphones },
  { to: '/notes', label: 'Important Notes', icon: BookMarked },
  { to: '/quiz', label: 'Practice Quiz', icon: ClipboardCheck },
  { to: '/progress', label: 'Learning Progress', icon: TrendingUp },
  { to: '/settings', label: 'Settings & Accessibility', icon: Settings },
];

export function DashboardLayout({
  children,
  pageTitle,
  breadcrumb,
}: DashboardLayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { prefs, toggleTheme, toggleHighContrast } = useAccessibility();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderNavLinks = (onNavigate?: () => void) => (
    <ul className="space-y-1">
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
        const isCurrent = location.pathname === to;
        return (
          <li key={to}>
            <NavLink
              to={to}
              onClick={onNavigate}
              aria-current={isCurrent ? 'page' : undefined}
              className={({ isActive }) =>
                `flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)] font-semibold'
                    : 'text-[var(--lm-text-secondary)] hover:bg-[var(--lm-bg-subtle)] hover:text-[var(--lm-text-primary)]'
                }`
              }
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isCurrent ? 'text-[var(--lm-accent-text)]' : 'text-[var(--lm-text-muted)]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">{label}</span>
            </NavLink>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="flex min-h-screen bg-[var(--lm-bg-canvas)] text-[var(--lm-text-primary)]">
      <SkipLink />

      {/* Desktop Persistent Sidebar */}
      <aside
        aria-label="Student workspace navigation"
        className="hidden lg:flex lg:w-[260px] lg:shrink-0 lg:flex-col border-r border-[var(--lm-border)] bg-[var(--lm-bg-surface)]"
      >
        <div className="flex h-16 items-center justify-between border-b border-[var(--lm-border)] px-5">
          <Link to="/dashboard" aria-label="LearnMate Student Dashboard">
            <Logo size="sm" />
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Sidebar menu">
          {renderNavLinks()}
        </nav>

        <div className="border-t border-[var(--lm-border)] p-4 space-y-3">
          <div className="rounded-xl bg-[var(--lm-bg-subtle)] px-3.5 py-2.5">
            <p className="truncate text-sm font-semibold text-[var(--lm-text-primary)]">
              {user?.fullName ?? 'Amina Tariq'}
            </p>
            <p className="truncate text-xs text-[var(--lm-text-muted)]">
              {user?.email ?? 'Demo Student Mode'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--lm-border)] px-3 text-xs font-medium text-[var(--lm-text-secondary)] hover:bg-[var(--lm-bg-subtle)] hover:text-[var(--lm-text-primary)]"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Landing</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--lm-border)] px-3 text-xs font-medium text-[var(--lm-text-secondary)] hover:bg-[var(--lm-bg-subtle)] hover:text-[var(--lm-text-primary)]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Slide-Over Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Workspace navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-[var(--lm-bg-surface)] shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-[var(--lm-border)] px-4">
              <Logo size="sm" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--lm-border)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4">
              {renderNavLinks(() => setDrawerOpen(false))}
            </nav>
            <div className="border-t border-[var(--lm-border)] p-4 flex gap-2">
              <Link
                to="/"
                onClick={() => setDrawerOpen(false)}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--lm-border)] text-sm font-medium"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>Home</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--lm-border)] text-sm font-medium"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Compact Top Header (keeps mobile sticky height <= 15%) */}
        <header className="sticky top-0 z-30 flex h-14 sm:h-16 items-center justify-between gap-4 border-b border-[var(--lm-border)] bg-[var(--lm-bg-surface)]/95 px-4 sm:px-6 backdrop-blur-sm">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--lm-border)] lg:hidden shrink-0"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-xs text-[var(--lm-text-muted)]">
                LearnMate / {breadcrumb ?? pageTitle}
              </p>
              <h1 className="truncate font-display text-base sm:text-lg font-bold text-[var(--lm-text-primary)]">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={prefs.highContrast}
              aria-label={prefs.highContrast ? 'Disable high contrast mode' : 'Enable high contrast mode'}
              title="Toggle High Contrast (Alt+H)"
              className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                prefs.highContrast
                  ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)]'
                  : 'border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)]'
              }`}
            >
              <Contrast className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Contrast</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${prefs.theme === 'light' ? 'dark' : 'light'} theme`}
              title="Toggle Theme (Alt+T)"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 text-xs font-medium text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)] transition-colors whitespace-nowrap"
            >
              {prefs.theme === 'light' ? (
                <>
                  <Moon className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Light</span>
                </>
              )}
            </button>
          </div>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 focus:outline-none"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
