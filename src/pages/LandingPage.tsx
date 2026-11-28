import { Link, useNavigate } from 'react-router-dom';
import {
  Headphones,
  Mic,
  Languages,
  Layers,
  ArrowRight,
  CheckCircle2,
  Upload,
  SlidersHorizontal,
  ClipboardCheck,
  Accessibility,
  Contrast,
  Type,
} from 'lucide-react';
import { PublicLayout } from '../layouts/PublicLayout';
import { AccessibleImage } from '../components/common/AccessibleImage';
import { useAuth } from '../context/AuthContext';
import { useAccessibility } from '../context/AccessibilityContext';

const FEATURES = [
  {
    icon: Headphones,
    title: 'Step-by-Step Spoken Teaching',
    description:
      'Turns dense PDFs, slides, and handouts into calm, structured audio lessons with clear definitions, formulas, and exam focus points—not dry summaries.',
  },
  {
    icon: Mic,
    title: 'Interrupt & Ask Anytime',
    description:
      'Pause LearnMate Tutor mid-sentence using voice prompts or keyboard shortcuts to ask follow-up questions, request analogies, or replay tricky concepts.',
  },
  {
    icon: Languages,
    title: 'English & Roman Urdu Clarity',
    description:
      'Switch seamlessly between academic English and parallel Roman Urdu explanations so difficult computer science, OS, and calculus ideas click naturally.',
  },
  {
    icon: Layers,
    title: 'Audio-Described Diagrams',
    description:
      'Every conceptual visual includes keyboard-navigable nodes, complete textual descriptions, and one-click spoken walkthroughs for blind and low-vision learners.',
  },
];

const STEPS = [
  {
    num: '01',
    icon: Upload,
    title: 'Upload Your Study File',
    description: 'Select PDF lecture notes, DOCX handouts, PPTX slides, or scanned study pages.',
  },
  {
    num: '02',
    icon: SlidersHorizontal,
    title: 'Personalize How You Learn',
    description: 'Pick Lecture or Interactive mode, English or Roman Urdu, explanation depth, and speaking speed.',
  },
  {
    num: '03',
    icon: Headphones,
    title: 'Listen & Converse Naturally',
    description: 'Follow synchronized text and audio narration in the teaching studio, interrupting whenever you have a question.',
  },
  {
    num: '04',
    icon: ClipboardCheck,
    title: 'Review Notes & Practice Quizzes',
    description: 'Bookmark exam takeaways, study accessible flashcards, and verify mastery with keyboard-friendly quizzes.',
  },
];

