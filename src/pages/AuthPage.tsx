import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { PublicLayout } from '../layouts/PublicLayout';
import { useAuth } from '../context/AuthContext';
import { useAccessibility } from '../context/AccessibilityContext';
import type { TeachingLanguage } from '../types';

export function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const initialMode = location.pathname === '/register' ? 'register' : 'login';

  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const { loginDemo, registerDemo, enterQuickDemo } = useAuth();
  const {
    setHighContrast,
    setFontScale,
    setReducedMotion,
    setLanguage,
    setScreenReaderVerbose,
    announce,
  } = useAccessibility();

  // Login state (passwords are never persisted)
  const [loginEmail, setLoginEmail] = useState('amina.tariq@university.edu');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotResetNotice, setForgotResetNotice] = useState('');

  // Registration state
  const [fullName, setFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [preferredLanguage, setPreferredLanguage] = useState<TeachingLanguage>('en');
  const [optHighContrast, setOptHighContrast] = useState(false);
  const [optLargeText, setOptLargeText] = useState(false);
  const [optReducedMotion, setOptReducedMotion] = useState(false);
  const [optScreenReader, setOptScreenReader] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const switchMode = (next: 'login' | 'register') => {
    setMode(next);
    setErrors({});
    setForgotResetNotice('');
    navigate(next === 'register' ? '/register' : '/login', { replace: true });
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!loginEmail.trim() || !loginEmail.includes('@')) {
      nextErrors.loginEmail = 'Please enter a valid student email address.';
    }
    if (loginPassword.trim().length < 6) {
      nextErrors.loginPassword = 'Please enter a password of at least 6 characters (simulated check only).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      announce('Please fix the highlighted login form errors.', 'assertive');
      return;
    }

    setErrors({});
    // Security: password is never passed to storage or auth context
    loginDemo(loginEmail, rememberMe);
    announce('Signed in to LearnMate demo session.', 'polite');
    navigate('/dashboard');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!regEmail.trim() || !regEmail.includes('@')) {
      nextErrors.regEmail = 'Please enter a valid email address.';
    }
    if (regPassword.length < 8) {
      nextErrors.regPassword = 'Choose a password with at least 8 characters.';
    }
    if (confirmPassword !== regPassword) {
      nextErrors.confirmPassword = 'Passwords do not match. Please re-enter to confirm.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      announce('Please resolve the highlighted registration fields.', 'assertive');
      return;
    }

    setErrors({});
    // Apply chosen accessibility presets immediately
    setLanguage(preferredLanguage);
    setHighContrast(optHighContrast);
    if (optLargeText) setFontScale('large');
    setReducedMotion(optReducedMotion);
    setScreenReaderVerbose(optScreenReader);

    const presets = [
      optHighContrast && 'High Contrast',
      optLargeText && 'Large Text',
      optReducedMotion && 'Reduced Motion',
      optScreenReader && 'Screen-Reader Guidance',
    ].filter(Boolean);

    registerDemo({
      fullName,
      email: regEmail,
      preferredLanguage,
      accessibilityPresetNote: presets.length > 0 ? presets.join(', ') : 'Standard defaults',
    });

    announce(`Welcome ${fullName}. Your LearnMate demo account is ready.`, 'polite');
    navigate('/dashboard');
  };

  const handleForgotPassword = () => {
    const target = loginEmail.trim() || 'your email address';
    setForgotResetNotice(
      `Simulated reset instructions prepared for ${target}. No external email was sent in this frontend prototype.`
    );
    announce(`Simulated password reset guidance displayed for ${target}.`, 'polite');
  };

  const handleQuickDemo = () => {
    enterQuickDemo();
    announce('Entered LearnMate with Quick Demo Student Account', 'polite');
    navigate('/dashboard');
  };

  return (
    <PublicLayout>
      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 sm:p-8">
          <div className="text-center">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--lm-text-primary)]">
              {mode === 'login' ? 'Sign in to LearnMate' : 'Create your student profile'}
            </h1>
            <p className="mt-2 text-sm text-[var(--lm-text-secondary)]">
              Frontend simulation mode — passwords are validated locally and never stored in browser storage.
            </p>
          </div>

          {/* Mode Tabs */}
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-[var(--lm-bg-subtle)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => switchMode('login')}
              className={`min-h-[42px] rounded-lg text-sm font-semibold transition-colors ${
                mode === 'login'
                  ? 'bg-[var(--lm-bg-surface)] text-[var(--lm-text-primary)] shadow-xs'
                  : 'text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)]'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              onClick={() => switchMode('register')}
              className={`min-h-[42px] rounded-lg text-sm font-semibold transition-colors ${
                mode === 'register'
                  ? 'bg-[var(--lm-bg-surface)] text-[var(--lm-text-primary)] shadow-xs'
                  : 'text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)]'
              }`}
            >
              Registration
            </button>
          </div>

          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-sm font-semibold text-[var(--lm-text-primary)]"
                >
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  aria-invalid={Boolean(errors.loginEmail)}
                  aria-describedby={errors.loginEmail ? 'login-email-error' : undefined}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-3.5 text-sm text-[var(--lm-text-primary)]"
                />
                {errors.loginEmail && (
                  <p
                    id="login-email-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--lm-danger-text)]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.loginEmail}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-sm font-semibold text-[var(--lm-text-primary)]"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="login-password"
                    type={showLoginPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter any 6+ characters for demo"
                    aria-invalid={Boolean(errors.loginPassword)}
                    aria-describedby={errors.loginPassword ? 'login-password-error' : undefined}
                    className="min-h-[46px] w-full rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] pl-3.5 pr-12 text-sm text-[var(--lm-text-primary)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword((v) => !v)}
                    aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showLoginPassword}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--lm-text-muted)] hover:text-[var(--lm-text-primary)]"
                  >
                    {showLoginPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.loginPassword && (
                  <p
                    id="login-password-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--lm-danger-text)]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.loginPassword}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 text-sm text-[var(--lm-text-secondary)]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded accent-[var(--lm-accent)]"
                  />
                  <span>Remember demo profile</span>
                </label>

                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm font-medium text-[var(--lm-accent-text)] hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              {forgotResetNotice && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-success-bg)] p-3 text-xs font-medium text-[var(--lm-success-text)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{forgotResetNotice}</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--lm-accent)] px-5 py-3 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] transition-colors"
              >
                <span>Login to Dashboard</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="reg-fullname"
                  className="block text-sm font-semibold text-[var(--lm-text-primary)]"
                >
                  Full name
                </label>
                <input
                  id="reg-fullname"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Bilal Ahmed"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'reg-fullname-error' : undefined}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-3.5 text-sm text-[var(--lm-text-primary)]"
                />
                {errors.fullName && (
                  <p id="reg-fullname-error" role="alert" className="mt-1.5 text-xs font-medium text-[var(--lm-danger-text)]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-sm font-semibold text-[var(--lm-text-primary)]"
                >
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="student@university.edu"
                  aria-invalid={Boolean(errors.regEmail)}
                  aria-describedby={errors.regEmail ? 'reg-email-error' : undefined}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-3.5 text-sm text-[var(--lm-text-primary)]"
                />
                {errors.regEmail && (
                  <p id="reg-email-error" role="alert" className="mt-1.5 text-xs font-medium text-[var(--lm-danger-text)]">
                    {errors.regEmail}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-password"
                    className="block text-sm font-semibold text-[var(--lm-text-primary)]"
                  >
                    Password
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="reg-password"
                      type={showRegPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Min. 8 characters"
                      aria-invalid={Boolean(errors.regPassword)}
                      aria-describedby={errors.regPassword ? 'reg-password-error' : undefined}
                      className="min-h-[46px] w-full rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] pl-3.5 pr-11 text-sm text-[var(--lm-text-primary)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword((v) => !v)}
                      aria-label={showRegPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--lm-text-muted)]"
                    >
                      {showRegPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                    </button>
                  </div>
                  {errors.regPassword && (
                    <p id="reg-password-error" role="alert" className="mt-1.5 text-xs font-medium text-[var(--lm-danger-text)]">
                      {errors.regPassword}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-confirm"
                    className="block text-sm font-semibold text-[var(--lm-text-primary)]"
                  >
                    Confirm password
                  </label>
                  <input
                    id="reg-confirm"
                    type={showRegPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={errors.confirmPassword ? 'reg-confirm-error' : undefined}
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-3.5 text-sm text-[var(--lm-text-primary)]"
                  />
                  {errors.confirmPassword && (
                    <p id="reg-confirm-error" role="alert" className="mt-1.5 text-xs font-medium text-[var(--lm-danger-text)]">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-language"
                  className="block text-sm font-semibold text-[var(--lm-text-primary)]"
                >
                  Preferred teaching language
                </label>
                <select
                  id="reg-language"
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value as TeachingLanguage)}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-3.5 text-sm text-[var(--lm-text-primary)]"
                >
                  <option value="en">English</option>
                  <option value="ur-roman">English with Roman Urdu explanations</option>
                </select>
              </div>

              <fieldset className="rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] p-4">
                <legend className="px-1 text-xs font-semibold text-[var(--lm-text-primary)]">
                  Optional accessibility preferences
                </legend>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-sm text-[var(--lm-text-secondary)]">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={optHighContrast}
                      onChange={(e) => setOptHighContrast(e.target.checked)}
                      className="h-4 w-4 rounded accent-[var(--lm-accent)]"
                    />
                    <span>High contrast mode</span>
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={optLargeText}
                      onChange={(e) => setOptLargeText(e.target.checked)}
                      className="h-4 w-4 rounded accent-[var(--lm-accent)]"
                    />
                    <span>Larger text scale</span>
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={optReducedMotion}
                      onChange={(e) => setOptReducedMotion(e.target.checked)}
                      className="h-4 w-4 rounded accent-[var(--lm-accent)]"
                    />
                    <span>Reduced motion</span>
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={optScreenReader}
                      onChange={(e) => setOptScreenReader(e.target.checked)}
                      className="h-4 w-4 rounded accent-[var(--lm-accent)]"
                    />
                    <span>Screen-reader announcements</span>
                  </label>
                </div>
              </fieldset>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--lm-accent)] px-5 py-3 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] transition-colors"
              >
                <span>Create Demo Account</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}

          {/* Quick Demo Access Divider */}
          <div className="mt-6 border-t border-[var(--lm-border)] pt-5">
            <button
              type="button"
              onClick={handleQuickDemo}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-subtle)] px-4 py-2.5 text-sm font-semibold text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-sage)] transition-colors"
            >
              Continue Instantly with Quick Demo Account
            </button>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
