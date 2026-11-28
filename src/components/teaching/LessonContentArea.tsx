import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Lightbulb,
  ListOrdered,
  Play,
  AlertCircle,
  Layers,
} from 'lucide-react';
import { ConceptDiagram } from '../diagrams/ConceptDiagram';
import type {
  ExplanationLevel,
  LessonBlock,
  LessonBlockType,
  LessonTopic,
  StudyDocument,
  TeachingConfig,
  TeachingLanguage,
} from '../../types';

interface LessonContentAreaProps {
  document: StudyDocument;
  topic: LessonTopic;
  visibleBlocks: LessonBlock[];
  activeBlockIndex: number;
  isSpeaking: boolean;
  config: TeachingConfig;
  isCompleted: boolean;
  hasPrevTopic: boolean;
  hasNextTopic: boolean;
  onSelectBlock: (index: number, autoPlay?: boolean) => void;
  onReadDiagram: (text: string) => void;
  onChangeLevel: (level: ExplanationLevel) => void;
  onChangeLanguage: (language: TeachingLanguage) => void;
  onPrevTopic: () => void;
  onNextTopic: () => void;
  onMarkCompleted: () => void;
}

const BLOCK_META: Record<LessonBlockType, { label: string; icon: typeof BookOpen }> = {
  definition: { label: 'Definition', icon: BookOpen },
  explanation: { label: 'Concept Explanation', icon: Layers },
  'step-by-step': { label: 'Step-by-Step Guide', icon: ListOrdered },
  example: { label: 'Real-Life Example', icon: Lightbulb },
  'important-note': { label: 'Exam Focus & Note', icon: AlertCircle },
  formula: { label: 'Formula & Code Structure', icon: Code2 },
  diagram: { label: 'Interactive Concept Diagram', icon: Layers },
};

