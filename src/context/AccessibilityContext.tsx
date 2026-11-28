import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  AccessibilityPreferences,
  FontScale,
  TeachingLanguage,
  ThemeMode,
} from '../types';
import { loadLocalState, saveLocalState } from '../utils/storage';

interface LiveAnnouncement {
  id: number;
  message: string;
  politeness: 'polite' | 'assertive';
}

interface AccessibilityContextValue {
  prefs: AccessibilityPreferences;
  announcement: LiveAnnouncement | null;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setHighContrast: (enabled: boolean) => void;
  toggleHighContrast: () => void;
  setFontScale: (scale: FontScale) => void;
  setReducedMotion: (enabled: boolean) => void;
  setScreenReaderVerbose: (enabled: boolean) => void;
  setLanguage: (lang: TeachingLanguage) => void;
  setPreferredVoiceURI: (uri: string) => void;
  setDefaultPlaybackSpeed: (speed: number) => void;
  setAutoReadLessonUpdates: (enabled: boolean) => void;
  resetAccessibilityDefaults: () => void;
  announce: (message: string, politeness?: 'polite' | 'assertive') => void;
}

const getInitialReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
};

const DEFAULT_PREFS: AccessibilityPreferences = {
  theme: 'light',
  highContrast: false,
  fontScale: 'standard',
  reducedMotion: false,
  screenReaderVerbose: true,
  language: 'en',
  preferredVoiceURI: '',
  defaultPlaybackSpeed: 1.0,
  autoReadLessonUpdates: false,
};

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<AccessibilityPreferences>(() => {
    const saved = loadLocalState<Partial<AccessibilityPreferences>>('a11y_prefs', {});
    return {
      ...DEFAULT_PREFS,
      reducedMotion: getInitialReducedMotion(),
      ...saved,
    };
  });

  const [announcement, setAnnouncement] = useState<LiveAnnouncement | null>(null);

  const announce = useCallback(
    (message: string, politeness: 'polite' | 'assertive' = 'polite') => {
      setAnnouncement({
        id: Date.now() + Math.random(),
        message,
        politeness,
      });
    },
    []
  );

  // Sync HTML classes whenever accessibility preferences change
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', prefs.theme === 'dark');
    root.classList.toggle('high-contrast', prefs.highContrast);
    root.classList.toggle('reduced-motion', prefs.reducedMotion);
    root.classList.remove(
      'font-scale-standard',
      'font-scale-large',
      'font-scale-xlarge',
      'font-scale-max'
    );
    root.classList.add(`font-scale-${prefs.fontScale}`);
    root.lang = prefs.language === 'ur-roman' ? 'en' : 'en';

    saveLocalState('a11y_prefs', prefs);
  }, [prefs]);

  const updatePref = useCallback(
    <K extends keyof AccessibilityPreferences>(
      key: K,
      value: AccessibilityPreferences[K],
      announceText?: string
    ) => {
      setPrefs((prev) => ({ ...prev, [key]: value }));
      if (announceText) {
        announce(announceText, 'polite');
      }
    },
    [announce]
  );

  const setTheme = useCallback(
    (theme: ThemeMode) => updatePref('theme', theme, `Switched to ${theme} theme`),
    [updatePref]
  );

  const toggleTheme = useCallback(() => {
    setPrefs((prev) => {
      const next: ThemeMode = prev.theme === 'light' ? 'dark' : 'light';
      announce(`Switched to ${next} theme`, 'polite');
      return { ...prev, theme: next };
    });
  }, [announce]);

  const setHighContrast = useCallback(
    (enabled: boolean) =>
      updatePref(
        'highContrast',
        enabled,
        enabled ? 'High contrast mode enabled' : 'High contrast mode disabled'
      ),
    [updatePref]
  );

  const toggleHighContrast = useCallback(() => {
    setPrefs((prev) => {
      const next = !prev.highContrast;
      announce(next ? 'High contrast mode enabled' : 'High contrast mode disabled', 'polite');
      return { ...prev, highContrast: next };
    });
  }, [announce]);

  const setFontScale = useCallback(
    (scale: FontScale) => updatePref('fontScale', scale, `Text size changed to ${scale}`),
    [updatePref]
  );

  const setReducedMotion = useCallback(
    (enabled: boolean) =>
      updatePref(
        'reducedMotion',
        enabled,
        enabled ? 'Reduced motion enabled' : 'Standard motion enabled'
      ),
    [updatePref]
  );

  const setScreenReaderVerbose = useCallback(
    (enabled: boolean) =>
      updatePref(
        'screenReaderVerbose',
        enabled,
        enabled ? 'Detailed screen reader guidance enabled' : 'Standard screen reader mode enabled'
      ),
    [updatePref]
  );

  const setLanguage = useCallback(
    (lang: TeachingLanguage) =>
      updatePref(
        'language',
        lang,
        lang === 'ur-roman'
          ? 'Language set to English with Roman Urdu explanations'
          : 'Language set to English'
      ),
    [updatePref]
  );

  const setPreferredVoiceURI = useCallback(
    (uri: string) => updatePref('preferredVoiceURI', uri, 'Preferred tutor voice updated'),
    [updatePref]
  );

  const setDefaultPlaybackSpeed = useCallback(
    (speed: number) =>
      updatePref('defaultPlaybackSpeed', speed, `Default playback speed set to ${speed}x`),
    [updatePref]
  );

  const setAutoReadLessonUpdates = useCallback(
    (enabled: boolean) =>
      updatePref(
        'autoReadLessonUpdates',
        enabled,
        enabled ? 'Automatic section reading enabled' : 'Automatic section reading disabled'
      ),
    [updatePref]
  );

  const resetAccessibilityDefaults = useCallback(() => {
    setPrefs(DEFAULT_PREFS);
    announce('Accessibility and appearance preferences reset to defaults', 'polite');
  }, [announce]);

  return (
    <AccessibilityContext.Provider
      value={{
        prefs,
        announcement,
        setTheme,
        toggleTheme,
        setHighContrast,
        toggleHighContrast,
        setFontScale,
        setReducedMotion,
        setScreenReaderVerbose,
        setLanguage,
        setPreferredVoiceURI,
        setDefaultPlaybackSpeed,
        setAutoReadLessonUpdates,
        resetAccessibilityDefaults,
        announce,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used inside AccessibilityProvider');
  }
  return ctx;
}
