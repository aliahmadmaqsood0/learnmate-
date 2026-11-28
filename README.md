# LearnMate — Voice-First AI Personal Learning Tutor (Frontend)

**LearnMate** is a modern, interactive, and WCAG 2.2 Level AA accessible educational web application designed for visually impaired, blind, low-vision, and audio-first university and college students.

Instead of merely summarizing notes, LearnMate simulates a patient personal tutor (**LearnMate Tutor**) that teaches study material step by step in plain language, offers real-life examples, supports **English** and **English + Roman Urdu** explanations, narrates lessons via the browser `SpeechSynthesis` API, and allows students to interrupt and ask questions at any time.

> **Frontend-Only Release**: This version runs entirely on realistic local mock data, simulated AI tutor responses, simulated document upload/processing, and client-side state. No backend server, database, OCR service, or paid AI API is connected yet.

---

## Included Pages (All 10 Screens)

1. **Landing Page (`/`)** — Responsive 3-zone navigation, hero section (*"Learn by Listening. Understand by Learning."*), quick demo access, Features, How It Works, live WCAG accessibility preview controls, and footer.
2. **Login & Registration (`/login`, `/register`)** — Simulated authentication with accessible form validation, show/hide password toggle, remember-me option, simulated password reset notice, onboarding accessibility presets, and instant Quick Demo access. Passwords are never persisted in `localStorage`.
3. **Student Dashboard (`/dashboard`)** — Welcome greeting, learning progress KPIs, Continue Learning hero card, Document Upload card, recently uploaded study library, recommended revision queue, and recent activity log.
4. **Document Upload (`/upload`)** — Drag-and-drop and file browser for PDF, DOCX, PPTX, and scanned images (PNG/JPG) with file type & 25 MB size validation, staged upload/processing simulation, structured preview panel, and remove/replace controls.
5. **Teaching Configuration (`/configure`)** — Scope (Complete document vs. Selected chapter/topic), Mode (Lecture vs. Interactive), Language (English vs. Roman Urdu alongside English), Depth (Simple, Intermediate, Detailed), speaking speed, voice selector with preview, and toggles for examples, exam points, and diagram explanations.
6. **Main AI Teaching Studio (`/teach`)** — Flagship three-part workspace featuring:
   - Synchronized lesson reader with definitions, step-by-step guides, real-life examples, code/formulas, exam notes, source references, and interactive keyboard-accessible SVG diagrams with spoken audio descriptions.
   - **LearnMate Tutor** panel with explicit speaking/listening status, reduced-motion-aware audio waveform, conversation history, simulated microphone voice prompts, text input, and an immediate **Interrupt** button.
   - Docked **Bottom Audio Player** with Play, Pause, Resume, Replay, Repeat, Previous/Next Section, live progress bar, speed (`0.75x–1.75x`), and volume/mute controls.
7. **Important Notes & Flashcards (`/notes`)** — Categorized study notes (*Definitions, Key Concepts, Formulas, Exam Points, Examples, Terminology, Saved Notes*) with live search, *Explain this*, *Read aloud*, *Give an example*, *Ask a question*, *Save note*, and interactive Revision Flashcards.
8. **Practice Quiz (`/quiz`)** — Keyboard-accessible Multiple-Choice, True/False, and Short-Answer assessments with subject filtering, spoken question read-aloud, score calculation, and detailed post-submission explanations.
9. **Learning Progress (`/progress`)** — Completed lessons, weekly listening bar chart, quiz performance trend chart (Recharts) with explicit textual data-table alternatives, revision recommendations, and learning history.
10. **Settings & Accessibility (`/settings`)** — Light/Dark theme, High Contrast mode, 4 font scaling tiers, Reduced Motion, Screen-Reader announcement preferences, voice tester, playback speed, and complete keyboard shortcuts reference.

---

## Accessibility & Keyboard Shortcuts

- **WCAG 2.2 Level AA Target**: Semantic landmarks, logical heading hierarchy, visible `focus-visible` rings, skip-to-content link, `aria-live` polite & assertive status announcements, `lang="en"` and `lang="ur-Latn"` language markup, non-color-only state cues, and tabular numerals.
- **Global Shortcuts**:
  - `Alt + T` — Toggle Light / Dark theme
  - `Alt + H` — Toggle High Contrast mode
  - `Alt + +` / `Alt + -` — Scale base font size up or down
- **AI Teaching Studio Shortcuts**:
  - `Alt + P` — Play / Pause / Resume narration
  - `Alt + I` — Interrupt tutor and focus question input
  - `Alt + M` — Toggle microphone listening simulation
  - `Alt + [` / `Alt + ]` — Previous / Next lesson section

---

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (with `@custom-variant dark` and CSS variables for Light, Dark, and High Contrast modes)
- **React Router DOM**
- **Lucide React** icons
- **Motion (Framer Motion)** for subtle, reduced-motion-compliant transitions
- **Recharts** for accessible progress charts

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (runs on http://localhost:3000)
npm run dev

# 3. Type-check
npm run lint

# 4. Build for production
npm run build
```

---

## Future Python / FastAPI Backend Integration

All client-side state and simulated tutor logic are cleanly isolated inside `src/context/`, `src/utils/tutorEngine.ts`, and `src/types/index.ts`. To connect a FastAPI backend later:

1. Replace `generateSimulatedTutorReply` in `src/utils/tutorEngine.ts` with a `fetch('/api/tutor/ask')` or streaming WebSocket client.
2. Connect `UploadPage` file validation to a `POST /api/documents/upload` endpoint (for real PDF/DOCX/PPTX parsing and OCR).
3. Replace `AuthContext` demo handlers with JWT / cookie-based auth endpoints while preserving the exact `UserProfile` interface.
4. Optionally substitute `useSpeechSynthesis` with backend neural TTS (e.g., Urdu/English audio streams) while retaining the same `SpeechController` interface.
