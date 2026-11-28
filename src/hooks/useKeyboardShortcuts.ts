import { useEffect } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import type { FontScale } from '../types';

const FONT_ORDER: FontScale[] = ['standard', 'large', 'xlarge', 'max'];

/**
 * Registers global, non-conflicting Alt-based accessibility shortcuts so keyboard-only
 * and screen-reader users can toggle theme, high contrast, and font size from any page.
 */
export function useGlobalAccessibilityShortcuts() {
  const { prefs, toggleTheme, toggleHighContrast, setFontScale } = useAccessibility();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.altKey || event.ctrlKey || event.metaKey) return;

      const key = event.key.toLowerCase();
      if (key === 't') {
        event.preventDefault();
        toggleTheme();
      } else if (key === 'h') {
        event.preventDefault();
        toggleHighContrast();
      } else if (key === '=' || key === '+') {
        event.preventDefault();
        const idx = FONT_ORDER.indexOf(prefs.fontScale);
        if (idx < FONT_ORDER.length - 1) {
          setFontScale(FONT_ORDER[idx + 1]);
        }
      } else if (key === '-') {
        event.preventDefault();
        const idx = FONT_ORDER.indexOf(prefs.fontScale);
        if (idx > 0) {
          setFontScale(FONT_ORDER[idx - 1]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prefs.fontScale, setFontScale, toggleHighContrast, toggleTheme]);
}
