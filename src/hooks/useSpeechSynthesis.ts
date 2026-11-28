import { useCallback, useEffect, useRef, useState } from 'react';

export interface SpeechOptions {
  rate?: number;
  volume?: number;
  voiceURI?: string;
  lang?: string;
  onEnd?: () => void;
  onProgress?: (percent: number) => void;
}

export interface SpeechController {
  isSupported: boolean;
  voices: SpeechSynthesisVoice[];
  isSpeaking: boolean;
  isPaused: boolean;
  progressPercent: number;
  statusMessage: string;
  speak: (text: string, options?: SpeechOptions) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

/**
 * Wraps the browser SpeechSynthesis API with an automatic visual-sync timer fallback
 * so playback controls, audio progress, and screen-reader sync remain reliable even on
 * browsers with limited voices or disabled audio.
 */
export function useSpeechSynthesis(): SpeechController {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string>(
    isSupported
      ? 'Browser SpeechSynthesis ready for demo narration.'
      : 'Browser speech synthesis is not supported here — running visual text-synced narration mode.'
  );

  const timerRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const durationMsRef = useRef(8000);
  const onEndRef = useRef<(() => void) | undefined>(undefined);
  const onProgressRef = useRef<((pct: number) => void) | undefined>(undefined);
  const pausedRef = useRef(false);

  const clearSyncTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isSupported) return;
    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      setVoices(available);
      if (available.length > 0) {
        setStatusMessage(
          `Browser SpeechSynthesis active (${available.length} system voice${available.length === 1 ? '' : 's'} detected).`
        );
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    clearSyncTimer();
    elapsedRef.current = 0;
    pausedRef.current = false;
    onEndRef.current = undefined;
    if (isSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancellation quirks
      }
    }
    setIsSpeaking(false);
    setIsPaused(false);
    setProgressPercent(0);
  }, [clearSyncTimer, isSupported]);

  const startSyncTimer = useCallback(
    (estimatedDurationMs: number) => {
      clearSyncTimer();
      durationMsRef.current = Math.max(2500, estimatedDurationMs);
      elapsedRef.current = 0;

      timerRef.current = window.setInterval(() => {
        if (pausedRef.current) return;
        elapsedRef.current += 150;
        const pct = Math.min(100, Math.round((elapsedRef.current / durationMsRef.current) * 100));
        setProgressPercent(pct);
        onProgressRef.current?.(pct);

        if (pct >= 100) {
          clearSyncTimer();
          setIsSpeaking(false);
          setIsPaused(false);
          const finishCb = onEndRef.current;
          onEndRef.current = undefined;
          finishCb?.();
        }
      }, 150);
    },
    [clearSyncTimer]
  );

  const speak = useCallback(
    (text: string, options?: SpeechOptions) => {
      stop();
      const rate = options?.rate ?? 1;
      const volume = options?.volume ?? 0.9;
      onEndRef.current = options?.onEnd;
      onProgressRef.current = options?.onProgress;

      // Estimate reading duration based on word count and playback speed
      const wordCount = Math.max(8, text.trim().split(/\s+/).length);
      const estimatedMs = ((wordCount / 2.6) * 1000) / Math.max(0.5, rate);

      setIsSpeaking(true);
      setIsPaused(false);
      pausedRef.current = false;
      setProgressPercent(2);

      if (isSupported) {
        try {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.rate = rate;
          utterance.volume = volume;
          utterance.lang = options?.lang ?? 'en-US';

          if (options?.voiceURI && voices.length > 0) {
            const matched = voices.find((v) => v.voiceURI === options.voiceURI);
            if (matched) utterance.voice = matched;
          }

          utterance.onend = () => {
            clearSyncTimer();
            setProgressPercent(100);
            setIsSpeaking(false);
            setIsPaused(false);
            const finishCb = onEndRef.current;
            onEndRef.current = undefined;
            finishCb?.();
          };

          utterance.onerror = () => {
            // Keep visual sync running if browser blocks autoplay or lacks voice
            setStatusMessage(
              'Audio voice unavailable or muted by browser — continuing with text-synced visual playback.'
            );
          };

          window.speechSynthesis.speak(utterance);
        } catch {
          setStatusMessage(
            'Browser speech engine unavailable — running visual text-synced demo playback.'
          );
        }
      }

      startSyncTimer(estimatedMs);
    },
    [clearSyncTimer, isSupported, startSyncTimer, stop, voices]
  );

  const pause = useCallback(() => {
    if (!isSpeaking || isPaused) return;
    pausedRef.current = true;
    setIsPaused(true);
    if (isSupported) {
      try {
        window.speechSynthesis.pause();
      } catch {
        // Fallback timer already paused
      }
    }
  }, [isPaused, isSpeaking, isSupported]);

  const resume = useCallback(() => {
    if (!isSpeaking || !isPaused) return;
    pausedRef.current = false;
    setIsPaused(false);
    if (isSupported) {
      try {
        window.speechSynthesis.resume();
      } catch {
        // Fallback timer already resumed
      }
    }
  }, [isPaused, isSpeaking, isSupported]);

  useEffect(() => {
    return () => {
      clearSyncTimer();
      if (isSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, [clearSyncTimer, isSupported]);

  return {
    isSupported,
    voices,
    isSpeaking,
    isPaused,
    progressPercent,
    statusMessage,
    speak,
    pause,
    resume,
    stop,
  };
}
