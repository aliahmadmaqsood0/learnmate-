import { motion } from 'motion/react';
import { useAccessibility } from '../../context/AccessibilityContext';
import type { TutorStatus } from '../../types';

interface AudioWaveformProps {
  status: TutorStatus;
}

const BAR_HEIGHTS = [12, 22, 30, 18, 34, 24, 28, 16, 32, 20, 26, 14];

export function AudioWaveform({ status }: AudioWaveformProps) {
  const { prefs } = useAccessibility();
  const isActive = status === 'speaking' || status === 'listening';
  const animateMotion = isActive && !prefs.reducedMotion;

  const statusText: Record<TutorStatus, string> = {
    idle: 'Ready — press Play or ask a question',
    speaking: 'Speaking lesson explanation',
    listening: 'Listening for your voice question',
    thinking: 'Preparing grounded response',
  };

  return (
    <div
      className="flex flex-col gap-2 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-4 py-3"
      role="region"
      aria-label={`Audio waveform indicator: ${statusText[status]}`}
    >
      <div className="flex h-10 items-center justify-center gap-1.5" aria-hidden="true">
        {BAR_HEIGHTS.map((peak, index) => {
          const baseHeight = status === 'idle' ? 6 : status === 'thinking' ? 10 : peak;
          return (
            <motion.span
              key={index}
              className={`w-1.5 rounded-full ${
                status === 'listening'
                  ? 'bg-[var(--lm-warning-text)]'
                  : status === 'speaking'
                  ? 'bg-[var(--lm-accent)]'
                  : 'bg-[var(--lm-border-strong)]'
              }`}
              initial={false}
              animate={
                animateMotion
                  ? {
                      scaleY: [0.35, 1, 0.45, 0.9, 0.35],
                    }
                  : { scaleY: status === 'idle' ? 0.3 : 0.7 }
              }
              transition={
                animateMotion
                  ? {
                      duration: status === 'listening' ? 0.9 : 1.15,
                      repeat: Infinity,
                      delay: index * 0.06,
                      ease: 'easeInOut',
                    }
                  : { duration: 0.15 }
              }
              style={{ height: `${baseHeight}px`, transformOrigin: 'center' }}
            />
          );
        })}
      </div>
      <p className="text-center text-xs font-medium text-[var(--lm-text-secondary)]">
        {statusText[status]}
      </p>
    </div>
  );
}
