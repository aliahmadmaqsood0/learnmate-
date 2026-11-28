import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { Logo } from '../components/common/Logo';
import { SkipLink } from '../components/common/SkipLink';
import { useAccessibility } from '../context/AccessibilityContext';
import { useAuth } from '../context/AuthContext';

interface PublicLayoutProps {
  children: React.ReactNode;
}

export function PublicLayout({ children }: PublicLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { prefs, toggleTheme } = useAccessibility();
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const isLanding = location.pathname === '/';

  const navLinks = [
    { label: 'Home', href: isLanding ? '#top' : '/' },
    { label: 'Features', href: isLanding ? '#features' : '/#features' },
    { label: 'How It Works', href: isLanding ? '#how-it-works' : '/#how-it-works' },
    { label: 'Accessibility', href: isLanding ? '#accessibility' : '/#accessibility' },
  ];

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[var(--lm-bg-canvas)] text-[var(--lm-text-primary)]">
      <SkipLink />

      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--lm-border)] bg-[var(--lm-bg-surface)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand wordmark */}
          <Link
            to="/"
            aria-label="LearnMate Home"
            className="rounded-lg focus-visible:outline-offset-4"
          >
            <Logo size="md" />
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--lm-text-secondary)]"
          >
            {navLinks.map((item) =>
              item.href.startsWith('#') ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="py-1 transition-colors hover:text-[var(--lm-accent-text)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className="py-1 transition-colors hover:text-[var(--lm-accent-text)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Zone 3: Auth actions */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <Link
              to={isAuthenticated ? '/dashboard' : '/login'}
              className="text-sm font-medium text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)] transition-colors whitespace-nowrap shrink-0"
            >
              {isAuthenticated ? 'Open Dashboard' : 'Login'}
            </Link>
            <Link
              to={isAuthenticated ? '/teach' : '/register'}
              className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[var(--lm-accent)] px-4 py-2 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] transition-colors whitespace-nowrap shrink-0"
            >
              {isAuthenticated ? 'Teaching Studio' : 'Sign Up'}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-controls="public-mobile-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--lm-border)] text-[var(--lm-text-primary)] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            id="public-mobile-menu"
            aria-label="Mobile navigation"
            className="border-t border-[var(--lm-border)] bg-[var(--lm-bg-surface)] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((item) =>
                item.href.startsWith('#') ? (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)]"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <div className="mt-3 flex flex-col gap-2 border-t border-[var(--lm-border)] pt-3">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--lm-border)] font-medium text-[var(--lm-text-primary)]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--lm-accent)] font-semibold text-[var(--lm-accent-on-fill)]"
                >
                  Sign Up
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      <footer className="border-t border-[var(--lm-border)] bg-[var(--lm-bg-surface)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="space-y-2">
            <Logo size="sm" />
            <p className="max-w-md text-sm text-[var(--lm-text-secondary)]">
              Voice-first educational tutor designed for visually impaired, low-vision, and audio-first university students. Built for WCAG 2.2 Level AA accessibility.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--lm-text-secondary)]">
            <Link to="/settings" className="hover:text-[var(--lm-accent-text)] hover:underline">
              Accessibility Preferences
            </Link>
            <Link to="/dashboard" className="hover:text-[var(--lm-accent-text)] hover:underline">
              Demo Dashboard
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${prefs.theme === 'light' ? 'dark' : 'light'} theme`}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-sage-soft)]"
            >
              {prefs.theme === 'light' ? (
                <>
                  <Moon className="h-4 w-4" aria-hidden="true" />
                  <span>Dark theme</span>
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4" aria-hidden="true" />
                  <span>Light theme</span>
                </>
              )}
            </button>
          </div>
        </div>
        <div className="border-t border-[var(--lm-border)] px-4 py-4 text-center text-xs text-[var(--lm-text-muted)]">
          © {new Date().getFullYear()} LearnMate · Frontend Prototype with Simulated AI Teaching & Browser SpeechSynthesis
        </div>
      </footer>
    </div>
  );
}
