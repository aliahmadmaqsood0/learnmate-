import type {
  ActivityLogItem,
  QuizAttempt,
  RevisionRecommendation,
  WeeklyStudyPoint,
} from '../types';

export const INITIAL_WEEKLY_STUDY: WeeklyStudyPoint[] = [
  { day: 'Mon', listeningMinutes: 35, quizzesCompleted: 1 },
  { day: 'Tue', listeningMinutes: 48, quizzesCompleted: 1 },
  { day: 'Wed', listeningMinutes: 25, quizzesCompleted: 0 },
  { day: 'Thu', listeningMinutes: 62, quizzesCompleted: 2 },
  { day: 'Fri', listeningMinutes: 44, quizzesCompleted: 1 },
  { day: 'Sat', listeningMinutes: 55, quizzesCompleted: 1 },
  { day: 'Sun', listeningMinutes: 38, quizzesCompleted: 1 },
];

export const INITIAL_QUIZ_ATTEMPTS: QuizAttempt[] = [
  {
    id: 'qa-1',
    subject: 'Object-Oriented Programming',
    topicTitle: 'Classes, Objects, and Encapsulation',
    score: 5,
    total: 6,
    percentage: 83,
    completedAt: 'Yesterday, 6:15 PM',
  },
  {
    id: 'qa-2',
    subject: 'Mathematics',
    topicTitle: 'Derivatives and the Power Rule',
    score: 6,
    total: 6,
    percentage: 100,
    completedAt: '3 days ago',
  },
  {
    id: 'qa-3',
    subject: 'Operating Systems',
    topicTitle: 'Process States and CPU Scheduling',
    score: 4,
    total: 6,
    percentage: 67,
    completedAt: '5 days ago',
  },
];

export const INITIAL_RECOMMENDATIONS: RevisionRecommendation[] = [
  {
    id: 'rec-1',
    topicId: 'topic-os-scheduling',
    topicTitle: 'Process Lifecycle and Round-Robin Scheduling',
    subject: 'Operating Systems',
    reason: 'Last quiz score was 67%. Reviewing context-switch overhead and Waiting Time formulas will raise exam readiness.',
    estimatedMinutes: 8,
    priority: 'High',
  },
  {
    id: 'rec-2',
    topicId: 'topic-oop-inheritance',
    topicTitle: 'Inheritance Hierarchies and Method Overriding',
    subject: 'Object-Oriented Programming',
    reason: 'In progress — listen to the Method Overriding vs. Overloading exam alert before taking the chapter quiz.',
    estimatedMinutes: 10,
    priority: 'Medium',
  },
  {
    id: 'rec-3',
    topicId: 'topic-math-derivatives',
    topicTitle: 'Derivatives and Tangent Slopes',
    subject: 'Mathematics',
    reason: 'Mastered at 100% — quick 4-minute flashcard recap recommended to retain Power Rule fluency.',
    estimatedMinutes: 4,
    priority: 'Review',
  },
];

export const INITIAL_ACTIVITY_LOG: ActivityLogItem[] = [
  {
    id: 'act-1',
    action: 'Listened to Lesson',
    detail: 'Object-Oriented Programming · Classes, Objects, and Encapsulation',
    timestamp: 'Today, 9:20 AM',
    type: 'lesson',
  },
  {
    id: 'act-2',
    action: 'Completed Quiz',
    detail: 'OOP Fundamentals Check — Scored 83% (5/6)',
    timestamp: 'Yesterday, 6:15 PM',
    type: 'quiz',
  },
  {
    id: 'act-3',
    action: 'Saved Study Note',
    detail: 'Method Overriding vs. Method Overloading (Exam Point)',
    timestamp: '2 days ago',
    type: 'note',
  },
  {
    id: 'act-4',
    action: 'Uploaded Document',
    detail: 'CS204_OOP_Lecture_Notes.pdf (42 pages ready)',
    timestamp: '2 days ago',
    type: 'upload',
  },
];
