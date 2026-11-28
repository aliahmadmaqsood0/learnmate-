import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookMarked,
  Bookmark,
  BookmarkCheck,
  Volume2,
  Square,
  Lightbulb,
  HelpCircle,
  MessageSquarePlus,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { MOCK_FLASHCARDS, MOCK_STUDY_NOTES } from '../data/mockNotesAndQuizzes';
import { useLearning } from '../context/LearningContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import type { NoteCategory } from '../types';

type NotesFilter = 'all' | 'saved' | 'flashcards' | NoteCategory;

const FILTER_TABS: { id: NotesFilter; label: string }[] = [
  { id: 'all', label: 'All Notes' },
  { id: 'definition', label: 'Definitions' },
  { id: 'key-concept', label: 'Key Concepts' },
  { id: 'formula', label: 'Formulas' },
  { id: 'exam-point', label: 'Exam Points' },
  { id: 'example', label: 'Examples' },
  { id: 'terminology', label: 'Terminology' },
  { id: 'saved', label: 'Saved Notes' },
  { id: 'flashcards', label: 'Revision Flashcards' },
];

const CATEGORY_LABELS: Record<NoteCategory, string> = {
  definition: 'Important Definition',
  'key-concept': 'Key Concept',
  formula: 'Formula',
  'exam-point': 'Exam-Focused Point',
  example: 'Worked Example',
  terminology: 'Difficult Terminology',
};

