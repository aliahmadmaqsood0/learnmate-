import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_DOCUMENTS } from '../data/mockDocuments';
import { MOCK_LESSONS } from '../data/mockLessons';
import {
  INITIAL_ACTIVITY_LOG,
  INITIAL_QUIZ_ATTEMPTS,
  INITIAL_RECOMMENDATIONS,
  INITIAL_WEEKLY_STUDY,
} from '../data/mockProgress';
import type {
  ActivityLogItem,
  LessonTopic,
  QuizAttempt,
  RevisionRecommendation,
  StudyDocument,
  TeachingConfig,
  TutorMessage,
  WeeklyStudyPoint,
} from '../types';
import { loadLocalState, saveLocalState } from '../utils/storage';
import { formatCurrentTime } from '../utils/tutorEngine';

interface LearningContextValue {
  documents: StudyDocument[];
  lessons: LessonTopic[];
  config: TeachingConfig;
  activeDocument: StudyDocument;
  activeTopic: LessonTopic;
  savedNoteIds: string[];
  completedTopicIds: string[];
  quizAttempts: QuizAttempt[];
  activityLog: ActivityLogItem[];
  recommendations: RevisionRecommendation[];
  weeklyStudy: WeeklyStudyPoint[];
  messagesByTopic: Record<string, TutorMessage[]>;
  pendingTutorQuestion: string | null;
  updateConfig: (partial: Partial<TeachingConfig>) => void;
  selectTopic: (topicId: string) => void;
  addDocument: (doc: StudyDocument) => void;
  removeDocument: (docId: string) => void;
  replaceDocument: (docId: string, updated: StudyDocument) => void;
  toggleSaveNote: (noteId: string, noteTitle: string) => boolean;
  markTopicCompleted: (topicId: string) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => void;
  appendTutorMessage: (topicId: string, message: Omit<TutorMessage, 'id' | 'timestamp'>) => void;
  setPendingTutorQuestion: (question: string | null) => void;
  logStudyMinutes: (minutes: number) => void;
}

const DEFAULT_CONFIG: TeachingConfig = {
  documentId: 'doc-oop-101',
  topicId: 'topic-oop-classes',
  scope: 'complete',
  mode: 'interactive',
  language: 'en',
  level: 'intermediate',
  speed: 1.0,
  voiceURI: '',
  includeRealLifeExamples: true,
  includeExamPoints: true,
  includeDiagramExplanations: true,
};

const INITIAL_MESSAGES: Record<string, TutorMessage[]> = {
  'topic-oop-classes': [
    {
      id: 'msg-welcome-1',
      sender: 'tutor',
      text: 'Welcome to LearnMate Tutor. Today we are studying Classes, Objects, and Encapsulation from CS204 OOP Lecture Notes. Press Play in the audio bar below to listen step by step, or interrupt me anytime with a question.',
      romanUrduText:
        'LearnMate Tutor mein khush amdeed. Aaj hum Classes, Objects, aur Encapsulation parh rahe hain. Neeche Play button dabaa kar step-by-step suniye, ya kisi bhi waqt sawal poochiye.',
      timestamp: '09:15 AM',
      inputMethod: 'system',
    },
  ],
};

