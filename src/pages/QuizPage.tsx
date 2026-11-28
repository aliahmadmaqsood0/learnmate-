import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Volume2,
  Send,
} from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { MOCK_QUIZ_QUESTIONS } from '../data/mockNotesAndQuizzes';
import { useLearning } from '../context/LearningContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import type { QuizQuestion } from '../types';

function evaluateAnswer(question: QuizQuestion, answer: string): boolean {
  const clean = answer.trim().toLowerCase();
  if (!clean) return false;
  if (question.type === 'short-answer') {
    const keywords = question.acceptedKeywords ?? [];
    const matches = keywords.filter((kw) => clean.includes(kw.toLowerCase()));
    return matches.length >= 1 && clean.length >= 12;
  }
  return clean === question.correctAnswer.trim().toLowerCase();
}

export function QuizPage() {
  const { config, recordQuizAttempt } = useLearning();
  const { prefs, announce } = useAccessibility();
  const speech = useSpeechSynthesis();

  const [subjectFilter, setSubjectFilter] = useState<string>('All Subjects');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const showRomanUrdu = config.language === 'ur-roman' || prefs.language === 'ur-roman';

  const subjects = ['All Subjects', 'Object-Oriented Programming', 'Operating Systems', 'Mathematics'];

  const questions = useMemo(() => {
    if (subjectFilter === 'All Subjects') return MOCK_QUIZ_QUESTIONS;
    return MOCK_QUIZ_QUESTIONS.filter((q) => q.subject === subjectFilter);
  }, [subjectFilter]);

  const safeIndex = Math.min(currentIndex, Math.max(0, questions.length - 1));
  const currentQuestion = questions[safeIndex];

  const answeredCount = questions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length;

  const scoreSummary = useMemo(() => {
    let correct = 0;
    const perQuestion = questions.map((q) => {
      const userAns = answers[q.id] ?? '';
      const isCorrect = evaluateAnswer(q, userAns);
      if (isCorrect) correct += 1;
      return { question: q, userAns, isCorrect };
    });
    const percentage = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
    return { correct, total: questions.length, percentage, perQuestion };
  }, [answers, questions]);

  const handleSelectSubject = (subj: string) => {
    speech.stop();
    setSubjectFilter(subj);
    setCurrentIndex(0);
    setAnswers({});
    setSubmitted(false);
    announce(`Loaded practice quiz for ${subj}`, 'polite');
  };

  const handleAnswerChange = (questionId: string, val: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: val }));
  };

  const handleSubmit = () => {
    speech.stop();
    setSubmitted(true);
    recordQuizAttempt({
      subject: subjectFilter,
      topicTitle:
        subjectFilter === 'All Subjects'
          ? 'Comprehensive Multi-Subject Check'
          : `${subjectFilter} Concept Check`,
      score: scoreSummary.correct,
      total: scoreSummary.total,
      percentage: scoreSummary.percentage,
    });
    announce(
      `Quiz submitted. You scored ${scoreSummary.correct} out of ${scoreSummary.total}, which is ${scoreSummary.percentage} percent.`,
      'assertive'
    );
  };

  const handleRetake = () => {
    speech.stop();
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
    announce('Quiz reset. Ready for a new attempt.', 'polite');
  };

  const handleReadQuestion = (text: string) => {
    speech.speak(text, {
      rate: config.speed,
      voiceURI: config.voiceURI || prefs.preferredVoiceURI,
    });
  };

  return (
    <DashboardLayout pageTitle="Practice Quiz" breadcrumb="Knowledge Check">
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Subject Selector */}
        <section className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-[var(--lm-text-primary)]">
                Accessible Knowledge Check
              </h2>
              <p className="mt-1 text-sm text-[var(--lm-text-secondary)]">
                Includes multiple-choice, true/false, and short-answer questions with full keyboard navigation and spoken prompts.
              </p>
            </div>
            <span className="font-mono-math text-xs font-semibold text-[var(--lm-accent-text)] tabular-nums">
              {answeredCount} / {questions.length} answered
            </span>
          </div>

          <div
            role="group"
            aria-label="Filter quiz by subject"
            className="mt-4 flex flex-wrap gap-2 border-t border-[var(--lm-border)] pt-4"
          >
            {subjects.map((subj) => {
              const active = subjectFilter === subj;
              return (
                <button
                  key={subj}
                  type="button"
                  onClick={() => handleSelectSubject(subj)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)]'
                      : 'border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] text-[var(--lm-text-secondary)] hover:text-[var(--lm-text-primary)]'
                  }`}
                >
                  {subj}
                </button>
              );
            })}
          </div>
        </section>

        {!submitted && currentQuestion ? (
          <>
            {/* Question Progress Dots / Jump Buttons */}
            <nav aria-label="Jump to question" className="flex flex-wrap items-center gap-2">
              {questions.map((q, idx) => {
                const isCurrent = idx === safeIndex;
                const isAnswered = (answers[q.id] ?? '').trim().length > 0;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-current={isCurrent ? 'step' : undefined}
                    aria-label={`Question ${idx + 1}${isAnswered ? ', answered' : ', unanswered'}`}
                    className={`h-10 min-w-[40px] rounded-xl border font-mono-math text-xs font-bold tabular-nums transition-colors ${
                      isCurrent
                        ? 'border-[var(--lm-accent)] bg-[var(--lm-accent)] text-[var(--lm-accent-on-fill)]'
                        : isAnswered
                        ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)]'
                        : 'border-[var(--lm-border)] bg-[var(--lm-bg-surface)] text-[var(--lm-text-secondary)]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </nav>

            {/* Active Question Card */}
            <section
              aria-labelledby="quiz-question-heading"
              className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--lm-text-muted)]">
                <span>
                  Question {safeIndex + 1} of {questions.length} · {currentQuestion.subject} ·{' '}
                  {currentQuestion.type === 'mcq'
                    ? 'Multiple Choice'
                    : currentQuestion.type === 'true-false'
                    ? 'True / False'
                    : 'Short Answer'}
                </span>

                <button
                  type="button"
                  onClick={() => handleReadQuestion(currentQuestion.prompt)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--lm-text-primary)] hover:border-[var(--lm-accent)]"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Read Question</span>
                </button>
              </div>

              <h3
                id="quiz-question-heading"
                className="mt-4 font-display text-lg sm:text-xl font-bold text-[var(--lm-text-primary)]"
              >
                {currentQuestion.prompt}
              </h3>

              {showRomanUrdu && (
                <p className="mt-2 text-sm text-[var(--lm-accent-text)]" lang="ur-Latn">
                  Roman Urdu: {currentQuestion.romanUrduHint}
                </p>
              )}

              {/* Answer Input Area */}
              <div className="mt-6">
                {currentQuestion.type === 'short-answer' ? (
                  <div>
                    <label
                      htmlFor={`short-answer-${currentQuestion.id}`}
                      className="block text-sm font-semibold text-[var(--lm-text-primary)]"
                    >
                      Your short explanation
                    </label>
                    <textarea
                      id={`short-answer-${currentQuestion.id}`}
                      rows={4}
                      value={answers[currentQuestion.id] ?? ''}
                      onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                      placeholder="Write 1–2 clear sentences explaining your answer..."
                      className="mt-2 w-full rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] p-3.5 text-sm text-[var(--lm-text-primary)]"
                    />
                  </div>
                ) : (
                  <fieldset>
                    <legend className="sr-only">Choose the best answer</legend>
                    <div className="space-y-3">
                      {(currentQuestion.options ?? []).map((option, optIdx) => {
                        const checked = answers[currentQuestion.id] === option;
                        const inputId = `${currentQuestion.id}-opt-${optIdx}`;
                        return (
                          <label
                            key={option}
                            htmlFor={inputId}
                            className={`flex min-h-[52px] cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3 text-sm sm:text-base transition-colors ${
                              checked
                                ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage-soft)] font-semibold text-[var(--lm-text-primary)]'
                                : 'border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)]'
                            }`}
                          >
                            <input
                              id={inputId}
                              type="radio"
                              name={currentQuestion.id}
                              value={option}
                              checked={checked}
                              onChange={() => handleAnswerChange(currentQuestion.id, option)}
                              className="h-4 w-4 shrink-0 accent-[var(--lm-accent)]"
                            />
                            <span>{option}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                )}
              </div>

              {/* Navigation & Submit Bar */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--lm-border)] pt-5">
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  disabled={safeIndex === 0}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] px-4 py-2 text-sm font-medium text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)] disabled:opacity-45"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <div className="flex flex-wrap items-center gap-3">
                  {safeIndex < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--lm-accent)] bg-[var(--lm-bg-sage-soft)] px-5 py-2 text-sm font-semibold text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-sage)]"
                    >
                      <span>Next Question</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--lm-accent)] px-5 py-2 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Quiz</span>
                  </button>
                </div>
              </div>
            </section>
          </>
        ) : (
          /* Post-Submission Score & Detailed Explanations */
          <section aria-labelledby="quiz-results-heading" className="space-y-5">
            <div className="rounded-2xl border border-[var(--lm-accent)] bg-[var(--lm-bg-sage-soft)] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[var(--lm-accent-text)]">
                    Quiz Completed · {subjectFilter}
                  </p>
                  <h3
                    id="quiz-results-heading"
                    className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[var(--lm-text-primary)] tabular-nums"
                  >
                    You scored {scoreSummary.correct} / {scoreSummary.total} ({scoreSummary.percentage}%)
                  </h3>
                  <p className="mt-1 text-sm text-[var(--lm-text-secondary)]">
                    {scoreSummary.percentage >= 80
                      ? 'Strong mastery! Your score has been added to Learning Progress.'
                      : 'Good practice run. Review the detailed explanations below and listen to the recommended topics.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--lm-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Retake Quiz</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {scoreSummary.perQuestion.map(({ question, userAns, isCorrect }, idx) => (
                <article
                  key={question.id}
                  className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--lm-text-muted)]">
                      Question {idx + 1} · {question.subject}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                        isCorrect
                          ? 'text-[var(--lm-success-text)]'
                          : 'text-[var(--lm-danger-text)]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Correct</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Needs Review</span>
                        </>
                      )}
                    </span>
                  </div>

                  <p className="mt-2 font-display text-base font-bold text-[var(--lm-text-primary)]">
                    {question.prompt}
                  </p>

                  <div className="mt-3 space-y-1.5 text-sm">
                    <p className="text-[var(--lm-text-secondary)]">
                      <strong className="text-[var(--lm-text-primary)]">Your answer:</strong>{' '}
                      {userAns.trim() || 'No answer provided'}
                    </p>
                    <p className="text-[var(--lm-text-secondary)]">
                      <strong className="text-[var(--lm-text-primary)]">Correct / Model answer:</strong>{' '}
                      {question.correctAnswer}
                    </p>
                  </div>

                  <div className="mt-3 rounded-xl bg-[var(--lm-bg-subtle)] p-3.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[var(--lm-text-primary)]">
                        Explanation
                      </span>
                      <button
                        type="button"
                        onClick={() => handleReadQuestion(question.explanation.en)}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] px-2.5 text-xs font-medium text-[var(--lm-text-primary)]"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Listen</span>
                      </button>
                    </div>
                    <p className="mt-1 text-[var(--lm-text-secondary)]" lang="en">
                      {question.explanation.en}
                    </p>
                    {showRomanUrdu && (
                      <p className="mt-1.5 text-[var(--lm-accent-text)]" lang="ur-Latn">
                        Roman Urdu: {question.explanation.urRoman}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </DashboardLayout>
  );
}
