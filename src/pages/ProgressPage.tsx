import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
} from 'recharts';
import { CheckCircle2, Table as TableIcon, Headphones, Clock } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useLearning } from '../context/LearningContext';

export function ProgressPage() {
  const {
    lessons,
    completedTopicIds,
    quizAttempts,
    recommendations,
    weeklyStudy,
    activityLog,
    selectTopic,
  } = useLearning();
  const navigate = useNavigate();

  const [showStudyTable, setShowStudyTable] = useState(false);
  const [showQuizTable, setShowQuizTable] = useState(false);

  const totalWeeklyMinutes = weeklyStudy.reduce((acc, d) => acc + d.listeningMinutes, 0);
  const avgQuizPct =
    quizAttempts.length > 0
      ? Math.round(quizAttempts.reduce((acc, q) => acc + q.percentage, 0) / quizAttempts.length)
      : 0;

  const quizChartData = [...quizAttempts]
    .reverse()
    .map((attempt, index) => ({
      label: `Attempt ${index + 1}`,
      subject: attempt.subject,
      score: attempt.percentage,
    }));

  const handleOpenTopic = (topicId: string) => {
    selectTopic(topicId);
    navigate('/teach');
  };

  return (
    <DashboardLayout pageTitle="Learning Progress" breadcrumb="Analytics & Mastery">
      <div className="mx-auto max-w-[1360px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Metrics */}
        <section aria-label="Overall progress metrics" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5">
            <p className="text-xs font-medium text-[var(--lm-text-muted)]">Topics Studied</p>
            <p className="mt-2 font-display text-3xl font-bold text-[var(--lm-text-primary)] tabular-nums">
              {lessons.length}
            </p>
            <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">OOP, OS, and Calculus</p>
          </div>

          <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5">
            <p className="text-xs font-medium text-[var(--lm-text-muted)]">Completed Lessons</p>
            <p className="mt-2 font-display text-3xl font-bold text-[var(--lm-accent-text)] tabular-nums">
              {completedTopicIds.length} / {lessons.length}
            </p>
            <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">
              {Math.round((completedTopicIds.length / lessons.length) * 100)}% curriculum mastery
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5">
            <p className="text-xs font-medium text-[var(--lm-text-muted)]">Weekly Listening</p>
            <p className="mt-2 font-display text-3xl font-bold text-[var(--lm-text-primary)] tabular-nums">
              {totalWeeklyMinutes} min
            </p>
            <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">
              Avg {Math.round(totalWeeklyMinutes / 7)} min / day
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-5">
            <p className="text-xs font-medium text-[var(--lm-text-muted)]">Quiz Performance</p>
            <p className="mt-2 font-display text-3xl font-bold text-[var(--lm-text-primary)] tabular-nums">
              {avgQuizPct}%
            </p>
            <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">
              Across {quizAttempts.length} attempts
            </p>
          </div>
        </section>

        {/* Accessible Recharts Visualizations with Textual Alternatives */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Weekly Listening Chart */}
          <section
            aria-labelledby="weekly-chart-heading"
            className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2
                  id="weekly-chart-heading"
                  className="font-display text-lg font-bold text-[var(--lm-text-primary)]"
                >
                  Weekly Listening Time (Minutes)
                </h2>
                <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">
                  Summary: You listened for {totalWeeklyMinutes} total minutes this week, peaking on Thursday at 62 minutes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowStudyTable((v) => !v)}
                aria-expanded={showStudyTable}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--lm-text-primary)]"
              >
                <TableIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showStudyTable ? 'Hide Data Table' : 'Text Table Alternative'}</span>
              </button>
            </div>

            <div
              className="mt-5 h-64 w-full"
              role="img"
              aria-label={`Bar chart of weekly listening minutes totaling ${totalWeeklyMinutes} minutes across Monday through Sunday.`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyStudy} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--lm-border)" />
                  <XAxis dataKey="day" stroke="var(--lm-text-muted)" fontSize={12} />
                  <YAxis stroke="var(--lm-text-muted)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--lm-bg-surface)',
                      borderColor: 'var(--lm-border)',
                      borderRadius: '12px',
                      color: 'var(--lm-text-primary)',
                    }}
                  />
                  <Bar
                    dataKey="listeningMinutes"
                    name="Listening Minutes"
                    fill="var(--lm-accent)"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Accessible Table (visible on toggle, always available in DOM for screen readers when toggled) */}
            <div className={showStudyTable ? 'mt-4 overflow-x-auto' : 'sr-only'}>
              <table className="w-full border-collapse text-left text-xs">
                <caption className="sr-only">Weekly listening minutes and quizzes completed</caption>
                <thead>
                  <tr className="border-b border-[var(--lm-border)] text-[var(--lm-text-muted)]">
                    <th scope="col" className="py-2 pr-4">Day</th>
                    <th scope="col" className="py-2 pr-4">Listening Minutes</th>
                    <th scope="col" className="py-2">Quizzes Completed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--lm-border)]">
                  {weeklyStudy.map((row) => (
                    <tr key={row.day}>
                      <td className="py-2 pr-4 font-medium">{row.day}</td>
                      <td className="py-2 pr-4 font-mono-math tabular-nums">{row.listeningMinutes} min</td>
                      <td className="py-2 font-mono-math tabular-nums">{row.quizzesCompleted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Quiz Performance Trend Chart */}
          <section
            aria-labelledby="quiz-chart-heading"
            className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2
                  id="quiz-chart-heading"
                  className="font-display text-lg font-bold text-[var(--lm-text-primary)]"
                >
                  Quiz Performance Trend (%)
                </h2>
                <p className="mt-1 text-xs text-[var(--lm-text-secondary)]">
                  Summary: Average score is {avgQuizPct}% across {quizAttempts.length} completed practice quizzes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowQuizTable((v) => !v)}
                aria-expanded={showQuizTable}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--lm-text-primary)]"
              >
                <TableIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showQuizTable ? 'Hide Data Table' : 'Text Table Alternative'}</span>
              </button>
            </div>

            <div
              className="mt-5 h-64 w-full"
              role="img"
              aria-label={`Area chart of quiz score percentages averaging ${avgQuizPct} percent across ${quizAttempts.length} attempts.`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={quizChartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--lm-border)" />
                  <XAxis dataKey="label" stroke="var(--lm-text-muted)" fontSize={12} />
                  <YAxis domain={[0, 100]} stroke="var(--lm-text-muted)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--lm-bg-surface)',
                      borderColor: 'var(--lm-border)',
                      borderRadius: '12px',
                      color: 'var(--lm-text-primary)',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    name="Score (%)"
                    stroke="var(--lm-accent)"
                    fill="var(--lm-bg-sage)"
                    strokeWidth={2.5}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className={showQuizTable ? 'mt-4 overflow-x-auto' : 'sr-only'}>
              <table className="w-full border-collapse text-left text-xs">
                <caption className="sr-only">Quiz performance history table</caption>
                <thead>
                  <tr className="border-b border-[var(--lm-border)] text-[var(--lm-text-muted)]">
                    <th scope="col" className="py-2 pr-4">Subject</th>
                    <th scope="col" className="py-2 pr-4">Score</th>
                    <th scope="col" className="py-2">Completed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--lm-border)]">
                  {quizAttempts.map((attempt) => (
                    <tr key={attempt.id}>
                      <td className="py-2 pr-4 font-medium">{attempt.subject}</td>
                      <td className="py-2 pr-4 font-mono-math tabular-nums">
                        {attempt.score}/{attempt.total} ({attempt.percentage}%)
                      </td>
                      <td className="py-2 text-[var(--lm-text-muted)]">{attempt.completedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Topics Studied & Completed Lessons */}
        <section
          aria-labelledby="topics-mastery-heading"
          className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6"
        >
          <h2
            id="topics-mastery-heading"
            className="font-display text-lg font-bold text-[var(--lm-text-primary)]"
          >
            Topics Studied & Completion Status
          </h2>
          <div className="mt-4 divide-y divide-[var(--lm-border)]">
            {lessons.map((lesson) => {
              const done = completedTopicIds.includes(lesson.id);
              return (
                <div
                  key={lesson.id}
                  className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--lm-text-muted)]">
                      <span>{lesson.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{lesson.estimatedMinutes} min</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          done ? 'text-[var(--lm-success-text)]' : 'text-[var(--lm-warning-text)]'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{done ? 'Completed' : 'In Progress'}</span>
                      </span>
                    </div>
                    <p className="mt-1 font-semibold text-[var(--lm-text-primary)]">{lesson.title}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenTopic(lesson.id)}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--lm-text-primary)] hover:border-[var(--lm-accent)] whitespace-nowrap"
                  >
                    <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{done ? 'Review Lesson' : 'Continue Lesson'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Revision Recommendations + Learning History */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 lg:col-span-6">
            <h2 className="font-display text-lg font-bold text-[var(--lm-text-primary)]">
              Revision Recommendations
            </h2>
            <div className="mt-4 space-y-3">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] p-4"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--lm-accent-text)]">
                      {rec.priority} Priority · {rec.subject}
                    </span>
                    <span className="font-mono-math text-[var(--lm-text-muted)] tabular-nums">
                      ~{rec.estimatedMinutes} min
                    </span>
                  </div>
                  <p className="mt-1 font-semibold text-[var(--lm-text-primary)]">{rec.topicTitle}</p>
                  <p className="mt-1 text-sm text-[var(--lm-text-secondary)]">{rec.reason}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 lg:col-span-6">
            <h2 className="font-display text-lg font-bold text-[var(--lm-text-primary)]">
              Learning History
            </h2>
            <ul className="mt-4 divide-y divide-[var(--lm-border)]">
              {activityLog.map((item) => (
                <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--lm-text-primary)]">
                      {item.action}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--lm-text-muted)]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      <span>{item.timestamp}</span>
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--lm-text-secondary)]">{item.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
