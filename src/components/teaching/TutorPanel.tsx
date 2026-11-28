import React, { useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Send,
  Hand,
  GraduationCap,
  Volume2,
  MessageSquare,
} from 'lucide-react';
import { AudioWaveform } from '../common/AudioWaveform';
import type { TeachingLanguage, TutorMessage, TutorStatus } from '../../types';

interface TutorPanelProps {
  status: TutorStatus;
  messages: TutorMessage[];
  suggestedPrompts: string[];
  language: TeachingLanguage;
  questionInput: string;
  onQuestionInputChange: (val: string) => void;
  onSendQuestion: (question: string, method: 'voice' | 'text') => void;
  onToggleMicrophone: () => void;
  onInterrupt: () => void;
  onSpeakMessage: (text: string) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export function TutorPanel({
  status,
  messages,
  suggestedPrompts,
  language,
  questionInput,
  onQuestionInputChange,
  onSendQuestion,
  onToggleMicrophone,
  onInterrupt,
  onSpeakMessage,
  inputRef,
}: TutorPanelProps) {
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages.length, status]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = questionInput.trim();
    if (!trimmed) return;
    onSendQuestion(trimmed, 'text');
  };

  const statusBadgeText: Record<TutorStatus, string> = {
    idle: 'Ready to teach',
    speaking: 'Speaking now',
    listening: 'Listening to you',
    thinking: 'Thinking...',
  };

  return (
    <aside
      aria-label="LearnMate Tutor interactive panel"
      className="flex h-full flex-col rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)]"
    >
      {/* Tutor Identity Header */}
      <div className="border-b border-[var(--lm-border)] p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--lm-bg-sage)] text-[var(--lm-accent-text)]">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="truncate font-display text-base font-bold text-[var(--lm-text-primary)]">
                LearnMate Tutor
              </h2>
              <p className="text-xs font-medium text-[var(--lm-text-secondary)]">
                Status:{' '}
                <span
                  className={
                    status === 'speaking'
                      ? 'font-semibold text-[var(--lm-accent-text)]'
                      : status === 'listening'
                      ? 'font-semibold text-[var(--lm-warning-text)]'
                      : 'text-[var(--lm-text-muted)]'
                  }
                >
                  {statusBadgeText[status]}
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onInterrupt}
            title="Interrupt tutor and ask a question (Alt+I)"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--lm-text-primary)] hover:border-[var(--lm-danger-text)] hover:text-[var(--lm-danger-text)] transition-colors whitespace-nowrap shrink-0"
          >
            <Hand className="h-4 w-4" aria-hidden="true" />
            <span>Interrupt</span>
          </button>
        </div>

        <div className="mt-4">
          <AudioWaveform status={status} />
        </div>
      </div>

      {/* Simulated Voice Prompts Panel when Microphone is active */}
      {status === 'listening' && (
        <div
          role="region"
          aria-label="Simulated voice question prompts"
          className="border-b border-[var(--lm-border)] bg-[var(--lm-warning-bg)] p-4"
        >
          <p className="text-xs font-semibold text-[var(--lm-warning-text)]">
            Microphone Listening (Demo Simulation) — Choose a spoken prompt or type below:
          </p>
          <div className="mt-2.5 flex flex-col gap-2">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onSendQuestion(prompt, 'voice')}
                className="min-h-[40px] rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] px-3 py-2 text-left text-xs font-medium text-[var(--lm-text-primary)] hover:border-[var(--lm-accent)] transition-colors"
              >
                “{prompt}”
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Conversation History */}
      <div
        role="log"
        aria-live="polite"
        aria-label="Tutor conversation history"
        className="flex-1 space-y-3.5 overflow-y-auto p-4 sm:p-5 max-h-[440px] lg:max-h-[500px]"
      >
        {messages.map((msg) => {
          const isTutor = msg.sender === 'tutor';
          return (
            <div
              key={msg.id}
              className={`rounded-xl border p-3.5 text-sm ${
                isTutor
                  ? 'border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] text-[var(--lm-text-primary)]'
                  : 'border-[var(--lm-accent)]/30 bg-[var(--lm-bg-sage-soft)] text-[var(--lm-text-primary)]'
              }`}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-[var(--lm-text-muted)]">
                <span className="font-semibold text-[var(--lm-text-primary)]">
                  {isTutor ? 'LearnMate Tutor' : 'You'}{' '}
                  {msg.inputMethod === 'voice' ? '· Voice' : msg.inputMethod === 'text' ? '· Text' : ''}
                </span>
                <div className="flex items-center gap-2">
                  <span className="tabular-nums">{msg.timestamp}</span>
                  {isTutor && (
                    <button
                      type="button"
                      onClick={() =>
                        onSpeakMessage(
                          language === 'ur-roman' && msg.romanUrduText
                            ? `${msg.text} ${msg.romanUrduText}`
                            : msg.text
                        )
                      }
                      aria-label="Read this tutor message aloud"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] text-[var(--lm-accent-text)] hover:bg-[var(--lm-bg-sage)]"
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
              <p className="leading-relaxed" lang="en">
                {msg.text}
              </p>
              {language === 'ur-roman' && msg.romanUrduText && (
                <p
                  className="mt-2 border-t border-[var(--lm-border)] pt-2 text-sm text-[var(--lm-accent-text)]"
                  lang="ur-Latn"
                >
                  Roman Urdu: {msg.romanUrduText}
                </p>
              )}
            </div>
          );
        })}
        <div ref={scrollEndRef} />
      </div>

      {/* Quick Follow-Up Suggestions (when idle) */}
      {status !== 'listening' && (
        <div className="border-t border-[var(--lm-border)] px-4 py-2.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--lm-text-muted)] mb-2">
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick questions:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {suggestedPrompts.slice(0, 2).map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onSendQuestion(prompt, 'text')}
                className="rounded-lg border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-2.5 py-1.5 text-left text-xs text-[var(--lm-text-secondary)] hover:border-[var(--lm-accent)] hover:text-[var(--lm-text-primary)] transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Voice & Text Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-[var(--lm-border)] p-4 space-y-2.5"
      >
        <label htmlFor="tutor-question-input" className="sr-only">
          Ask LearnMate Tutor a question
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMicrophone}
            aria-pressed={status === 'listening'}
            aria-label={status === 'listening' ? 'Stop voice listening' : 'Ask with microphone'}
            title="Toggle Microphone (Alt+M)"
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
              status === 'listening'
                ? 'border-[var(--lm-warning-text)] bg-[var(--lm-warning-bg)] text-[var(--lm-warning-text)]'
                : 'border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] text-[var(--lm-text-primary)] hover:border-[var(--lm-accent)]'
            }`}
          >
            {status === 'listening' ? (
              <MicOff className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Mic className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <input
            ref={inputRef}
            id="tutor-question-input"
            type="text"
            value={questionInput}
            onChange={(e) => onQuestionInputChange(e.target.value)}
            placeholder="Ask a question or request Roman Urdu..."
            className="min-h-[44px] flex-1 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-3.5 text-sm text-[var(--lm-text-primary)] placeholder:text-[var(--lm-text-muted)]"
          />

          <button
            type="submit"
            disabled={!questionInput.trim()}
            aria-label="Send question to LearnMate Tutor"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[var(--lm-accent)] px-4 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] disabled:cursor-not-allowed disabled:opacity-45 transition-colors whitespace-nowrap"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
      </form>
    </aside>
  );
}