export function NotesPage() {
  const {
    savedNoteIds,
    config,
    toggleSaveNote,
    selectTopic,
    setPendingTutorQuestion,
  } = useLearning();
  const { prefs, announce } = useAccessibility();
  const speech = useSpeechSynthesis();
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState<NotesFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedExplainId, setExpandedExplainId] = useState<string | null>(null);
  const [expandedExampleId, setExpandedExampleId] = useState<string | null>(null);
  const [readingNoteId, setReadingNoteId] = useState<string | null>(null);

  // Flashcards state
  const [cardIndex, setCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [showCardHint, setShowCardHint] = useState(false);

  const showRomanUrdu = config.language === 'ur-roman' || prefs.language === 'ur-roman';

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MOCK_STUDY_NOTES.filter((note) => {
      if (activeFilter === 'saved' && !savedNoteIds.includes(note.id)) return false;
      if (
        activeFilter !== 'all' &&
        activeFilter !== 'saved' &&
        activeFilter !== 'flashcards' &&
        note.category !== activeFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        note.title.toLowerCase().includes(q) ||
        note.subject.toLowerCase().includes(q) ||
        note.content.en.toLowerCase().includes(q) ||
        note.content.urRoman.toLowerCase().includes(q)
      );
    });
  }, [activeFilter, savedNoteIds, searchQuery]);

  const handleReadAloud = (noteId: string, spokenText: string) => {
    if (readingNoteId === noteId && speech.isSpeaking) {
      speech.stop();
      setReadingNoteId(null);
      announce('Stopped reading note aloud', 'polite');
      return;
    }
    setReadingNoteId(noteId);
    announce('Reading study note aloud', 'polite');
    speech.speak(spokenText, {
      rate: config.speed,
      voiceURI: config.voiceURI || prefs.preferredVoiceURI,
      onEnd: () => setReadingNoteId(null),
    });
  };

  const handleAskTutor = (topicId: string, noteTitle: string) => {
    speech.stop();
    selectTopic(topicId);
    setPendingTutorQuestion(`Can you explain "${noteTitle}" in more detail with a simple analogy?`);
    announce(`Opening AI Teaching Studio to ask about ${noteTitle}`, 'polite');
    navigate('/teach');
  };

  const currentCard = MOCK_FLASHCARDS[cardIndex] ?? MOCK_FLASHCARDS[0];

  return (
    <DashboardLayout pageTitle="Important Notes & Flashcards" breadcrumb="Study Reference">
      <div className="mx-auto max-w-[1360px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Search & Filter Controls */}
        <section className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[var(--lm-text-primary)]">
                Curated Study Notes & Exam Keypoints
              </h2>
              <p className="mt-1 text-sm text-[var(--lm-text-secondary)]">
                Listen aloud, reveal extra analogies, bookmark high-priority notes, or jump straight into LearnMate Tutor with a question.
              </p>
            </div>

            {activeFilter !== 'flashcards' && (
              <div className="relative w-full sm:w-72">
                <label htmlFor="notes-search-input" className="sr-only">
                  Search study notes
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--lm-text-muted)]"
                  aria-hidden="true"
                />
                <input
                  id="notes-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search definitions, formulas..."
                  className="min-h-[42px] w-full rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] pl-10 pr-3.5 text-sm text-[var(--lm-text-primary)]"
                />
              </div>
            )}
          </div>

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Study note categories"
            className="flex flex-wrap gap-1.5 border-t border-[var(--lm-border)] pt-4"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(tab.id);
                    announce(`Showing ${tab.label}`, 'polite');
                  }}
                  className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)]'
                      : 'border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)]'
                  }`}
                >
                  {tab.label}
                  {tab.id === 'saved' ? ` (${savedNoteIds.length})` : ''}
                </button>
              );
            })}
          </div>
        </section>

        {/* Revision Flashcards View */}
        {activeFilter === 'flashcards' ? (
          <section
            aria-labelledby="flashcards-heading"
            className="mx-auto max-w-2xl space-y-5"
          >
            <div className="flex items-center justify-between text-xs font-medium text-[var(--lm-text-muted)]">
              <h3 id="flashcards-heading" className="font-display text-lg font-bold text-[var(--lm-text-primary)]">
                Accessible Revision Flashcards
              </h3>
              <span className="font-mono-math tabular-nums">
                Card {cardIndex + 1} of {MOCK_FLASHCARDS.length}
              </span>
            </div>

            <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 sm:p-8">
              <p className="text-xs font-semibold text-[var(--lm-accent-text)]">
                {currentCard.subject} · {isCardFlipped ? 'Answer' : 'Question Prompt'}
              </p>

              {!isCardFlipped ? (
                <div className="mt-4 space-y-4">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[var(--lm-text-primary)]">
                    {currentCard.front}
                  </p>
                  {showCardHint && (
                    <p className="rounded-xl bg-[var(--lm-bg-subtle)] p-3.5 text-sm text-[var(--lm-text-secondary)]">
                      Hint: {currentCard.hint}
                    </p>
                  )}
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  <p className="text-base sm:text-lg leading-relaxed text-[var(--lm-text-primary)]" lang="en">
                    {currentCard.back.en}
                  </p>
                  {showRomanUrdu && (
                    <p className="rounded-xl bg-[var(--lm-bg-sage-soft)] p-3.5 text-sm text-[var(--lm-accent-text)]" lang="ur-Latn">
                      Roman Urdu: {currentCard.back.urRoman}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--lm-border)] pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setIsCardFlipped((v) => !v);
                    announce(isCardFlipped ? 'Showing flashcard question' : 'Showing flashcard answer', 'polite');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--lm-accent)] px-5 py-2 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)]"
                >
                  <RotateCw className="h-4 w-4" aria-hidden="true" />
                  <span>{isCardFlipped ? 'Show Question' : 'Reveal Answer'}</span>
                </button>

                {!isCardFlipped && (
                  <button
                    type="button"
                    onClick={() => setShowCardHint((v) => !v)}
                    aria-pressed={showCardHint}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-4 py-2 text-sm font-medium text-[var(--lm-text-primary)]"
                  >
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    <span>{showCardHint ? 'Hide Hint' : 'Show Hint'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    handleReadAloud(
                      currentCard.id,
                      isCardFlipped ? currentCard.back.en : currentCard.front
                    )
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-4 py-2 text-sm font-medium text-[var(--lm-text-primary)]"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  <span>Read Aloud</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setCardIndex((i) => (i > 0 ? i - 1 : MOCK_FLASHCARDS.length - 1));
                  setIsCardFlipped(false);
                  setShowCardHint(false);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] px-4 py-2 text-sm font-medium text-[var(--lm-text-primary)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous Card</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCardIndex((i) => (i + 1) % MOCK_FLASHCARDS.length);
                  setIsCardFlipped(false);
                  setShowCardHint(false);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] px-4 py-2 text-sm font-medium text-[var(--lm-text-primary)]"
              >
                <span>Next Card</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        ) : (
          /* Notes Grid */
          <section aria-label="Study notes list" className="space-y-4">
            {filteredNotes.length === 0 ? (
              <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-10 text-center">
                <BookMarked className="mx-auto h-8 w-8 text-[var(--lm-text-muted)]" aria-hidden="true" />
                <p className="mt-3 font-display text-base font-bold text-[var(--lm-text-primary)]">
                  No notes match your current filter
                </p>
                <p className="mt-1 text-sm text-[var(--lm-text-secondary)]">
                  Try clearing the search query or switch back to All Notes.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 inline-flex min-h-[42px] items-center rounded-xl bg-[var(--lm-accent)] px-4 py-2 text-sm font-semibold text-[var(--lm-accent-on-fill)]"
                >
                  Show All Notes
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {filteredNotes.map((note) => {
                  const isSaved = savedNoteIds.includes(note.id);
                  const isExplaining = expandedExplainId === note.id;
                  const isShowingExample = expandedExampleId === note.id;
                  const isReading = readingNoteId === note.id && speech.isSpeaking;

                  return (
                    <article
                      key={note.id}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5 sm:p-6"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--lm-text-muted)]">
                          <span className="font-semibold text-[var(--lm-accent-text)]">
                            {CATEGORY_LABELS[note.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{note.subject}</span>
                          <span aria-hidden="true">·</span>
                          <span>{note.sourceReference}</span>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-bold text-[var(--lm-text-primary)]">
                          {note.title}
                        </h3>

                        <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--lm-text-primary)]" lang="en">
                          {note.content.en}
                        </p>

                        {showRomanUrdu && (
                          <p className="mt-2 text-sm text-[var(--lm-accent-text)]" lang="ur-Latn">
                            Roman Urdu: {note.content.urRoman}
                          </p>
                        )}

                        {note.formulaCode && (
                          <pre className="mt-3 overflow-x-auto rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-3.5 py-2.5 font-mono-math text-xs sm:text-sm text-[var(--lm-text-primary)]">
                            <code>{note.formulaCode}</code>
                          </pre>
                        )}

                        {isExplaining && (
                          <div className="mt-3 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-sage-soft)] p-3.5 text-sm">
                            <p className="font-semibold text-[var(--lm-text-primary)]">
                              Plain-Language Explanation
                            </p>
                            <p className="mt-1 text-[var(--lm-text-secondary)]" lang="en">
                              {note.quickExplanation.en}
                            </p>
                            {showRomanUrdu && (
                              <p className="mt-1.5 text-[var(--lm-accent-text)]" lang="ur-Latn">
                                {note.quickExplanation.urRoman}
                              </p>
                            )}
                          </div>
                        )}

                        {isShowingExample && (
                          <div className="mt-3 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] p-3.5 text-sm">
                            <p className="font-semibold text-[var(--lm-text-primary)]">
                              Real-Life Example
                            </p>
                            <p className="mt-1 text-[var(--lm-text-secondary)]" lang="en">
                              {note.extraExample.en}
                            </p>
                            {showRomanUrdu && (
                              <p className="mt-1.5 text-[var(--lm-accent-text)]" lang="ur-Latn">
                                {note.extraExample.urRoman}
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      {/* 5 Required Interactive Note Actions */}
                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--lm-border)] pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedExplainId(isExplaining ? null : note.id)
                          }
                          aria-expanded={isExplaining}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--lm-text-primary)] hover:border-[var(--lm-accent)] whitespace-nowrap"
                        >
                          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Explain this</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleReadAloud(
                              note.id,
                              `${note.title}. ${note.content.en} ${note.quickExplanation.en}`
                            )
                          }
                          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                            isReading
                              ? 'border-[var(--lm-accent)] bg-[var(--lm-accent)] text-[var(--lm-accent-on-fill)]'
                              : 'border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] text-[var(--lm-text-primary)] hover:border-[var(--lm-accent)]'
                          }`}
                        >
                          {isReading ? (
                            <>
                              <Square className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Stop</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Read aloud</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedExampleId(isShowingExample ? null : note.id)
                          }
                          aria-expanded={isShowingExample}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--lm-text-primary)] hover:border-[var(--lm-accent)] whitespace-nowrap"
                        >
                          <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Give an example</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleAskTutor(note.topicId, note.title)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--lm-accent-text)] hover:border-[var(--lm-accent)] whitespace-nowrap"
                        >
                          <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Ask a question</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const savedNow = toggleSaveNote(note.id, note.title);
                            announce(
                              savedNow
                                ? `Saved ${note.title} to your notes`
                                : `Removed ${note.title} from saved notes`,
                              'polite'
                            );
                          }}
                          aria-pressed={isSaved}
                          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                            isSaved
                              ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)]'
                              : 'border-[var(--lm-border)] bg-[var(--lm-bg-surface)] text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)]'
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <BookmarkCheck className="h-3.5 w-3.5 text-[var(--lm-accent-text)]" aria-hidden="true" />
                              <span>Saved</span>
                            </>
                          ) : (
                            <>
                              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Save note</span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>
    </DashboardLayout>
  );
}
