import type {
  ExplanationLevel,
  LessonBlock,
  LessonTopic,
  TeachingLanguage,
} from '../types';

/**
 * Simulated Tutor Response Engine & FastAPI-ready Service Adapter.
 * Swap `generateTutorReply` with a fetch('/api/tutor/ask') call when connecting
 * the future Python/FastAPI backend without altering UI components.
 */

export interface TutorAskPayload {
  question: string;
  topic: LessonTopic;
  activeBlock: LessonBlock;
  language: TeachingLanguage;
  level: ExplanationLevel;
}

export interface TutorReplyResult {
  english: string;
  romanUrdu: string;
  relatedBlockId: string;
}

export function generateSimulatedTutorReply(payload: TutorAskPayload): TutorReplyResult {
  const { question, topic, activeBlock, level } = payload;
  const q = question.toLowerCase();

  // Check for Roman Urdu request
  if (q.includes('urdu') || q.includes('roman') || q.includes('asan') || q.includes('simple')) {
    const simpleContent = activeBlock.contentByLevel.simple;
    return {
      english: `Sure! Here is a clear breakdown of "${activeBlock.heading}": ${simpleContent.en}`,
      romanUrdu: `Bilkul! "${activeBlock.heading}" ka aasan khulasa yeh hai: ${simpleContent.urRoman}`,
      relatedBlockId: activeBlock.id,
    };
  }

  // Check for real-life example request
  if (q.includes('example') || q.includes('misaal') || q.includes('analogy') || q.includes('real')) {
    const exampleBlock = topic.blocks.find((b) => b.type === 'example') ?? activeBlock;
    const text = exampleBlock.contentByLevel[level];
    return {
      english: `Here is a relatable real-life example for ${topic.title}: ${text.en}`,
      romanUrdu: `${topic.title} ki aasan zindagi ki misaal yeh hai: ${text.urRoman}`,
      relatedBlockId: exampleBlock.id,
    };
  }

  // Check for exam points request
  if (q.includes('exam') || q.includes('important') || q.includes('viva') || q.includes('test')) {
    const noteBlock = topic.blocks.find((b) => b.type === 'important-note') ?? activeBlock;
    const text = noteBlock.contentByLevel[level];
    return {
      english: `Key exam takeaway for ${topic.title}: ${text.en}`,
      romanUrdu: `Exam ke liye sab se ahem baat: ${text.urRoman}`,
      relatedBlockId: noteBlock.id,
    };
  }

  // Check for diagram / visual description request
  if (q.includes('diagram') || q.includes('visual') || q.includes('chart') || q.includes('describe')) {
    const diagBlock = topic.blocks.find((b) => b.type === 'diagram');
    if (diagBlock?.diagramAudioDescription) {
      return {
        english: `Let me walk you through the diagram verbally: ${diagBlock.diagramAudioDescription.en}`,
        romanUrdu: `Main aapko diagram lafzon mein samjhata hoon: ${diagBlock.diagramAudioDescription.urRoman}`,
        relatedBlockId: diagBlock.id,
      };
    }
  }

  // Topic-specific keyword matching
  if (q.includes('overrid') || q.includes('overload')) {
    return {
      english:
        'Method Overriding happens between a parent and child class using the exact same method name and parameters (runtime polymorphism). Method Overloading happens inside one class using the same name with different parameter counts or types (compile-time polymorphism).',
      romanUrdu:
        'Method Overriding parent aur child class ke darmiyan bilkul same naam aur parameters ke sath hoti hai (runtime polymorphism). Method Overloading ek hi class ke andar mukhtalif parameters ke sath hoti hai (compile-time polymorphism).',
      relatedBlockId: activeBlock.id,
    };
  }

  if (q.includes('private') || q.includes('encapsul') || q.includes('setter')) {
    return {
      english:
        'Private attributes prevent outside code from accidentally storing invalid data (such as a negative GPA). Public setter methods act like a checkpoint that validates new values before updating the object.',
      romanUrdu:
        'Private attributes bahar ke code ko ghalat data (jaise negative GPA) save karne se rokte hain. Public setter methods ek checkpoint ki tarah pehle value check karte hain phir update karte hain.',
      relatedBlockId: activeBlock.id,
    };
  }

  if (q.includes('quantum') || q.includes('round') || q.includes('waiting')) {
    return {
      english:
        'In Round-Robin scheduling, if the time quantum is too small, the OS spends too much time context switching between processes (high overhead). Waiting Time is always calculated as Turnaround Time minus Burst Time.',
      romanUrdu:
        'Round-Robin mein agar time quantum bahut chhota ho, toh OS ka zyada waqt context switching mein zaya ho jata hai. Waiting Time hamesha Turnaround Time minus Burst Time se nikala jata hai.',
      relatedBlockId: activeBlock.id,
    };
  }

  if (q.includes('constant') || q.includes('power') || q.includes('secant') || q.includes('tangent')) {
    return {
      english:
        'A constant never changes its value, so its rate of change (derivative) is always 0. A secant line crosses two points on a curve (average rate), whereas a tangent line touches one exact point (instantaneous derivative).',
      romanUrdu:
        'Constant kabhi tabdeel nahi hota, is liye us ka derivative hamesha 0 hota hai. Secant line curve ko do nuqton par kaat-ti hai (average rate), jabke tangent line sirf ek nuqte ko chhooti hai (instantaneous rate).',
      relatedBlockId: activeBlock.id,
    };
  }

  // Grounded default response using current block at selected depth
  const blockText = activeBlock.contentByLevel[level];
  return {
    english: `Great question about "${activeBlock.heading}". Based on ${activeBlock.sourcePage}: ${blockText.en} Would you like a real-life example or an exam tip on this concept?`,
    romanUrdu: `"${activeBlock.heading}" ke baray mein acha sawal hai. ${activeBlock.sourcePage} ke mutabiq: ${blockText.urRoman} Kya aap is ki real-life misaal ya exam point sunna chahenge?`,
    relatedBlockId: activeBlock.id,
  };
}

export function formatCurrentTime(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
