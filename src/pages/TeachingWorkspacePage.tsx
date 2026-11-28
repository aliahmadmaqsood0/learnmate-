import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, BookOpen, MessageSquare } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { LessonContentArea } from '../components/teaching/LessonContentArea';
import { TutorPanel } from '../components/teaching/TutorPanel';
import { BottomAudioPlayer } from '../components/teaching/BottomAudioPlayer';
import { useAccessibility } from '../context/AccessibilityContext';
import { useLearning } from '../context/LearningContext';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { generateSimulatedTutorReply } from '../utils/tutorEngine';
import type { LessonBlock, TutorStatus } from '../types';

export function TeachingWorkspacePage() {
  const { prefs, announce } = useAccessibility();
  const {
    lessons,
    activeDocument,
    activeTopic,
    config,
    completedTopicIds,
    messagesByTopic,
    pendingTutorQuestion,
    updateConfig,
    selectTopic,
    markTopicCompleted,
    appendTutorMessage,
    setPendingTutorQuestion,
    logStudyMinutes,
  } = useLearning();

  const speech = useSpeechSynthesis();

  const [activeBlockIndex, setActiveBlockIndex] = useState(0);
  const [repeatSection, setRepeatSection] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [tutorStatus, setTutorStatus] = useState<TutorStatus>('idle');
  const [questionInput, setQuestionInput] = useState('');
  const [mobileTab, setMobileTab] = useState<'lesson' | 'tutor'>('lesson');
  const questionInputRef = useRef<HTMLInputElement | null>(null);

  // Filter lesson blocks according to Teaching Configuration preferences
  const visibleBlocks = useMemo(() => {
    const filtered = activeTopic.blocks.filter((block) => {
      if (block.type === 'example' && !config.includeRealLifeExamples) return false;
      if (block.type === 'important-note' && !config.includeExamPoints) return false;
      if (block.type === 'diagram' && !config.includeDiagramExplanations) return false;
      return true;
    });
    return filtered.length > 0 ? filtered : activeTopic.blocks;
  }, [
    activeTopic.blocks,
    config.includeDiagramExplanations,
    config.includeExamPoints,
    config.includeRealLifeExamples,
  ]);

  const safeBlockIndex = Math.min(activeBlockIndex, Math.max(0, visibleBlocks.length - 1));
  const currentBlock = visibleBlocks[safeBlockIndex] ?? visibleBlocks[0];

  // Reset section index & stop speech when topic changes
  useEffect(() => {
    speech.stop();
    setActiveBlockIndex(0);
    setTutorStatus('idle');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTopic.id]);

  // Build spoken text for a lesson block respecting depth and language
  const buildSpokenScript = useCallback(
    (block: LessonBlock): string => {
      const text = block.contentByLevel[config.level];
      const parts: string[] = [`${block.heading}. ${text.en}`];
      if (block.steps && block.steps.length > 0) {
        block.steps.forEach((step, idx) => {
          parts.push(`Step ${idx + 1}: ${step.en}`);
        });
      }
      if (block.type === 'diagram' && block.diagramAudioDescription) {
        parts.push(`Diagram audio description: ${block.diagramAudioDescription.en}`);
      }
      if (config.language === 'ur-roman') {
        parts.push(`Roman Urdu summary: ${text.urRoman}`);
      }
      return parts.join(' ');
    },
    [config.language, config.level]
  );

  const playBlockAtIndex = useCallback(
    (index: number) => {
      const target = visibleBlocks[index];
      if (!target) return;
      setActiveBlockIndex(index);
      setTutorStatus('speaking');
      announce(`Speaking section ${index + 1}: ${target.heading}`, 'polite');

      const script = buildSpokenScript(target);
      speech.speak(script, {
        rate: config.speed,
        volume,
        voiceURI: config.voiceURI || prefs.preferredVoiceURI,
        onEnd: () => {
          logStudyMinutes(1);
          if (repeatSection) {
            playBlockAtIndex(index);
          } else if (config.mode === 'lecture' && index < visibleBlocks.length - 1) {
            playBlockAtIndex(index + 1);
          } else {
            setTutorStatus('idle');
            announce(`Finished reading ${target.heading}`, 'polite');
          }
        },
      });
    },
    [
      announce,
      buildSpokenScript,
      config.mode,
      config.speed,
      config.voiceURI,
      logStudyMinutes,
      prefs.preferredVoiceURI,
      repeatSection,
      speech,
      visibleBlocks,
      volume,
    ]
  );

  const handlePlay = useCallback(() => {
    playBlockAtIndex(safeBlockIndex);
  }, [playBlockAtIndex, safeBlockIndex]);

  const handlePause = useCallback(() => {
    speech.pause();
    setTutorStatus('idle');
    announce('Lesson narration paused', 'polite');
  }, [announce, speech]);

  const handleResume = useCallback(() => {
    speech.resume();
    setTutorStatus('speaking');
    announce('Lesson narration resumed', 'polite');
  }, [announce, speech]);

  const handleInterrupt = useCallback(() => {
    speech.stop();
    setTutorStatus('listening');
    setMobileTab('tutor');
    announce('Tutor interrupted. You can ask a voice or text question now.', 'assertive');
    window.setTimeout(() => {
      questionInputRef.current?.focus();
    }, 60);
  }, [announce, speech]);

  const handleToggleMicrophone = useCallback(() => {
    if (tutorStatus === 'listening') {
      setTutorStatus('idle');
      announce('Microphone listening stopped', 'polite');
    } else {
      speech.stop();
      setTutorStatus('listening');
      announce(
        'Microphone listening active. Select one of the simulated voice prompts or type your question.',
        'assertive'
      );
    }
  }, [announce, speech, tutorStatus]);

  const handleSendQuestion = useCallback(
    (question: string, method: 'voice' | 'text') => {
      speech.stop();
      setQuestionInput('');
      appendTutorMessage(activeTopic.id, {
        sender: 'student',
        text: question,
        inputMethod: method,
      });
      setTutorStatus('thinking');
      announce('LearnMate Tutor is preparing an explanation', 'polite');

      window.setTimeout(() => {
        const reply = generateSimulatedTutorReply({
          question,
          topic: activeTopic,
          activeBlock: currentBlock,
          language: config.language,
          level: config.level,
        });

        appendTutorMessage(activeTopic.id, {
          sender: 'tutor',
          text: reply.english,
          romanUrduText: reply.romanUrdu,
          inputMethod: 'system',
          relatedBlockId: reply.relatedBlockId,
        });

        setTutorStatus('speaking');
        const spokenReply =
          config.language === 'ur-roman'
            ? `${reply.english} ${reply.romanUrdu}`
            : reply.english;

        speech.speak(spokenReply, {
          rate: config.speed,
          volume,
          voiceURI: config.voiceURI || prefs.preferredVoiceURI,
          onEnd: () => setTutorStatus('idle'),
        });
      }, 450);
    },
    [
      activeTopic,
      announce,
      appendTutorMessage,
      config.language,
      config.level,
      config.speed,
      config.voiceURI,
      currentBlock,
      prefs.preferredVoiceURI,
      speech,
      volume,
    ]
  );

  // Pick up any question forwarded from the Important Notes page
  useEffect(() => {
    if (pendingTutorQuestion) {
      const q = pendingTutorQuestion;
      setPendingTutorQuestion(null);
      setMobileTab('tutor');
      handleSendQuestion(q, 'text');
    }
  }, [handleSendQuestion, pendingTutorQuestion, setPendingTutorQuestion]);

  // Workspace keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey) return;
      const key = e.key.toLowerCase();
      if (key === 'p') {
        e.preventDefault();
        if (!speech.isSpeaking) handlePlay();
        else if (speech.isPaused) handleResume();
        else handlePause();
      } else if (key === 'i') {
        e.preventDefault();
        handleInterrupt();
      } else if (key === 'm') {
        e.preventDefault();
        handleToggleMicrophone();
      } else if (e.key === '[') {
        e.preventDefault();
        if (safeBlockIndex > 0) playBlockAtIndex(safeBlockIndex - 1);
      } else if (e.key === ']') {
        e.preventDefault();
        if (safeBlockIndex < visibleBlocks.length - 1) playBlockAtIndex(safeBlockIndex + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleInterrupt,
    handlePause,
    handlePlay,
    handleResume,
    handleToggleMicrophone,
    playBlockAtIndex,
    safeBlockIndex,
    speech.isPaused,
    speech.isSpeaking,
    visibleBlocks.length,
  ]);

  const topicIndex = lessons.findIndex((l) => l.id === activeTopic.id);
  const topicMessages = messagesByTopic[activeTopic.id] ?? [
    {
      id: `init-${activeTopic.id}`,
      sender: 'tutor' as const,
      text: `Ready to teach "${activeTopic.title}" in ${
        config.mode === 'interactive' ? 'Interactive' : 'Lecture'
      } mode. Press Play below or ask a question anytime.`,
      romanUrduText: `"${activeTopic.title}" parhane ke liye tayyar hoon. Neeche Play button dabayein ya apna sawal poochiye.`,
      timestamp: 'Now',
      inputMethod: 'system' as const,
    },
  ];

  const handleSpeakSingle = (text: string) => {
    setTutorStatus('speaking');
    speech.speak(text, {
      rate: config.speed,
      volume,
      voiceURI: config.voiceURI || prefs.preferredVoiceURI,
      onEnd: () => setTutorStatus('idle'),
    });
  };

  return (
    <DashboardLayout pageTitle="AI Teaching Studio" breadcrumb={activeTopic.subject}>
      <div className="flex min-h-[calc(100vh-4rem)] flex-col">
        {/* Top Context Strip: Topic Switcher + Mode Info + Configure Link */}
        <div className="border-b border-[var(--lm-border)] bg-[var(--lm-bg-surface)] px-4 py-3 sm:px-6">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="workspace-topic-select" className="text-xs font-semibold text-[var(--lm-text-muted)]">
                Active Topic:
              </label>
              <select
                id="workspace-topic-select"
                value={activeTopic.id}
                onChange={(e) => {
                  selectTopic(e.target.value);
                  announce('Switched active study topic', 'polite');
                }}
                className="min-h-[38px] max-w-[280px] sm:max-w-sm rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-3 text-sm font-medium text-[var(--lm-text-primary)]"
              >
                {lessons.map((lesson) => (
                  <option key={lesson.id} value={lesson.id}>
                    {lesson.subject}: {lesson.title}
                  </option>
                ))}
              </select>
              <span className="hidden md:inline text-xs text-[var(--lm-text-muted)]">
                Mode: <strong className="text-[var(--lm-text-primary)] capitalize">{config.mode}</strong> · Shortcuts: Alt+P Play/Pause · Alt+I Interrupt · Alt+M Mic
              </span>
            </div>

            <Link
              to="/configure"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--lm-text-primary)] hover:border-[var(--lm-accent)] transition-colors whitespace-nowrap"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Configure Session</span>
            </Link>
          </div>
        </div>

        {/* Mobile / Tablet View Switcher (Reorganizes workspace cleanly on smaller screens) */}
        <div className="border-b border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] px-4 py-2.5 lg:hidden">
          <div
            role="tablist"
            aria-label="Teaching workspace view"
            className="grid grid-cols-2 gap-1 rounded-xl bg-[var(--lm-bg-subtle)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'lesson'}
              onClick={() => setMobileTab('lesson')}
              className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors ${
                mobileTab === 'lesson'
                  ? 'bg-[var(--lm-bg-surface)] text-[var(--lm-text-primary)] shadow-xs'
                  : 'text-[var(--lm-text-secondary)]'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Lesson Reader</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'tutor'}
              onClick={() => setMobileTab('tutor')}
              className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors ${
                mobileTab === 'tutor'
                  ? 'bg-[var(--lm-bg-surface)] text-[var(--lm-text-primary)] shadow-xs'
                  : 'text-[var(--lm-text-secondary)]'
              }`}
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>LearnMate Tutor</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Workspace Stage */}
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
          {/* Left / Main Lesson Area */}
          <div
            className={`lg:col-span-7 xl:col-span-8 ${
              mobileTab === 'lesson' ? 'block' : 'hidden lg:block'
            }`}
          >
            <LessonContentArea
              document={activeDocument}
              topic={activeTopic}
              visibleBlocks={visibleBlocks}
              activeBlockIndex={safeBlockIndex}
              isSpeaking={speech.isSpeaking && !speech.isPaused}
              config={config}
              isCompleted={completedTopicIds.includes(activeTopic.id)}
              hasPrevTopic={topicIndex > 0}
              hasNextTopic={topicIndex < lessons.length - 1}
              onSelectBlock={(idx, autoPlay) => {
                setActiveBlockIndex(idx);
                if (autoPlay) playBlockAtIndex(idx);
              }}
              onReadDiagram={(text) => handleSpeakSingle(text)}
              onChangeLevel={(level) => {
                updateConfig({ level });
                announce(`Explanation level set to ${level}`, 'polite');
              }}
              onChangeLanguage={(language) => {
                updateConfig({ language });
                announce(
                  language === 'ur-roman'
                    ? 'Showing English with Roman Urdu explanations'
                    : 'Showing English explanations',
                  'polite'
                );
              }}
              onPrevTopic={() => {
                if (topicIndex > 0) selectTopic(lessons[topicIndex - 1].id);
              }}
              onNextTopic={() => {
                if (topicIndex < lessons.length - 1) selectTopic(lessons[topicIndex + 1].id);
              }}
              onMarkCompleted={() => {
                markTopicCompleted(activeTopic.id);
                announce(`Marked ${activeTopic.title} as completed`, 'polite');
              }}
            />
          </div>

          {/* Right LearnMate Tutor Panel */}
          <div
            className={`lg:col-span-5 xl:col-span-4 ${
              mobileTab === 'tutor' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="lg:sticky lg:top-20">
              <TutorPanel
                status={tutorStatus}
                messages={topicMessages}
                suggestedPrompts={activeTopic.suggestedVoicePrompts}
                language={config.language}
                questionInput={questionInput}
                onQuestionInputChange={setQuestionInput}
                onSendQuestion={handleSendQuestion}
                onToggleMicrophone={handleToggleMicrophone}
                onInterrupt={handleInterrupt}
                onSpeakMessage={handleSpeakSingle}
                inputRef={questionInputRef}
              />
            </div>
          </div>
        </div>

        {/* Docked Bottom Audio Player */}
        <BottomAudioPlayer
          currentSectionLabel={currentBlock.heading}
          sectionIndex={safeBlockIndex}
          totalSections={visibleBlocks.length}
          isSpeaking={speech.isSpeaking}
          isPaused={speech.isPaused}
          repeatSection={repeatSection}
          progressPercent={speech.progressPercent}
          durationSeconds={currentBlock.durationSeconds}
          playbackSpeed={config.speed}
          volume={volume}
          speechStatusNote={speech.statusMessage}
          onPlay={handlePlay}
          onPause={handlePause}
          onResume={handleResume}
          onRepeatToggle={() => {
            setRepeatSection((v) => {
              const next = !v;
              announce(next ? 'Section repeat enabled' : 'Section repeat disabled', 'polite');
              return next;
            });
          }}
          onReplaySection={() => playBlockAtIndex(safeBlockIndex)}
          onPrevSection={() => {
            if (safeBlockIndex > 0) playBlockAtIndex(safeBlockIndex - 1);
          }}
          onNextSection={() => {
            if (safeBlockIndex < visibleBlocks.length - 1) playBlockAtIndex(safeBlockIndex + 1);
          }}
          onSpeedChange={(speed) => {
            updateConfig({ speed });
            announce(`Playback speed set to ${speed}x`, 'polite');
          }}
          onVolumeChange={(vol) => setVolume(vol)}
        />
      </div>
    </DashboardLayout>
  );
}
