import type { StudyDocument } from '../types';

export const INITIAL_DOCUMENTS: StudyDocument[] = [
  {
    id: 'doc-oop-101',
    title: 'Object-Oriented Programming Fundamentals',
    subject: 'Computer Science',
    fileName: 'CS204_OOP_Lecture_Notes.pdf',
    fileType: 'PDF',
    fileSizeLabel: '3.4 MB',
    pageCount: 42,
    uploadedAt: '2 days ago',
    status: 'ready',
    progressPercent: 68,
    summary:
      'Covers core object-oriented design principles including classes, objects, encapsulation, inheritance hierarchies, and method overriding with Java and Python code examples.',
    chapters: [
      {
        id: 'ch-oop-1',
        number: 1,
        title: 'Classes and Objects',
        topicIds: ['topic-oop-classes'],
        estimatedMinutes: 14,
      },
      {
        id: 'ch-oop-2',
        number: 2,
        title: 'Inheritance and Polymorphism',
        topicIds: ['topic-oop-inheritance'],
        estimatedMinutes: 18,
      },
    ],
  },
  {
    id: 'doc-os-202',
    title: 'Operating Systems: Process Management',
    subject: 'Operating Systems',
    fileName: 'OS_Chapter3_Process_Scheduling.pptx',
    fileType: 'PPTX',
    fileSizeLabel: '5.1 MB',
    pageCount: 36,
    uploadedAt: '4 days ago',
    status: 'ready',
    progressPercent: 45,
    summary:
      'Explains how an operating system manages program execution, transitions processes between states, handles context switching, and schedules CPU time fairly.',
    chapters: [
      {
        id: 'ch-os-1',
        number: 3,
        title: 'Process States and CPU Scheduling',
        topicIds: ['topic-os-scheduling'],
        estimatedMinutes: 16,
      },
    ],
  },
  {
    id: 'doc-math-301',
    title: 'Calculus I: Derivatives and Rates of Change',
    subject: 'Mathematics',
    fileName: 'MATH110_Derivatives_Handout.docx',
    fileType: 'DOCX',
    fileSizeLabel: '1.8 MB',
    pageCount: 24,
    uploadedAt: '1 week ago',
    status: 'ready',
    progressPercent: 82,
    summary:
      'Introduces limits, the formal definition of the derivative, power and chain rules, tangent line slopes, and practical physics applications.',
    chapters: [
      {
        id: 'ch-math-1',
        number: 4,
        title: 'Understanding Derivatives Step by Step',
        topicIds: ['topic-math-derivatives'],
        estimatedMinutes: 15,
      },
    ],
  },
];
