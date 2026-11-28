import { Volume2, RotateCcw, Sun, Moon, Keyboard, Bell } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useAccessibility } from '../context/AccessibilityContext';
import { useLearning } from '../context/LearningContext';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import type { FontScale, TeachingLanguage } from '../types';

const FONT_SCALE_OPTIONS: { value: FontScale; label: string; sample: string }[] = [
  { value: 'standard', label: 'Standard', sample: '16px base' },
  { value: 'large', label: 'Large', sample: '18px base' },
  { value: 'xlarge', label: 'Extra Large', sample: '20px base' },
  { value: 'max', label: 'Maximum', sample: '22px base' },
];

const SHORTCUTS = [
  { keys: 'Tab / Shift + Tab', scope: 'Everywhere', description: 'Move forward or backward through interactive elements' },
  { keys: 'Alt + T', scope: 'Global', description: 'Switch between Light and Dark theme' },
  { keys: 'Alt + H', scope: 'Global', description: 'Toggle High Contrast accessibility mode' },
  { keys: 'Alt + + / Alt + -', scope: 'Global', description: 'Increase or decrease base font size' },
  { keys: 'Alt + P', scope: 'AI Teaching Studio', description: 'Play, Pause, or Resume spoken lesson' },
  { keys: 'Alt + I', scope: 'AI Teaching Studio', description: 'Interrupt tutor immediately and focus question input' },
  { keys: 'Alt + M', scope: 'AI Teaching Studio', description: 'Toggle microphone listening simulation' },
  { keys: 'Alt + [ / Alt + ]', scope: 'AI Teaching Studio', description: 'Jump to Previous or Next lesson section' },
];

