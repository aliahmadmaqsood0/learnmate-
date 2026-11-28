import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
} from 'lucide-react';

interface BottomAudioPlayerProps {
  currentSectionLabel: string;
  sectionIndex: number;
  totalSections: number;
  isSpeaking: boolean;
  isPaused: boolean;
  repeatSection: boolean;
  progressPercent: number;
  durationSeconds: number;
  playbackSpeed: number;
  volume: number;
  speechStatusNote: string;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onRepeatToggle: () => void;
  onReplaySection: () => void;
  onPrevSection: () => void;
  onNextSection: () => void;
  onSpeedChange: (speed: number) => void;
  onVolumeChange: (vol: number) => void;
}

const SPEED_OPTIONS = [0.75, 1.0, 1.25, 1.5, 1.75];

function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.round(sec));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export function BottomAudioPlayer({
  currentSectionLabel,
  sectionIndex,
  totalSections,
  isSpeaking,
  isPaused,
  repeatSection,
  progressPercent,
  durationSeconds,
  playbackSpeed,
  volume,
  speechStatusNote,
  onPlay,
  onPause,
  onResume,
  onRepeatToggle,
  onReplaySection,
  onPrevSection,
  onNextSection,
  onSpeedChange,
  onVolumeChange,
}: BottomAudioPlayerProps) {
  const elapsedSec = Math.round((progressPercent / 100) * durationSeconds);

  return (
    <section
      aria-label="Lesson audio player controls"
      className="sticky bottom-0 z-20 border-t border-[var(--lm-border)] bg-[var(--lm-bg-surface)] px-4 py-3 sm:px-6 shadow-sm"
    >
      <div className="mx-auto max-w-[1440px] space-y-2.5">
        {/* Progress Bar & Section Title */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-[var(--lm-text-primary)]">
              Section {sectionIndex + 1}/{totalSections}: {currentSectionLabel}
            </p>
            <p className="truncate text-[var(--lm-text-muted)]">{speechStatusNote}</p>
          </div>
          <span className="font-mono-math text-xs font-medium text-[var(--lm-text-secondary)] tabular-nums shrink-0">
            {formatSeconds(elapsedSec)} / {formatSeconds(durationSeconds)}
          </span>
        </div>

        {/* Accessible Progress Bar */}
        <div
          role="progressbar"
          aria-label="Current section audio progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
          className="h-2 w-full overflow-hidden rounded-full bg-[var(--lm-bg-subtle)]"
        >
          <div
            className="h-full rounded-full bg-[var(--lm-accent)] transition-[width] duration-150"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Transport Buttons, Speed & Volume */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Primary Playback Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onPrevSection}
              disabled={sectionIndex === 0}
              aria-label="Previous lesson section"
              title="Previous section (Alt+[)"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 text-xs font-medium text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-sage-soft)] disabled:opacity-45 whitespace-nowrap"
            >
              <SkipBack className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            {!isSpeaking ? (
              <button
                type="button"
                onClick={onPlay}
                aria-label="Play current lesson section"
                title="Play (Alt+P)"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--lm-accent)] px-5 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] whitespace-nowrap"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Play</span>
              </button>
            ) : isPaused ? (
              <button
                type="button"
                onClick={onResume}
                aria-label="Resume narration"
                title="Resume (Alt+P)"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--lm-accent)] px-5 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] whitespace-nowrap"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onPause}
                aria-label="Pause narration"
                title="Pause (Alt+P)"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--lm-accent)] px-5 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] whitespace-nowrap"
              >
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>Pause</span>
              </button>
            )}

            <button
              type="button"
              onClick={onReplaySection}
              aria-label="Replay current section from beginning"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 text-xs font-medium text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-sage-soft)] whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span className="hidden md:inline">Replay</span>
            </button>

            <button
              type="button"
              onClick={onRepeatToggle}
              aria-pressed={repeatSection}
              aria-label={repeatSection ? 'Disable auto-repeat section' : 'Enable auto-repeat section'}
              className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                repeatSection
                  ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)] font-semibold'
                  : 'border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)]'
              }`}
            >
              <Repeat className="h-4 w-4" aria-hidden="true" />
              <span className="hidden md:inline">Repeat</span>
            </button>

            <button
              type="button"
              onClick={onNextSection}
              disabled={sectionIndex >= totalSections - 1}
              aria-label="Next lesson section"
              title="Next section (Alt+])"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 text-xs font-medium text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-sage-soft)] disabled:opacity-45 whitespace-nowrap"
            >
              <span className="hidden sm:inline">Next</span>
              <SkipForward className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Speed & Volume */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <label
                htmlFor="audio-speed-select"
                className="text-xs font-medium text-[var(--lm-text-muted)] whitespace-nowrap"
              >
                Speed
              </label>
              <select
                id="audio-speed-select"
                value={playbackSpeed}
                onChange={(e) => onSpeedChange(Number(e.target.value))}
                className="min-h-[38px] rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-2.5 text-xs font-semibold font-mono-math text-[var(--lm-text-primary)] tabular-nums"
              >
                {SPEED_OPTIONS.map((sp) => (
                  <option key={sp} value={sp}>
                    {sp.toFixed(2).replace(/\.00$/, '.0')}x
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onVolumeChange(volume > 0 ? 0 : 0.9)}
                aria-label={volume === 0 ? 'Unmute audio' : 'Mute audio'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] text-[var(--lm-text-primary)]"
              >
                {volume === 0 ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <label htmlFor="audio-volume-slider" className="sr-only">
                Audio volume percentage
              </label>
              <input
                id="audio-volume-slider"
                type="range"
                min={0}
                max={1}
                step={0.1}
                value={volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                aria-valuetext={`${Math.round(volume * 100)} percent`}
                className="w-20 sm:w-24 accent-[var(--lm-accent)]"
              />
              <span className="w-8 font-mono-math text-xs text-[var(--lm-text-muted)] tabular-nums">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
