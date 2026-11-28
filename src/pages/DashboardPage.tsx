import { Link, useNavigate } from 'react-router-dom';
import {
  Upload,
  Headphones,
  ArrowRight,
  FileText,
  Clock,
  CheckCircle2,
  BookMarked,
  SlidersHorizontal,
  ClipboardCheck,
} from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';

export function DashboardPage() {
  const { user } = useAuth();
  const {
    documents,
    lessons,
    activeTopic,
    activeDocument,
    completedTopicIds,
    savedNoteIds,
    quizAttempts,
    recommendations,
    activityLog,
    weeklyStudy,
    selectTopic,
    updateConfig,
  } = useLearning();

  const navigate = useNavigate();

  const weeklyMinutes = weeklyStudy.reduce((sum, pt) => sum + pt.listeningMinutes, 0);
  const avgQuizScore =
    quizAttempts.length > 0
      ? Math.round(
          quizAttempts.reduce((sum, a) => sum + a.percentage, 0) / quizAttempts.length
        )
      : 0;

  const handleOpenTopic = (topicId: string) => {
    selectTopic(topicId);
    navigate('/teach');
  };

  const handleConfigureDoc = (docId: string) => {
    updateConfig({ documentId: docId });
    navigate('/configure');
  };

  return (
    <DashboardLayout pageTitle="Student Dashboard" breadcrumb="Overview">
      <div className="mx-auto max-w-[1360px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
        {/* Welcome Header & Quick Access to Teaching */}
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[var(--lm-text-muted)]">
              Welcome back, {user?.fullName ?? 'Amina Tariq'}
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--lm-text-primary)]">
              Ready for your next voice-guided lesson?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/upload"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)] transition-colors whitespace-nowrap"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>Upload Study File</span>
            </Link>
            <Link
              to="/teach"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--lm-accent)] px-5 py-2 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] transition-colors whitespace-nowrap"
            >
              <Headphones className="h-4 w-4" aria-hidden="true" />
              <span>Open AI Teaching Studio</span>
            </Link>
          </div>
        </section>

        {/* Full-Width 4-Column Learning Progress Summary Strip */}
        <section aria-label="Learning progress summary" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5">
            <p className="text-xs font-medium text-[var(--lm-text-muted)]">Completed Lessons</p>
            <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--lm-text-primary)] tabular-nums">
              {completedTopicIds.length} / {lessons.length}
            </p>
            <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">Across 3 academic subjects</p>
          </div>

          <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5">
            <p className="text-xs font-medium text-[var(--lm-text-muted)]">Weekly Listening</p>
            <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--lm-text-primary)] tabular-nums">
              {weeklyMinutes} min
            </p>
            <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">Last 7 days of audio study</p>
          </div>

          <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5">
            <p className="text-xs font-medium text-[var(--lm-text-muted)]">Average Quiz Score</p>
            <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--lm-accent-text)] tabular-nums">
              {avgQuizScore}%
            </p>
            <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">
              {quizAttempts.length} completed assessments
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5">
            <p className="text-xs font-medium text-[var(--lm-text-muted)]">Saved Exam Notes</p>
            <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--lm-text-primary)] tabular-nums">
              {savedNoteIds.length}
            </p>
            <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">Ready for audio recap</p>
          </div>
        </section>

        {/* Primary Focal Row: Continue Learning + Quick Upload Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Continue Learning */}
          <section
            aria-labelledby="continue-learning-heading"
            className="flex flex-col justify-between rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-sage-soft)] p-6 lg:col-span-8"
          >
            <div>
              <p className="text-xs font-semibold text-[var(--lm-accent-text)]">
                Continue Learning · {activeTopic.subject}
              </p>
              <h3
                id="continue-learning-heading"
                className="mt-2 font-display text-xl sm:text-2xl font-bold text-[var(--lm-text-primary)]"
              >
                {activeTopic.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--lm-text-secondary)]">
                {activeTopic.overview.en}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[var(--lm-text-muted)]">
                <span>Source: {activeDocument.fileName}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeTopic.blocks.length} interactive sections</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeDocument.progressPercent}% complete</span>
              </div>

              <div
                role="progressbar"
                aria-label={`${activeDocument.title} completion`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={activeDocument.progressPercent}
                className="mt-3 h-2.5 w-full max-w-md overflow-hidden rounded-full bg-[var(--lm-bg-surface)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--lm-accent)]"
                  style={{ width: `${activeDocument.progressPercent}%` }}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/teach"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--lm-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] transition-colors"
              >
                <Headphones className="h-4 w-4" aria-hidden="true" />
                <span>Resume Spoken Lesson</span>
              </Link>
              <Link
                to="/configure"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)] transition-colors"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Adjust Teaching Setup</span>
              </Link>
            </div>
          </section>

          {/* Document Upload Card */}
          <section
            aria-labelledby="quick-upload-heading"
            className="flex flex-col justify-between rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 lg:col-span-4"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--lm-bg-sage)] text-[var(--lm-accent-text)]">
                <Upload className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3
                id="quick-upload-heading"
                className="mt-4 font-display text-lg font-bold text-[var(--lm-text-primary)]"
              >
                Upload New Material
              </h3>
              <p className="mt-1.5 text-sm text-[var(--lm-text-secondary)]">
                Add PDF lecture notes, DOCX handouts, PPTX slides, or scanned pages to turn them into voice lessons.
              </p>
            </div>
            <Link
              to="/upload"
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--lm-accent)] bg-[var(--lm-bg-subtle)] px-4 py-2.5 text-sm font-semibold text-[var(--lm-accent-text)] hover:bg-[var(--lm-bg-sage)] transition-colors"
            >
              <span>Go to Document Upload</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>
        </div>

        {/* Recently Uploaded Documents */}
        <section aria-labelledby="recent-docs-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3
              id="recent-docs-heading"
              className="font-display text-xl font-bold text-[var(--lm-text-primary)]"
            >
              Recently Uploaded Documents
            </h3>
            <Link
              to="/upload"
              className="text-sm font-semibold text-[var(--lm-accent-text)] hover:underline"
            >
              Manage all files
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {documents.map((doc) => {
              const linkedTopic =
                lessons.find((l) => l.documentId === doc.id) ?? lessons[0];
              return (
                <article
                  key={doc.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--lm-text-muted)]">
                      <span className="font-semibold text-[var(--lm-accent-text)]">
                        {doc.fileType} · {doc.pageCount} pages
                      </span>
                      <span>{doc.uploadedAt}</span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-[var(--lm-text-primary)]">
                      {doc.title}
                    </h4>
                    <p className="mt-1 text-xs text-[var(--lm-text-muted)] truncate">
                      {doc.fileName} · {doc.fileSizeLabel}
                    </p>
                    <p className="mt-2.5 text-sm text-[var(--lm-text-secondary)] line-clamp-2">
                      {doc.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--lm-border)] pt-4">
                    <button
                      type="button"
                      onClick={() => handleOpenTopic(linkedTopic.id)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--lm-accent)] px-3 py-2 text-xs font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] whitespace-nowrap"
                    >
                      <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Start Teaching</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleConfigureDoc(doc.id)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-[var(--lm-border)] px-3 py-2 text-xs font-medium text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)] whitespace-nowrap"
                    >
                      Configure
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bottom 2-Column Split: Recommended Revision + Recent Activity */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Recommended Revision */}
          <section
            aria-labelledby="revision-heading"
            className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 lg:col-span-7"
          >
            <div className="flex items-center justify-between gap-2">
              <h3
                id="revision-heading"
                className="font-display text-lg font-bold text-[var(--lm-text-primary)]"
              >
                Recommended Revision
              </h3>
              <Link
                to="/notes"
                className="text-xs font-semibold text-[var(--lm-accent-text)] hover:underline"
              >
                Open Notes & Flashcards
              </Link>
            </div>

            <div className="mt-4 divide-y divide-[var(--lm-border)]">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--lm-text-muted)]">
                      <span className="font-semibold text-[var(--lm-accent-text)]">
                        {rec.priority} Priority
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{rec.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{rec.estimatedMinutes} min recap</span>
                    </div>
                    <p className="font-semibold text-[var(--lm-text-primary)]">{rec.topicTitle}</p>
                    <p className="text-sm text-[var(--lm-text-secondary)]">{rec.reason}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenTopic(rec.topicId)}
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--lm-text-primary)] hover:border-[var(--lm-accent)] whitespace-nowrap"
                  >
                    Revise Now
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section
            aria-labelledby="activity-heading"
            className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3
                id="activity-heading"
                className="font-display text-lg font-bold text-[var(--lm-text-primary)]"
              >
                Recent Activity
              </h3>
              <Link
                to="/progress"
                className="text-xs font-semibold text-[var(--lm-accent-text)] hover:underline"
              >
                View Full Progress
              </Link>
            </div>

            <ul className="mt-4 divide-y divide-[var(--lm-border)]">
              {activityLog.slice(0, 5).map((item) => {
                const Icon =
                  item.type === 'quiz'
                    ? ClipboardCheck
                    : item.type === 'upload'
                    ? FileText
                    : item.type === 'note'
                    ? BookMarked
                    : CheckCircle2;
                return (
                  <li key={item.id} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--lm-bg-subtle)] text-[var(--lm-accent-text)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[var(--lm-text-primary)]">
                        {item.action}
                      </p>
                      <p className="text-xs text-[var(--lm-text-secondary)]">{item.detail}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--lm-text-muted)]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        <span>{item.timestamp}</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