export function LandingPage() {
  const { enterQuickDemo } = useAuth();
  const { prefs, toggleHighContrast, setFontScale, announce } = useAccessibility();
  const navigate = useNavigate();

  const handleQuickDemo = () => {
    enterQuickDemo();
    announce('Entered LearnMate Demo Student Dashboard', 'polite');
    navigate('/dashboard');
  };

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold text-[var(--lm-accent-text)]">
              Voice-First Personal Learning Tutor · Built for WCAG 2.2 AA
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[var(--lm-text-primary)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Learn by Listening. Understand by Learning.
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--lm-text-secondary)]">
              LearnMate transforms lengthy lecture notes into a patient, interactive spoken classroom. Built for visually impaired, low-vision, and audio-first university students who learn best through clear explanations, real-life examples, and conversation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleQuickDemo}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--lm-accent)] px-6 py-3 text-base font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] transition-colors whitespace-nowrap"
              >
                <span>Get Started (Quick Demo)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#features"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-surface)] px-6 py-3 text-base font-semibold text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)] transition-colors whitespace-nowrap"
              >
                Explore Features
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[var(--lm-text-muted)]">
              <span>Keyboard & Screen-Reader Ready</span>
              <span aria-hidden="true">·</span>
              <span>English & Roman Urdu Support</span>
              <span aria-hidden="true">·</span>
              <span>No Account Required for Demo</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)]">
              <AccessibleImage
                src="/src/assets/images/hero_learnmate_illustration_1795882178075.jpg"
                alt="Editorial illustration of a university student wearing headphones at a bright study desk, listening as gentle acoustic waves transform an open textbook into clear structured diagrams."
                fallbackTitle="Voice-First Classroom Illustration"
                fallbackDescription="A student listening to structured spoken lessons with visual concept diagrams."
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        aria-labelledby="features-heading"
        className="border-t border-[var(--lm-border)] bg-[var(--lm-bg-surface)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--lm-accent-text)]">
              Designed Like a Real Tutor
            </p>
            <h2
              id="features-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--lm-text-primary)]"
            >
              More than document summaries—an interactive voice classroom
            </h2>
            <p className="mt-3 text-base text-[var(--lm-text-secondary)]">
              Every workspace screen pairs audiobook comfort with active academic comprehension.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--lm-bg-sage)] text-[var(--lm-accent-text)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[var(--lm-text-primary)]">
                  {title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--lm-text-secondary)]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        aria-labelledby="how-heading"
        className="border-t border-[var(--lm-border)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--lm-accent-text)]">
              Simple Four-Step Workflow
            </p>
            <h2
              id="how-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--lm-text-primary)]"
            >
              From study document to spoken mastery in minutes
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ num, icon: Icon, title, description }) => (
              <li
                key={num}
                className="flex flex-col rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-math text-sm font-semibold text-[var(--lm-accent-text)] tabular-nums">
                    {num}.
                  </span>
                  <Icon className="h-5 w-5 text-[var(--lm-text-muted)]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[var(--lm-text-primary)]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--lm-text-secondary)]">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Accessibility Commitment Section */}
      <section
        id="accessibility"
        aria-labelledby="accessibility-heading"
        className="border-t border-[var(--lm-border)] bg-[var(--lm-bg-surface)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)]">
                <AccessibleImage
                  src="/src/assets/images/accessibility_study_desk_1795882178070.jpg"
                  alt="Illustration of an accessible study desk with a laptop showing audio waveforms, over-ear headphones, a notebook, and a tactile braille display bar."
                  fallbackTitle="Inclusive Accessible Desk Setup"
                  fallbackDescription="Audio waveforms, headphones, and tactile braille support working together."
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--lm-accent-text)]">
                <Accessibility className="h-4 w-4" aria-hidden="true" />
                <span>WCAG 2.2 Level AA Accessibility Architecture</span>
              </div>
              <h2
                id="accessibility-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--lm-text-primary)]"
              >
                Accessibility is the foundation, not an afterthought
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--lm-text-secondary)]">
                LearnMate is engineered from the ground up for NVDA, Windows Narrator, VoiceOver, and keyboard-only workflows—ensuring blind and low-vision learners enjoy full independence.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm text-[var(--lm-text-primary)]">
                {[
                  'Full keyboard navigation with visible focus rings',
                  'Live ARIA announcements for audio & state changes',
                  'High-contrast light & dark themes (Alt+H / Alt+T)',
                  'Four scalable font sizes & Reduced Motion mode',
                  'Textual data tables for every progress chart',
                  'Spoken audio descriptions for every concept diagram',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lm-accent-text)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Interactive Try-It Accessibility Preview */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--lm-border)] pt-6">
                <span className="text-xs font-semibold text-[var(--lm-text-muted)]">
                  Try live accessibility controls:
                </span>
                <button
                  type="button"
                  onClick={toggleHighContrast}
                  aria-pressed={prefs.highContrast}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-sage)] transition-colors"
                >
                  <Contrast className="h-4 w-4" aria-hidden="true" />
                  <span>{prefs.highContrast ? 'High Contrast: On' : 'High Contrast: Off'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFontScale(prefs.fontScale === 'standard' ? 'large' : 'standard')
                  }
                  aria-pressed={prefs.fontScale !== 'standard'}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-sage)] transition-colors"
                >
                  <Type className="h-4 w-4" aria-hidden="true" />
                  <span>{prefs.fontScale === 'standard' ? 'Enlarge Text' : 'Reset Text Size'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="border-t border-[var(--lm-border)] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--lm-text-primary)]">
            Experience the AI Teaching Studio today
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--lm-text-secondary)]">
            Jump straight into populated Object-Oriented Programming, Operating Systems, and Calculus lessons using our one-click demo account or create your own local demo profile.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={handleQuickDemo}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--lm-accent)] px-6 py-3 text-base font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] transition-colors"
            >
              <span>Launch Demo Dashboard</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              to="/register"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-surface)] px-6 py-3 text-base font-semibold text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)] transition-colors"
            >
              Create Student Profile
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
