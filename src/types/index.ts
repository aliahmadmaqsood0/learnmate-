export type TeachingLanguage = 'en' | 'ur-roman';
export type ExplanationLevel = 'simple' | 'intermediate' | 'detailed';
export type TeachingMode = 'lecture' | 'interactive';
export type TeachingScope = 'complete' | 'chapter';
export type ThemeMode = 'light' | 'dark';
export type FontScale = 'standard' | 'large' | 'xlarge' | 'max';
export type DocumentFileType = 'PDF' | 'DOCX' | 'PPTX' | 'SCANNED';
export type TutorStatus = 'idle' | 'speaking' | 'listening' | 'thinking';

export interface AccessibilityPreferences {
  theme: ThemeMode;
  highContrast: boolean;
  fontScale: FontScale;
  reducedMotion: boolean;
  screenReaderVerbose: boolean;
  language: TeachingLanguage;
  preferredVoiceURI: string;
  defaultPlaybackSpeed: number;
  autoReadLessonUpdates: boolean;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  preferredLanguage: TeachingLanguage;
  accessibilityPresetNote?: string;
  isDemoUser: boolean;
  joinedAt: string;
}

export interface DocumentChapter {
  id: string;
  number: number;
  title: string;
  topicIds: string[];
  estimatedMinutes: number;
}

export interface StudyDocument {
  id: string;
  title: string;
  subject: string;
  fileName: string;
  fileType: DocumentFileType;
  fileSizeLabel: string;
  pageCount: number;
  uploadedAt: string;
  status: 'ready' | 'processing';
  progressPercent: number;
  summary: string;
  chapters: DocumentChapter[];
}

export type LessonBlockType =
  | 'definition'
  | 'explanation'
  | 'step-by-step'
  | 'example'
  | 'important-note'
  | 'formula'
  | 'diagram';

export type DiagramId =
  | 'oop-classes-objects'
  | 'oop-inheritance'
  | 'os-process-lifecycle'
  | 'math-derivative-tangent';

export interface BilingualText {
  en: string;
  urRoman: string;
}

export interface LessonBlock {
  id: string;
  type: LessonBlockType;
  heading: string;
  contentByLevel: Record<ExplanationLevel, BilingualText>;
  steps?: BilingualText[];
  formulaCode?: string;
  formulaLabel?: string;
  diagramId?: DiagramId;
  diagramAlt?: string;
  diagramAudioDescription?: BilingualText;
  sourcePage: string;
  durationSeconds: number;
}

export interface LessonTopic {
  id: string;
  documentId: string;
  chapterId: string;
  chapterTitle: string;
  title: string;
  subject: string;
  estimatedMinutes: number;
  overview: BilingualText;
  blocks: LessonBlock[];
  suggestedVoicePrompts: string[];
}

export interface TeachingConfig {
  documentId: string;
  topicId: string;
  scope: TeachingScope;
  mode: TeachingMode;
  language: TeachingLanguage;
  level: ExplanationLevel;
  speed: number;
  voiceURI: string;
  includeRealLifeExamples: boolean;
  includeExamPoints: boolean;
  includeDiagramExplanations: boolean;
}

export interface TutorMessage {
  id: string;
  sender: 'student' | 'tutor';
  text: string;
  romanUrduText?: string;
  timestamp: string;
  inputMethod: 'voice' | 'text' | 'system';
  relatedBlockId?: string;
}

export type NoteCategory =
  | 'definition'
  | 'key-concept'
  | 'formula'
  | 'exam-point'
  | 'example'
  | 'terminology';

export interface StudyNote {
  id: string;
  topicId: string;
  subject: string;
  category: NoteCategory;
  title: string;
  content: BilingualText;
  formulaCode?: string;
  quickExplanation: BilingualText;
  extraExample: BilingualText;
  sourceReference: string;
}

export interface FlashcardItem {
  id: string;
  topicId: string;
  subject: string;
  front: string;
  back: BilingualText;
  hint: string;
}

export type QuizQuestionType = 'mcq' | 'true-false' | 'short-answer';

export interface QuizQuestion {
  id: string;
  topicId: string;
  subject: string;
  type: QuizQuestionType;
  prompt: string;
  romanUrduHint: string;
  options?: string[];
  correctAnswer: string;
  acceptedKeywords?: string[];
  explanation: BilingualText;
}

export interface QuizAttempt {
  id: string;
  subject: string;
  topicTitle: string;
  score: number;
  total: number;
  percentage: number;
  completedAt: string;
}

export interface ActivityLogItem {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
  type: 'lesson' | 'upload' | 'quiz' | 'note';
}

export interface RevisionRecommendation {
  id: string;
  topicId: string;
  topicTitle: string;
  subject: string;
  reason: string;
  estimatedMinutes: number;
  priority: 'High' | 'Medium' | 'Review';
}

export interface WeeklyStudyPoint {
  day: string;
  listeningMinutes: number;
  quizzesCompleted: number;
}