export function LessonContentArea({
  document,
  topic,
  visibleBlocks,
  activeBlockIndex,
  isSpeaking,
  config,
  isCompleted,
  hasPrevTopic,
  hasNextTopic,
  onSelectBlock,
  onReadDiagram,
  onChangeLevel,
  onChangeLanguage,
  onPrevTopic,
  onNextTopic,
  onMarkCompleted,
}: LessonContentAreaProps) {
  return (
    <section
      aria-label="Main lesson content"
      className="flex flex-col gap-6"
    >
      {/* Lesson Header & Live Controls */}
      <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[var(--lm-text-muted)]">
          <span>{document.title}</span>
          <span aria-hidden="true">·</span>
          <span>{topic.chapterTitle}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{topic.estimatedMinutes} min guided lesson</span>
        </div>

        <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--lm-text-primary)]">
              {topic.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--lm-text-secondary)]" lang="en">
              {topic.overview.en}
            </p>
            {config.language === 'ur-roman' && (
              <p
                className="mt-2 text-sm sm:text-base font-medium text-[var(--lm-accent-text)]"
                lang="ur-Latn"
              >
                Roman Urdu: {topic.overview.urRoman}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onMarkCompleted}
            aria-pressed={isCompleted}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)]'
                : 'border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-sage-soft)]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 text-[var(--lm-accent-text)]" aria-hidden="true" />
            <span>{isCompleted ? 'Lesson Completed' : 'Mark Complete'}</span>
          </button>
        </div>

        {/* Inline Teaching Depth & Language Segmented Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--lm-border)] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[var(--lm-text-muted)]">
              Explanation depth:
            </span>
            <div
              role="group"
              aria-label="Explanation depth"
              className="inline-flex rounded-xl bg-[var(--lm-bg-subtle)] p-1"
            >
              {(['simple', 'intermediate', 'detailed'] as ExplanationLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChangeLevel(lvl)}
                  aria-pressed={config.level === lvl}
                  className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                    config.level === lvl
                      ? 'bg-[var(--lm-bg-surface)] text-[var(--lm-text-primary)] shadow-xs font-semibold'
                      : 'text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[var(--lm-text-muted)]">
              Language:
            </span>
            <div
              role="group"
              aria-label="Teaching language"
              className="inline-flex rounded-xl bg-[var(--lm-bg-subtle)] p-1"
            >
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                aria-pressed={config.language === 'en'}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  config.language === 'en'
                    ? 'bg-[var(--lm-bg-surface)] text-[var(--lm-text-primary)] shadow-xs font-semibold'
                    : 'text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('ur-roman')}
                aria-pressed={config.language === 'ur-roman'}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  config.language === 'ur-roman'
                    ? 'bg-[var(--lm-bg-surface)] text-[var(--lm-text-primary)] shadow-xs font-semibold'
                    : 'text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)]'
                }`}
              >
                English + Roman Urdu
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Synchronized Lesson Blocks */}
      <div className="space-y-4">
        {visibleBlocks.map((block, index) => {
          const isActive = index === activeBlockIndex;
          const meta = BLOCK_META[block.type];
          const Icon = meta.icon;
          const localized = block.contentByLevel[config.level];

          return (
            <article
              key={block.id}
              id={`lesson-block-${block.id}`}
              aria-current={isActive ? 'step' : undefined}
              className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
                isActive
                  ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage-soft)]'
                  : 'border-[var(--lm-border)] bg-[var(--lm-bg-surface)]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--lm-text-muted)]">
                  <Icon className="h-4 w-4 text-[var(--lm-accent-text)]" aria-hidden="true" />
                  <span className="tabular-nums">
                    Section {index + 1} of {visibleBlocks.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--lm-accent-text)] font-semibold">{meta.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>{block.sourcePage}</span>
                  {isActive && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[var(--lm-text-primary)]">
                        {isSpeaking ? 'Now speaking' : 'Active section'}
                      </span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectBlock(index, true)}
                  aria-label={`Play audio for section ${index + 1}: ${block.heading}`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--lm-text-primary)] hover:border-[var(--lm-accent)] hover:text-[var(--lm-accent-text)] transition-colors whitespace-nowrap"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Listen to section</span>
                </button>
              </div>

              <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-[var(--lm-text-primary)]">
                {block.heading}
              </h3>

              <div className="mt-3 max-w-[70ch] space-y-3 text-base leading-relaxed text-[var(--lm-text-primary)]">
                <p lang="en">{localized.en}</p>

                {config.language === 'ur-roman' && (
                  <div
                    className="rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] px-4 py-3 text-sm sm:text-base text-[var(--lm-text-secondary)]"
                    lang="ur-Latn"
                  >
                    <p className="text-xs font-semibold text-[var(--lm-accent-text)]">
                      Roman Urdu Explanation
                    </p>
                    <p className="mt-1 text-[var(--lm-text-primary)]">{localized.urRoman}</p>
                  </div>
                )}
              </div>

              {/* Step-by-Step Ordered List */}
              {block.steps && block.steps.length > 0 && (
                <ol className="mt-4 space-y-3">
                  {block.steps.map((step, stepIndex) => (
                    <li
                      key={stepIndex}
                      className="flex gap-3 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-3.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--lm-bg-sage)] font-mono text-xs font-bold text-[var(--lm-accent-text)] tabular-nums">
                        {stepIndex + 1}
                      </span>
                      <div className="space-y-1 text-sm sm:text-base">
                        <p className="text-[var(--lm-text-primary)]" lang="en">
                          {step.en}
                        </p>
                        {config.language === 'ur-roman' && (
                          <p className="text-sm text-[var(--lm-accent-text)]" lang="ur-Latn">
                            {step.urRoman}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              )}

              {/* Formula / Code Section */}
              {block.formulaCode && (
                <div className="mt-4 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] p-4">
                  {block.formulaLabel && (
                    <p className="mb-2 text-xs font-semibold text-[var(--lm-text-muted)]">
                      {block.formulaLabel}
                    </p>
                  )}
                  <pre className="overflow-x-auto font-mono-math text-sm leading-relaxed text-[var(--lm-text-primary)]">
                    <code>{block.formulaCode}</code>
                  </pre>
                </div>
              )}

              {/* Interactive SVG Diagram */}
              {block.type === 'diagram' && block.diagramId && (
                <div className="mt-4">
                  <ConceptDiagram
                    diagramId={block.diagramId}
                    altText={block.diagramAlt ?? block.heading}
                    audioDescription={block.diagramAudioDescription}
                    language={config.language}
                    onReadAloud={onReadDiagram}
                  />
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Previous / Next Topic Footer Navigation */}
      <nav
        aria-label="Lesson topic navigation"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-4"
      >
        <button
          type="button"
          onClick={onPrevTopic}
          disabled={!hasPrevTopic}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--lm-border)] px-4 py-2 text-sm font-medium text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)] disabled:cursor-not-allowed disabled:opacity-45 transition-colors whitespace-nowrap"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous Topic</span>
        </button>

        <span className="text-xs font-medium text-[var(--lm-text-muted)]">
          Source: {document.fileName}
        </span>

        <button
          type="button"
          onClick={onNextTopic}
          disabled={!hasNextTopic}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--lm-accent)] px-4 py-2 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] disabled:cursor-not-allowed disabled:opacity-45 transition-colors whitespace-nowrap"
        >
          <span>Next Topic</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>
    </section>
  );
}