export function SettingsPage() {
  const {
    prefs,
    setTheme,
    setHighContrast,
    setFontScale,
    setReducedMotion,
    setScreenReaderVerbose,
    setLanguage,
    setPreferredVoiceURI,
    setDefaultPlaybackSpeed,
    setAutoReadLessonUpdates,
    resetAccessibilityDefaults,
    announce,
  } = useAccessibility();
  const { updateConfig } = useLearning();
  const speech = useSpeechSynthesis();

  const handleLanguageChange = (lang: TeachingLanguage) => {
    setLanguage(lang);
    updateConfig({ language: lang });
  };

  const handleSpeedChange = (speed: number) => {
    setDefaultPlaybackSpeed(speed);
    updateConfig({ speed });
  };

  const handleVoiceChange = (uri: string) => {
    setPreferredVoiceURI(uri);
    updateConfig({ voiceURI: uri });
  };

  const handleTestVoice = () => {
    speech.speak(
      'LearnMate voice test. You can adjust speaking speed, contrast, and text size anytime.',
      {
        rate: prefs.defaultPlaybackSpeed,
        voiceURI: prefs.preferredVoiceURI,
      }
    );
    announce('Playing sample tutor voice test', 'polite');
  };

  return (
    <DashboardLayout pageTitle="Settings & Accessibility" breadcrumb="WCAG 2.2 AA Controls">
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[var(--lm-text-primary)]">
              Accessibility, Voice & Display Preferences
            </h2>
            <p className="mt-1 text-sm text-[var(--lm-text-secondary)]">
              Changes apply immediately across all LearnMate screens and are saved safely in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAccessibilityDefaults}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>
        </div>

        {/* Visual & Theme Preferences */}
        <section className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 space-y-6">
          <h3 className="font-display text-lg font-bold text-[var(--lm-text-primary)]">
            1. Appearance, Contrast & Text Size
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <fieldset>
              <legend className="text-sm font-semibold text-[var(--lm-text-primary)]">
                Color Theme
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  aria-pressed={prefs.theme === 'light'}
                  className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition-colors ${
                    prefs.theme === 'light'
                      ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)]'
                      : 'border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] text-[var(--lm-text-secondary)]'
                  }`}
                >
                  <Sun className="h-4 w-4" aria-hidden="true" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  aria-pressed={prefs.theme === 'dark'}
                  className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition-colors ${
                    prefs.theme === 'dark'
                      ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)]'
                      : 'border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] text-[var(--lm-text-secondary)]'
                  }`}
                >
                  <Moon className="h-4 w-4" aria-hidden="true" />
                  <span>Dark</span>
                </button>
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-semibold text-[var(--lm-text-primary)]">
                Teaching & Notes Language
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleLanguageChange('en')}
                  aria-pressed={prefs.language === 'en'}
                  className={`min-h-[46px] rounded-xl border px-3 text-sm font-semibold transition-colors ${
                    prefs.language === 'en'
                      ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)]'
                      : 'border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] text-[var(--lm-text-secondary)]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange('ur-roman')}
                  aria-pressed={prefs.language === 'ur-roman'}
                  className={`min-h-[46px] rounded-xl border px-3 text-sm font-semibold transition-colors ${
                    prefs.language === 'ur-roman'
                      ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)]'
                      : 'border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] text-[var(--lm-text-secondary)]'
                  }`}
                >
                  English + Roman Urdu
                </button>
              </div>
            </fieldset>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-[var(--lm-text-primary)]">
              Font Size Scaling
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {FONT_SCALE_OPTIONS.map((opt) => {
                const active = prefs.fontScale === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setFontScale(opt.value)}
                    aria-pressed={active}
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage-soft)]'
                        : 'border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] hover:bg-[var(--lm-bg-subtle)]'
                    }`}
                  >
                    <p className="text-sm font-bold text-[var(--lm-text-primary)]">{opt.label}</p>
                    <p className="text-xs text-[var(--lm-text-muted)]">{opt.sample}</p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-3 border-t border-[var(--lm-border)] pt-5 sm:grid-cols-2">
            <label className="flex min-h-[56px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-4 py-3">
              <div>
                <span className="block text-sm font-semibold text-[var(--lm-text-primary)]">
                  High Contrast Mode
                </span>
                <span className="block text-xs text-[var(--lm-text-muted)]">
                  Maximum border clarity and AAA foreground contrast
                </span>
              </div>
              <input
                type="checkbox"
                checked={prefs.highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                className="h-5 w-5 rounded accent-[var(--lm-accent)]"
              />
            </label>

            <label className="flex min-h-[56px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-4 py-3">
              <div>
                <span className="block text-sm font-semibold text-[var(--lm-text-primary)]">
                  Reduced Motion
                </span>
                <span className="block text-xs text-[var(--lm-text-muted)]">
                  Disables waveform animations and page transitions
                </span>
              </div>
              <input
                type="checkbox"
                checked={prefs.reducedMotion}
                onChange={(e) => setReducedMotion(e.target.checked)}
                className="h-5 w-5 rounded accent-[var(--lm-accent)]"
              />
            </label>
          </div>
        </section>

        {/* Screen-Reader & Voice Preferences */}
        <section className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 space-y-5">
          <h3 className="font-display text-lg font-bold text-[var(--lm-text-primary)]">
            2. Screen-Reader & Voice Synthesis Preferences
          </h3>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex min-h-[56px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-4 py-3">
              <div>
                <span className="block text-sm font-semibold text-[var(--lm-text-primary)]">
                  Screen-Reader Verbose Announcements
                </span>
                <span className="block text-xs text-[var(--lm-text-muted)]">
                  Announce playback changes, note saves, and topic switches
                </span>
              </div>
              <input
                type="checkbox"
                checked={prefs.screenReaderVerbose}
                onChange={(e) => setScreenReaderVerbose(e.target.checked)}
                className="h-5 w-5 rounded accent-[var(--lm-accent)]"
              />
            </label>

            <label className="flex min-h-[56px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-4 py-3">
              <div>
                <span className="block text-sm font-semibold text-[var(--lm-text-primary)]">
                  Auto-Read New Lesson Sections
                </span>
                <span className="block text-xs text-[var(--lm-text-muted)]">
                  Automatically speak section headings when navigating
                </span>
              </div>
              <input
                type="checkbox"
                checked={prefs.autoReadLessonUpdates}
                onChange={(e) => setAutoReadLessonUpdates(e.target.checked)}
                className="h-5 w-5 rounded accent-[var(--lm-accent)]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="settings-voice-select"
                className="block text-sm font-semibold text-[var(--lm-text-primary)]"
              >
                Preferred Tutor Voice
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <select
                  id="settings-voice-select"
                  value={prefs.preferredVoiceURI}
                  onChange={(e) => handleVoiceChange(e.target.value)}
                  className="min-h-[44px] flex-1 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-3 text-sm text-[var(--lm-text-primary)]"
                >
                  <option value="">System Default Voice</option>
                  {speech.voices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleTestVoice}
                  className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-[var(--lm-accent)] px-4 text-xs font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] whitespace-nowrap"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  <span>Test Voice</span>
                </button>
              </div>
              <p className="mt-1.5 text-xs text-[var(--lm-text-muted)]">{speech.statusMessage}</p>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="settings-speed-slider"
                  className="text-sm font-semibold text-[var(--lm-text-primary)]"
                >
                  Default Playback Speed
                </label>
                <span className="font-mono-math text-sm font-bold text-[var(--lm-accent-text)] tabular-nums">
                  {prefs.defaultPlaybackSpeed.toFixed(2).replace(/\.00$/, '.0')}x
                </span>
              </div>
              <input
                id="settings-speed-slider"
                type="range"
                min={0.75}
                max={1.75}
                step={0.25}
                value={prefs.defaultPlaybackSpeed}
                onChange={(e) => handleSpeedChange(Number(e.target.value))}
                className="mt-3 w-full accent-[var(--lm-accent)]"
              />
              <div className="mt-2">
                <button
                  type="button"
                  onClick={() =>
                    announce(
                      'Screen reader live announcement test successful. LearnMate ARIA regions are active.',
                      'assertive'
                    )
                  }
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 text-xs font-medium text-[var(--lm-text-primary)]"
                >
                  <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Test Screen-Reader Announcement</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Keyboard Shortcuts Reference Table */}
        <section className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6">
          <div className="flex items-center gap-2">
            <Keyboard className="h-5 w-5 text-[var(--lm-accent-text)]" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-[var(--lm-text-primary)]">
              3. Keyboard Shortcuts Reference
            </h3>
          </div>
          <p className="mt-1 text-sm text-[var(--lm-text-secondary)]">
            Every core study control can be operated without a mouse.
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">LearnMate keyboard shortcuts</caption>
              <thead>
                <tr className="border-b border-[var(--lm-border)] text-xs text-[var(--lm-text-muted)]">
                  <th scope="col" className="py-2.5 pr-4">Shortcut</th>
                  <th scope="col" className="py-2.5 pr-4">Area</th>
                  <th scope="col" className="py-2.5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--lm-border)]">
                {SHORTCUTS.map((sc) => (
                  <tr key={sc.keys}>
                    <td className="py-3 pr-4">
                      <kbd className="rounded-lg border border-[var(--lm-border-strong)] bg-[var(--lm-bg-subtle)] px-2 py-1 font-mono-math text-xs font-semibold text-[var(--lm-text-primary)] whitespace-nowrap">
                        {sc.keys}
                      </kbd>
                    </td>
                    <td className="py-3 pr-4 text-xs font-medium text-[var(--lm-text-muted)] whitespace-nowrap">
                      {sc.scope}
                    </td>
                    <td className="py-3 text-[var(--lm-text-primary)]">{sc.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
