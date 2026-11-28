import { useNavigate } from 'react-router-dom';
import { Headphones, Volume2, ArrowRight, Check } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useLearning } from '../context/LearningContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import type { ExplanationLevel, TeachingLanguage, TeachingMode, TeachingScope } from '../types';

export function ConfigureTeachingPage() {
  const { documents, lessons, config, updateConfig } = useLearning();
  const { announce } = useAccessibility();
  const speech = useSpeechSynthesis();
  const navigate = useNavigate();

  const handlePreviewVoice = () => {
    const sample =
      config.language === 'ur-roman'
        ? 'Hello! This is LearnMate Tutor speaking at your selected speed. Roman Urdu: Aaj hum aap ke notes step by step parhenge.'
        : 'Hello! This is LearnMate Tutor speaking at your selected pace. Ready to teach step by step.';
    speech.speak(sample, {
      rate: config.speed,
      voiceURI: config.voiceURI,
    });
    announce('Playing sample tutor voice preview', 'polite');
  };

  const handleStartTeaching = () => {
    speech.stop();
    announce('Launching AI Teaching Studio with your selected preferences', 'polite');
    navigate('/teach');
  };

  return (
    <DashboardLayout pageTitle="Teaching Configuration" breadcrumb="Customize Session">
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-bold text-[var(--lm-text-primary)]">
            Customize how LearnMate Tutor teaches you
          </h2>
          <p className="mt-1 text-sm text-[var(--lm-text-secondary)]">
            All options start with sensible defaults so you can begin immediately or fine-tune depth, speed, and bilingual support.
          </p>
        </div>

        {/* Section 1: Document & Teaching Scope */}
        <section className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 space-y-5">
          <h3 className="font-display text-lg font-bold text-[var(--lm-text-primary)]">
            1. Study Material & Scope
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="config-doc-select"
                className="block text-sm font-semibold text-[var(--lm-text-primary)]"
              >
                Study Document
              </label>
              <select
                id="config-doc-select"
                value={config.documentId}
                onChange={(e) => updateConfig({ documentId: e.target.value })}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-3.5 text-sm text-[var(--lm-text-primary)]"
              >
                {documents.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.title} ({doc.fileType})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="config-topic-select"
                className="block text-sm font-semibold text-[var(--lm-text-primary)]"
              >
                Starting Chapter or Topic
              </label>
              <select
                id="config-topic-select"
                value={config.topicId}
                onChange={(e) => updateConfig({ topicId: e.target.value })}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-3.5 text-sm text-[var(--lm-text-primary)]"
              >
                {lessons.map((lesson) => (
                  <option key={lesson.id} value={lesson.id}>
                    {lesson.subject} — {lesson.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-[var(--lm-text-primary)]">
              Teaching Scope
            </legend>
            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(
                [
                  {
                    value: 'complete',
                    title: 'Complete Document Teaching',
                    desc: 'Progresses sequentially across every chapter and topic.',
                  },
                  {
                    value: 'chapter',
                    title: 'Selected Chapter / Topic Only',
                    desc: 'Focuses strictly on the chosen chapter for targeted exam revision.',
                  },
                ] as { value: TeachingScope; title: string; desc: string }[]
              ).map((item) => {
                const active = config.scope === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => updateConfig({ scope: item.value })}
                    aria-pressed={active}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      active
                        ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage-soft)]'
                        : 'border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] hover:bg-[var(--lm-bg-subtle)]'
                    }`}
                  >
                    <p className="text-sm font-bold text-[var(--lm-text-primary)]">{item.title}</p>
                    <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">{item.desc}</p>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </section>

        {/* Section 2: Teaching Mode, Language & Depth */}
        <section className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 space-y-6">
          <h3 className="font-display text-lg font-bold text-[var(--lm-text-primary)]">
            2. Teaching Style & Language
          </h3>

          <fieldset>
            <legend className="text-sm font-semibold text-[var(--lm-text-primary)]">
              Interaction Mode
            </legend>
            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(
                [
                  {
                    value: 'interactive',
                    title: 'Interactive Mode (Recommended)',
                    desc: 'Pauses gently after each section so you can ask questions or request analogies.',
                  },
                  {
                    value: 'lecture',
                    title: 'Lecture Mode',
                    desc: 'Continuously narrates from one section to the next like a seamless audiobook.',
                  },
                ] as { value: TeachingMode; title: string; desc: string }[]
              ).map((item) => {
                const active = config.mode === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => updateConfig({ mode: item.value })}
                    aria-pressed={active}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      active
                        ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage-soft)]'
                        : 'border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] hover:bg-[var(--lm-bg-subtle)]'
                    }`}
                  >
                    <p className="text-sm font-bold text-[var(--lm-text-primary)]">{item.title}</p>
                    <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">{item.desc}</p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <fieldset>
              <legend className="text-sm font-semibold text-[var(--lm-text-primary)]">
                Teaching Language
              </legend>
              <div className="mt-2 flex flex-col gap-2">
                {(
                  [
                    { value: 'en', label: 'English (Academic Standard)' },
                    { value: 'ur-roman', label: 'Urdu (Roman Urdu alongside English)' },
                  ] as { value: TeachingLanguage; label: string }[]
                ).map((item) => {
                  const active = config.language === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => updateConfig({ language: item.value })}
                      aria-pressed={active}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                        active
                          ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage-soft)] text-[var(--lm-text-primary)] font-semibold'
                          : 'border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] text-[var(--lm-text-secondary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <Check className="h-4 w-4 text-[var(--lm-accent-text)]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-semibold text-[var(--lm-text-primary)]">
                Explanation Level
              </legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(['simple', 'intermediate', 'detailed'] as ExplanationLevel[]).map((lvl) => {
                  const active = config.level === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => updateConfig({ level: lvl })}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-xl border px-3 py-2 text-sm font-semibold capitalize transition-colors ${
                        active
                          ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)]'
                          : 'border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] text-[var(--lm-text-secondary)]'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-[var(--lm-text-muted)]">
                {config.level === 'simple'
                  ? 'Uses everyday plain words and intuitive metaphors.'
                  : config.level === 'intermediate'
                  ? 'Balanced university explanations with core academic terms.'
                  : 'Deep theoretical precision suitable for exams and viva prep.'}
              </p>
            </fieldset>
          </div>
        </section>

        {/* Section 3: Voice, Speed & Content Enhancers */}
        <section className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 space-y-5">
          <h3 className="font-display text-lg font-bold text-[var(--lm-text-primary)]">
            3. Voice, Pace & Lesson Inclusions
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="config-speed-range"
                  className="text-sm font-semibold text-[var(--lm-text-primary)]"
                >
                  Teaching Speed
                </label>
                <span className="font-mono-math text-sm font-bold text-[var(--lm-accent-text)] tabular-nums">
                  {config.speed.toFixed(2).replace(/\.00$/, '.0')}x
                </span>
              </div>
              <input
                id="config-speed-range"
                type="range"
                min={0.75}
                max={1.75}
                step={0.25}
                value={config.speed}
                onChange={(e) => updateConfig({ speed: Number(e.target.value) })}
                className="mt-3 w-full accent-[var(--lm-accent)]"
              />
              <div className="mt-1 flex justify-between font-mono-math text-xs text-[var(--lm-text-muted)] tabular-nums">
                <span>0.75x Slow</span>
                <span>1.0x Normal</span>
                <span>1.75x Fast</span>
              </div>
            </div>

            <div>
              <label
                htmlFor="config-voice-select"
                className="block text-sm font-semibold text-[var(--lm-text-primary)]"
              >
                Tutor Voice (Browser SpeechSynthesis)
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <select
                  id="config-voice-select"
                  value={config.voiceURI}
                  onChange={(e) => updateConfig({ voiceURI: e.target.value })}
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
                  onClick={handlePreviewVoice}
                  aria-label="Play voice preview"
                  className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3.5 text-xs font-semibold text-[var(--lm-text-primary)] hover:border-[var(--lm-accent)] whitespace-nowrap"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  <span>Preview</span>
                </button>
              </div>
            </div>
          </div>

          <fieldset className="border-t border-[var(--lm-border)] pt-5">
            <legend className="text-sm font-semibold text-[var(--lm-text-primary)]">
              Include in Lesson Workspace
            </legend>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  key: 'includeRealLifeExamples' as const,
                  label: 'Real-life examples',
                  checked: config.includeRealLifeExamples,
                },
                {
                  key: 'includeExamPoints' as const,
                  label: 'Important exam points',
                  checked: config.includeExamPoints,
                },
                {
                  key: 'includeDiagramExplanations' as const,
                  label: 'Diagram explanations',
                  checked: config.includeDiagramExplanations,
                },
              ].map((toggle) => (
                <label
                  key={toggle.key}
                  className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--lm-text-primary)]"
                >
                  <input
                    type="checkbox"
                    checked={toggle.checked}
                    onChange={(e) => updateConfig({ [toggle.key]: e.target.checked })}
                    className="h-4 w-4 rounded accent-[var(--lm-accent)]"
                  />
                  <span>{toggle.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        {/* Prominent Start Teaching Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--lm-accent)] bg-[var(--lm-bg-sage-soft)] p-5">
          <div>
            <p className="font-display text-base font-bold text-[var(--lm-text-primary)]">
              Ready to launch LearnMate Tutor
            </p>
            <p className="text-xs text-[var(--lm-text-secondary)]">
              You can adjust depth, language, and playback speed anytime inside the teaching workspace.
            </p>
          </div>
          <button
            type="button"
            onClick={handleStartTeaching}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[var(--lm-accent)] px-6 py-3 text-base font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] transition-colors whitespace-nowrap"
          >
            <Headphones className="h-5 w-5" aria-hidden="true" />
            <span>Start Teaching</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