const LearningContext = createContext<LearningContextValue | undefined>(undefined);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [documents, setDocuments] = useState<StudyDocument[]>(() =>
    loadLocalState('documents', INITIAL_DOCUMENTS)
  );
  const [config, setConfig] = useState<TeachingConfig>(() =>
    loadLocalState('teaching_config', DEFAULT_CONFIG)
  );
  const [savedNoteIds, setSavedNoteIds] = useState<string[]>(() =>
    loadLocalState('saved_notes', ['note-1', 'note-3', 'note-6'])
  );
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(() =>
    loadLocalState('completed_topics', ['topic-math-derivatives'])
  );
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>(() =>
    loadLocalState('quiz_attempts', INITIAL_QUIZ_ATTEMPTS)
  );
  const [activityLog, setActivityLog] = useState<ActivityLogItem[]>(() =>
    loadLocalState('activity_log', INITIAL_ACTIVITY_LOG)
  );
  const [weeklyStudy, setWeeklyStudy] = useState<WeeklyStudyPoint[]>(() =>
    loadLocalState('weekly_study', INITIAL_WEEKLY_STUDY)
  );
  const [messagesByTopic, setMessagesByTopic] =
    useState<Record<string, TutorMessage[]>>(INITIAL_MESSAGES);
  const [pendingTutorQuestion, setPendingTutorQuestion] = useState<string | null>(null);

  useEffect(() => saveLocalState('documents', documents), [documents]);
  useEffect(() => saveLocalState('teaching_config', config), [config]);
  useEffect(() => saveLocalState('saved_notes', savedNoteIds), [savedNoteIds]);
  useEffect(() => saveLocalState('completed_topics', completedTopicIds), [completedTopicIds]);
  useEffect(() => saveLocalState('quiz_attempts', quizAttempts), [quizAttempts]);
  useEffect(() => saveLocalState('activity_log', activityLog), [activityLog]);
  useEffect(() => saveLocalState('weekly_study', weeklyStudy), [weeklyStudy]);

  const activeTopic = useMemo(() => {
    return MOCK_LESSONS.find((t) => t.id === config.topicId) ?? MOCK_LESSONS[0];
  }, [config.topicId]);

  const activeDocument = useMemo(() => {
    return (
      documents.find((d) => d.id === config.documentId) ??
      documents.find((d) => d.id === activeTopic.documentId) ??
      documents[0]
    );
  }, [documents, config.documentId, activeTopic.documentId]);

  const pushActivity = useCallback((item: Omit<ActivityLogItem, 'id' | 'timestamp'>) => {
    setActivityLog((prev) => [
      {
        ...item,
        id: `act-${Date.now()}`,
        timestamp: `Today, ${formatCurrentTime()}`,
      },
      ...prev.slice(0, 14),
    ]);
  }, []);

  const updateConfig = useCallback((partial: Partial<TeachingConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...partial };
      // If documentId changed without explicit topicId, pick first matching lesson
      if (partial.documentId && !partial.topicId) {
        const matchingTopic = MOCK_LESSONS.find((l) => l.documentId === partial.documentId);
        if (matchingTopic) {
          next.topicId = matchingTopic.id;
        }
      }
      return next;
    });
  }, []);

  const selectTopic = useCallback((topicId: string) => {
    const found = MOCK_LESSONS.find((l) => l.id === topicId);
    if (!found) return;
    setConfig((prev) => ({
      ...prev,
      topicId: found.id,
      documentId: found.documentId,
    }));
  }, []);

  const addDocument = useCallback(
    (doc: StudyDocument) => {
      setDocuments((prev) => [doc, ...prev]);
      pushActivity({
        action: 'Uploaded Document',
        detail: `${doc.fileName} (${doc.pageCount} pages ready for audio teaching)`,
        type: 'upload',
      });
    },
    [pushActivity]
  );

  const removeDocument = useCallback((docId: string) => {
    setDocuments((prev) => {
      const filtered = prev.filter((d) => d.id !== docId);
      return filtered.length > 0 ? filtered : INITIAL_DOCUMENTS;
    });
  }, []);

  const replaceDocument = useCallback(
    (docId: string, updated: StudyDocument) => {
      setDocuments((prev) => prev.map((d) => (d.id === docId ? updated : d)));
      pushActivity({
        action: 'Replaced Document',
        detail: `Updated study file with ${updated.fileName}`,
        type: 'upload',
      });
    },
    [pushActivity]
  );

  const toggleSaveNote = useCallback(
    (noteId: string, noteTitle: string): boolean => {
      let isNowSaved = false;
      setSavedNoteIds((prev) => {
        if (prev.includes(noteId)) {
          isNowSaved = false;
          return prev.filter((id) => id !== noteId);
        }
        isNowSaved = true;
        return [noteId, ...prev];
      });
      if (isNowSaved) {
        pushActivity({
          action: 'Saved Study Note',
          detail: noteTitle,
          type: 'note',
        });
      }
      return isNowSaved;
    },
    [pushActivity]
  );

  const markTopicCompleted = useCallback(
    (topicId: string) => {
      const topic = MOCK_LESSONS.find((l) => l.id === topicId);
      setCompletedTopicIds((prev) => {
        if (prev.includes(topicId)) return prev;
        return [...prev, topicId];
      });
      if (topic) {
        setDocuments((prev) =>
          prev.map((doc) =>
            doc.id === topic.documentId
              ? { ...doc, progressPercent: Math.min(100, Math.max(doc.progressPercent, 92)) }
              : doc
          )
        );
        pushActivity({
          action: 'Completed Lesson',
          detail: `${topic.subject} · ${topic.title}`,
          type: 'lesson',
        });
      }
    },
    [pushActivity]
  );

  const recordQuizAttempt = useCallback(
    (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => {
      const record: QuizAttempt = {
        ...attempt,
        id: `qa-${Date.now()}`,
        completedAt: `Today, ${formatCurrentTime()}`,
      };
      setQuizAttempts((prev) => [record, ...prev]);
      setWeeklyStudy((prev) =>
        prev.map((point, idx) =>
          idx === prev.length - 1
            ? {
                ...point,
                quizzesCompleted: point.quizzesCompleted + 1,
                listeningMinutes: point.listeningMinutes + 8,
              }
            : point
        )
      );
      pushActivity({
        action: 'Completed Quiz',
        detail: `${attempt.subject} — Scored ${attempt.percentage}% (${attempt.score}/${attempt.total})`,
        type: 'quiz',
      });
    },
    [pushActivity]
  );

  const appendTutorMessage = useCallback(
    (topicId: string, message: Omit<TutorMessage, 'id' | 'timestamp'>) => {
      const fullMsg: TutorMessage = {
        ...message,
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: formatCurrentTime(),
      };
      setMessagesByTopic((prev) => {
        const existing = prev[topicId] ?? [];
        return {
          ...prev,
          [topicId]: [...existing, fullMsg],
        };
      });
    },
    []
  );

  const logStudyMinutes = useCallback((minutes: number) => {
    setWeeklyStudy((prev) =>
      prev.map((point, idx) =>
        idx === prev.length - 1
          ? { ...point, listeningMinutes: point.listeningMinutes + minutes }
          : point
      )
    );
  }, []);

  return (
    <LearningContext.Provider
      value={{
        documents,
        lessons: MOCK_LESSONS,
        config,
        activeDocument,
        activeTopic,
        savedNoteIds,
        completedTopicIds,
        quizAttempts,
        activityLog,
        recommendations: INITIAL_RECOMMENDATIONS,
        weeklyStudy,
        messagesByTopic,
        pendingTutorQuestion,
        updateConfig,
        selectTopic,
        addDocument,
        removeDocument,
        replaceDocument,
        toggleSaveNote,
        markTopicCompleted,
        recordQuizAttempt,
        appendTutorMessage,
        setPendingTutorQuestion,
        logStudyMinutes,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used inside LearningProvider');
  }
  return ctx;
}
