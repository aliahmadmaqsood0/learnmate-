import { useState } from 'react';
import { Volume2, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import type { BilingualText, DiagramId, TeachingLanguage } from '../../types';

interface ConceptDiagramProps {
  diagramId: DiagramId;
  altText: string;
  audioDescription?: BilingualText;
  language: TeachingLanguage;
  onReadAloud: (text: string) => void;
}

interface NodeDetail {
  id: string;
  label: string;
  summaryEn: string;
  summaryUr: string;
}

const DIAGRAM_NODES: Record<DiagramId, NodeDetail[]> = {
  'oop-classes-objects': [
    {
      id: 'class',
      label: 'Student Class (Blueprint)',
      summaryEn: 'Defines shared fields (name, __gpa) and methods (update_gpa, get_gpa) once.',
      summaryUr: 'Ek dafa shared fields (name, __gpa) aur methods (update_gpa, get_gpa) define karta hai.',
    },
    {
      id: 'obj1',
      label: 'Object 1: Ayesha',
      summaryEn: 'Independent instance in heap memory storing name = "Ayesha" and gpa = 3.8.',
      summaryUr: 'Memory mein alag object jis mein name = "Ayesha" aur gpa = 3.8 store hai.',
    },
    {
      id: 'obj2',
      label: 'Object 2: Bilal',
      summaryEn: 'Second independent instance storing name = "Bilal" and gpa = 3.5 without affecting Ayesha.',
      summaryUr: 'Doosra alag object jis mein name = "Bilal" aur gpa = 3.5 store hai; is se Ayesha ke data par asar nahi parta.',
    },
  ],
  'oop-inheritance': [
    {
      id: 'person',
      label: 'Parent: Person',
      summaryEn: 'Superclass holding common identity fields (name, email) and base method describeRole().',
      summaryUr: 'Parent class jis mein common fields (name, email) aur base method describeRole() hain.',
    },
    {
      id: 'student',
      label: 'Child: Student',
      summaryEn: 'Inherits name & email from Person, adds gpa, and overrides describeRole() for learners.',
      summaryUr: 'Person se name aur email inherit karta hai, gpa add karta hai, aur describeRole() ko override karta hai.',
    },
    {
      id: 'professor',
      label: 'Child: Professor',
      summaryEn: 'Inherits name & email from Person, adds department, and overrides describeRole() for faculty.',
      summaryUr: 'Person se name aur email inherit karta hai, department add karta hai, aur faculty ke liye describeRole() override karta hai.',
    },
  ],
  'os-process-lifecycle': [
    {
      id: 'new',
      label: '1. New',
      summaryEn: 'Program is created and requesting admission into main memory.',
      summaryUr: 'Program naya create hua hai aur main memory mein dakhil hone ka intezar kar raha hai.',
    },
    {
      id: 'ready',
      label: '2. Ready',
      summaryEn: 'Loaded in memory and waiting in the Ready queue for CPU dispatch.',
      summaryUr: 'Memory mein load ho chuka hai aur CPU ki baari ke liye Ready queue mein khara hai.',
    },
    {
      id: 'running',
      label: '3. Running',
      summaryEn: 'Actively executing instructions on a CPU core during its time quantum.',
      summaryUr: 'Is waqt CPU core par apne time quantum ke dauran instructions chala raha hai.',
    },
    {
      id: 'waiting',
      label: '4. Waiting',
      summaryEn: 'Paused while awaiting disk, network, or keyboard I/O completion.',
      summaryUr: 'Disk, network, ya keyboard I/O mukammal hone ke intezar mein ruka hua hai.',
    },
    {
      id: 'terminated',
      label: '5. Terminated',
      summaryEn: 'Execution finished; operating system reclaims memory and PCB resources.',
      summaryUr: 'Kaam mukammal ho gaya; OS is ki memory aur resources wapas le leta hai.',
    },
  ],
  'math-derivative-tangent': [
    {
      id: 'x0',
      label: 'Point x = 0 (Slope 0)',
      summaryEn: 'At (0, 0), f′(0) = 2(0) = 0. The tangent line is completely horizontal at the curve minimum.',
      summaryUr: '(0, 0) par f′(0) = 0 hai. Tangent line bilkul seedhi (horizontal) hai.',
    },
    {
      id: 'x1',
      label: 'Point x = 1 (Slope 2)',
      summaryEn: 'At (1, 1), f′(1) = 2(1) = 2. For every 1 unit right, the tangent climbs 2 units upward.',
      summaryUr: '(1, 1) par f′(1) = 2 hai. Har 1 unit aage jane par tangent 2 units upar charhta hai.',
    },
    {
      id: 'x2',
      label: 'Point x = 2 (Slope 4)',
      summaryEn: 'At (2, 4), f′(2) = 2(2) = 4. The curve is noticeably steeper with slope 4.',
      summaryUr: '(2, 4) par f′(2) = 4 hai. Curve ki dhalwan mazeed tez ho kar 4 ban jati hai.',
    },
  ],
};

export function ConceptDiagram({
  diagramId,
  altText,
  audioDescription,
  language,
  onReadAloud,
}: ConceptDiagramProps) {
  const nodes = DIAGRAM_NODES[diagramId];
  const [selectedId, setSelectedId] = useState<string>(nodes[0].id);
  const [showTextDescription, setShowTextDescription] = useState(false);

  const selectedNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  const handleReadDiagram = () => {
    const desc =
      language === 'ur-roman' && audioDescription
        ? `${audioDescription.en} Roman Urdu summary: ${audioDescription.urRoman}`
        : audioDescription?.en ?? altText;
    onReadAloud(desc);
  };

  return (
    <div className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--lm-text-muted)]">
          Interactive Accessible Diagram · Select a node to inspect
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowTextDescription((v) => !v)}
            aria-expanded={showTextDescription}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-sage-soft)] transition-colors whitespace-nowrap"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Text description</span>
            {showTextDescription ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handleReadDiagram}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--lm-accent)] px-3 py-1.5 text-xs font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] transition-colors whitespace-nowrap"
          >
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Read diagram aloud</span>
          </button>
        </div>
      </div>

      {/* Interactive SVG Stage */}
      <div className="overflow-x-auto rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] p-3">
        {diagramId === 'oop-classes-objects' && (
          <svg
            viewBox="0 0 640 220"
            role="img"
            aria-label={altText}
            className="mx-auto h-auto w-full max-w-[640px]"
          >
            <defs>
              <marker id="arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--lm-accent)" />
              </marker>
            </defs>
            {/* Class Box */}
            <rect
              x="24"
              y="36"
              width="210"
              height="148"
              rx="12"
              fill={selectedId === 'class' ? 'var(--lm-bg-sage)' : 'var(--lm-bg-surface)'}
              stroke={selectedId === 'class' ? 'var(--lm-accent)' : 'var(--lm-border-strong)'}
              strokeWidth={selectedId === 'class' ? 2.5 : 1.5}
              className="cursor-pointer"
              onClick={() => setSelectedId('class')}
            />
            <text x="40" y="64" fill="var(--lm-accent-text)" fontSize="13" fontWeight="700">CLASS: Student</text>
            <line x1="24" y1="78" x2="234" y2="78" stroke="var(--lm-border)" />
            <text x="40" y="102" fill="var(--lm-text-primary)" fontSize="12">- name: string</text>
            <text x="40" y="122" fill="var(--lm-text-primary)" fontSize="12">- __gpa: float</text>
            <line x1="24" y1="136" x2="234" y2="136" stroke="var(--lm-border)" />
            <text x="40" y="158" fill="var(--lm-text-secondary)" fontSize="12">+ update_gpa()</text>
            <text x="40" y="175" fill="var(--lm-text-secondary)" fontSize="12">+ get_gpa()</text>

            {/* Instantiation Arrows */}
            <path d="M 236 86 C 295 86, 305 64, 365 64" fill="none" stroke="var(--lm-accent)" strokeWidth="2" markerEnd="url(#arrow-teal)" />
            <path d="M 236 136 C 295 136, 305 162, 365 162" fill="none" stroke="var(--lm-accent)" strokeWidth="2" markerEnd="url(#arrow-teal)" />
            <text x="255" y="114" fill="var(--lm-text-muted)" fontSize="11" fontWeight="600">instantiates</text>

            {/* Object 1 */}
            <rect
              x="374"
              y="24"
              width="240"
              height="78"
              rx="12"
              fill={selectedId === 'obj1' ? 'var(--lm-bg-sage)' : 'var(--lm-bg-surface)'}
              stroke={selectedId === 'obj1' ? 'var(--lm-accent)' : 'var(--lm-border-strong)'}
              strokeWidth={selectedId === 'obj1' ? 2.5 : 1.5}
              className="cursor-pointer"
              onClick={() => setSelectedId('obj1')}
            />
            <text x="392" y="50" fill="var(--lm-text-primary)" fontSize="13" fontWeight="700">Object 1: student_a</text>
            <text x="392" y="72" fill="var(--lm-text-secondary)" fontSize="12">name = "Ayesha" · gpa = 3.8</text>
            <text x="392" y="90" fill="var(--lm-text-muted)" fontSize="11">Independent heap memory slot</text>

            {/* Object 2 */}
            <rect
              x="374"
              y="122"
              width="240"
              height="78"
              rx="12"
              fill={selectedId === 'obj2' ? 'var(--lm-bg-sage)' : 'var(--lm-bg-surface)'}
              stroke={selectedId === 'obj2' ? 'var(--lm-accent)' : 'var(--lm-border-strong)'}
              strokeWidth={selectedId === 'obj2' ? 2.5 : 1.5}
              className="cursor-pointer"
              onClick={() => setSelectedId('obj2')}
            />
            <text x="392" y="148" fill="var(--lm-text-primary)" fontSize="13" fontWeight="700">Object 2: student_b</text>
            <text x="392" y="170" fill="var(--lm-text-secondary)" fontSize="12">name = "Bilal" · gpa = 3.5</text>
            <text x="392" y="188" fill="var(--lm-text-muted)" fontSize="11">Independent heap memory slot</text>
          </svg>
        )}

        {diagramId === 'oop-inheritance' && (
          <svg
            viewBox="0 0 640 230"
            role="img"
            aria-label={altText}
            className="mx-auto h-auto w-full max-w-[640px]"
          >
            {/* Parent Box */}
            <rect
              x="200"
              y="16"
              width="240"
              height="76"
              rx="12"
              fill={selectedId === 'person' ? 'var(--lm-bg-sage)' : 'var(--lm-bg-surface)'}
              stroke={selectedId === 'person' ? 'var(--lm-accent)' : 'var(--lm-border-strong)'}
              strokeWidth={selectedId === 'person' ? 2.5 : 1.5}
              className="cursor-pointer"
              onClick={() => setSelectedId('person')}
            />
            <text x="220" y="42" fill="var(--lm-accent-text)" fontSize="13" fontWeight="700">Parent Class: Person</text>
            <text x="220" y="64" fill="var(--lm-text-primary)" fontSize="12">name, email · describeRole()</text>
            <text x="220" y="81" fill="var(--lm-text-muted)" fontSize="11">Shared base behavior</text>

            {/* Lines up to parent */}
            <path d="M 165 136 L 165 112 L 475 112 L 475 136" fill="none" stroke="var(--lm-accent)" strokeWidth="2" />
            <line x1="320" y1="112" x2="320" y2="94" stroke="var(--lm-accent)" strokeWidth="2" />
            <polygon points="320,92 312,104 328,104" fill="var(--lm-bg-surface)" stroke="var(--lm-accent)" strokeWidth="2" />

            {/* Child 1: Student */}
            <rect
              x="44"
              y="136"
              width="242"
              height="78"
              rx="12"
              fill={selectedId === 'student' ? 'var(--lm-bg-sage)' : 'var(--lm-bg-surface)'}
              stroke={selectedId === 'student' ? 'var(--lm-accent)' : 'var(--lm-border-strong)'}
              strokeWidth={selectedId === 'student' ? 2.5 : 1.5}
              className="cursor-pointer"
              onClick={() => setSelectedId('student')}
            />
            <text x="64" y="162" fill="var(--lm-text-primary)" fontSize="13" fontWeight="700">Child: Student (is-a Person)</text>
            <text x="64" y="184" fill="var(--lm-text-secondary)" fontSize="12">+ gpa · enrollCourse()</text>
            <text x="64" y="202" fill="var(--lm-accent-text)" fontSize="11">Overrides describeRole()</text>

            {/* Child 2: Professor */}
            <rect
              x="354"
              y="136"
              width="242"
              height="78"
              rx="12"
              fill={selectedId === 'professor' ? 'var(--lm-bg-sage)' : 'var(--lm-bg-surface)'}
              stroke={selectedId === 'professor' ? 'var(--lm-accent)' : 'var(--lm-border-strong)'}
              strokeWidth={selectedId === 'professor' ? 2.5 : 1.5}
              className="cursor-pointer"
              onClick={() => setSelectedId('professor')}
            />
            <text x="374" y="162" fill="var(--lm-text-primary)" fontSize="13" fontWeight="700">Child: Professor (is-a Person)</text>
            <text x="374" y="184" fill="var(--lm-text-secondary)" fontSize="12">+ department · gradeWork()</text>
            <text x="374" y="202" fill="var(--lm-accent-text)" fontSize="11">Overrides describeRole()</text>
          </svg>
        )}

        {diagramId === 'os-process-lifecycle' && (
          <svg
            viewBox="0 0 660 220"
            role="img"
            aria-label={altText}
            className="mx-auto h-auto w-full max-w-[660px]"
          >
            <defs>
              <marker id="arrow-os" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--lm-accent)" />
              </marker>
            </defs>
            {/* New */}
            <rect
              x="16"
              y="60"
              width="98"
              height="52"
              rx="12"
              fill={selectedId === 'new' ? 'var(--lm-bg-sage)' : 'var(--lm-bg-surface)'}
              stroke={selectedId === 'new' ? 'var(--lm-accent)' : 'var(--lm-border-strong)'}
              strokeWidth={selectedId === 'new' ? 2.5 : 1.5}
              className="cursor-pointer"
              onClick={() => setSelectedId('new')}
            />
            <text x="65" y="91" textAnchor="middle" fill="var(--lm-text-primary)" fontSize="13" fontWeight="700">New</text>

            {/* Ready */}
            <rect
              x="166"
              y="60"
              width="112"
              height="52"
              rx="12"
              fill={selectedId === 'ready' ? 'var(--lm-bg-sage)' : 'var(--lm-bg-surface)'}
              stroke={selectedId === 'ready' ? 'var(--lm-accent)' : 'var(--lm-border-strong)'}
              strokeWidth={selectedId === 'ready' ? 2.5 : 1.5}
              className="cursor-pointer"
              onClick={() => setSelectedId('ready')}
            />
            <text x="222" y="91" textAnchor="middle" fill="var(--lm-text-primary)" fontSize="13" fontWeight="700">Ready</text>

            {/* Running */}
            <rect
              x="348"
              y="60"
              width="118"
              height="52"
              rx="12"
              fill={selectedId === 'running' ? 'var(--lm-bg-sage)' : 'var(--lm-bg-surface)'}
              stroke={selectedId === 'running' ? 'var(--lm-accent)' : 'var(--lm-border-strong)'}
              strokeWidth={selectedId === 'running' ? 2.5 : 1.5}
              className="cursor-pointer"
              onClick={() => setSelectedId('running')}
            />
            <text x="407" y="91" textAnchor="middle" fill="var(--lm-accent-text)" fontSize="13" fontWeight="700">Running</text>

            {/* Terminated */}
            <rect
              x="530"
              y="60"
              width="114"
              height="52"
              rx="12"
              fill={selectedId === 'terminated' ? 'var(--lm-bg-sage)' : 'var(--lm-bg-surface)'}
              stroke={selectedId === 'terminated' ? 'var(--lm-accent)' : 'var(--lm-border-strong)'}
              strokeWidth={selectedId === 'terminated' ? 2.5 : 1.5}
              className="cursor-pointer"
              onClick={() => setSelectedId('terminated')}
            />
            <text x="587" y="91" textAnchor="middle" fill="var(--lm-text-primary)" fontSize="13" fontWeight="700">Terminated</text>

            {/* Waiting */}
            <rect
              x="252"
              y="152"
              width="136"
              height="52"
              rx="12"
              fill={selectedId === 'waiting' ? 'var(--lm-bg-sage)' : 'var(--lm-bg-surface)'}
              stroke={selectedId === 'waiting' ? 'var(--lm-accent)' : 'var(--lm-border-strong)'}
              strokeWidth={selectedId === 'waiting' ? 2.5 : 1.5}
              className="cursor-pointer"
              onClick={() => setSelectedId('waiting')}
            />
            <text x="320" y="183" textAnchor="middle" fill="var(--lm-text-primary)" fontSize="13" fontWeight="700">Waiting (I/O)</text>

            {/* Arrows */}
            <line x1="114" y1="86" x2="160" y2="86" stroke="var(--lm-accent)" strokeWidth="2" markerEnd="url(#arrow-os)" />
            <text x="137" y="76" textAnchor="middle" fill="var(--lm-text-muted)" fontSize="10">admit</text>

            <line x1="278" y1="86" x2="342" y2="86" stroke="var(--lm-accent)" strokeWidth="2" markerEnd="url(#arrow-os)" />
            <text x="310" y="76" textAnchor="middle" fill="var(--lm-text-muted)" fontSize="10">dispatch</text>

            <path d="M 380 58 C 350 22, 265 22, 236 56" fill="none" stroke="var(--lm-accent)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#arrow-os)" />
            <text x="310" y="26" textAnchor="middle" fill="var(--lm-text-muted)" fontSize="10">time quantum interrupt</text>

            <line x1="466" y1="86" x2="524" y2="86" stroke="var(--lm-accent)" strokeWidth="2" markerEnd="url(#arrow-os)" />
            <text x="496" y="76" textAnchor="middle" fill="var(--lm-text-muted)" fontSize="10">exit</text>

            <path d="M 407 112 L 407 178 L 392 178" fill="none" stroke="var(--lm-accent)" strokeWidth="2" markerEnd="url(#arrow-os)" />
            <text x="456" y="152" textAnchor="middle" fill="var(--lm-text-muted)" fontSize="10">I/O request</text>

            <path d="M 252 178 L 222 178 L 222 118" fill="none" stroke="var(--lm-accent)" strokeWidth="2" markerEnd="url(#arrow-os)" />
            <text x="166" y="152" textAnchor="middle" fill="var(--lm-text-muted)" fontSize="10">I/O done</text>
          </svg>
        )}

        {diagramId === 'math-derivative-tangent' && (
          <svg
            viewBox="0 0 600 230"
            role="img"
            aria-label={altText}
            className="mx-auto h-auto w-full max-w-[600px]"
          >
            {/* Axes */}
            <line x1="80" y1="192" x2="540" y2="192" stroke="var(--lm-border-strong)" strokeWidth="1.5" />
            <line x1="160" y1="24" x2="160" y2="205" stroke="var(--lm-border-strong)" strokeWidth="1.5" />
            <text x="530" y="210" fill="var(--lm-text-muted)" fontSize="12">x</text>
            <text x="142" y="34" fill="var(--lm-text-muted)" fontSize="12">y = x²</text>

            {/* Parabola path */}
            <path
              d="M 100 156 Q 160 228, 220 156 T 340 48 T 420 20"
              fill="none"
              stroke="var(--lm-text-primary)"
              strokeWidth="2.4"
            />

            {/* Tangent Line based on selected point */}
            {selectedId === 'x0' && (
              <line x1="100" y1="192" x2="220" y2="192" stroke="var(--lm-accent)" strokeWidth="2.5" strokeDasharray="6 3" />
            )}
            {selectedId === 'x1' && (
              <line x1="160" y1="192" x2="320" y2="108" stroke="var(--lm-accent)" strokeWidth="2.5" strokeDasharray="6 3" />
            )}
            {selectedId === 'x2' && (
              <line x1="275" y1="145" x2="405" y2="18" stroke="var(--lm-accent)" strokeWidth="2.5" strokeDasharray="6 3" />
            )}

            {/* Selectable Points */}
            <g className="cursor-pointer" onClick={() => setSelectedId('x0')}>
              <circle cx="160" cy="192" r={selectedId === 'x0' ? 9 : 6} fill={selectedId === 'x0' ? 'var(--lm-accent)' : 'var(--lm-bg-surface)'} stroke="var(--lm-accent)" strokeWidth="2.5" />
              <text x="160" y="214" textAnchor="middle" fill="var(--lm-text-primary)" fontSize="11" fontWeight="600">x=0 (m=0)</text>
            </g>

            <g className="cursor-pointer" onClick={() => setSelectedId('x1')}>
              <circle cx="242" cy="148" r={selectedId === 'x1' ? 9 : 6} fill={selectedId === 'x1' ? 'var(--lm-accent)' : 'var(--lm-bg-surface)'} stroke="var(--lm-accent)" strokeWidth="2.5" />
              <text x="278" y="164" fill="var(--lm-text-primary)" fontSize="11" fontWeight="600">x=1 (m=2)</text>
            </g>

            <g className="cursor-pointer" onClick={() => setSelectedId('x2')}>
              <circle cx="340" cy="80" r={selectedId === 'x2' ? 9 : 6} fill={selectedId === 'x2' ? 'var(--lm-accent)' : 'var(--lm-bg-surface)'} stroke="var(--lm-accent)" strokeWidth="2.5" />
              <text x="360" y="84" fill="var(--lm-text-primary)" fontSize="11" fontWeight="600">x=2 (m=4)</text>
            </g>
          </svg>
        )}
      </div>

      {/* Keyboard-accessible node buttons */}
      <div
        role="group"
        aria-label="Inspect diagram elements"
        className="mt-3 flex flex-wrap gap-2"
      >
        {nodes.map((node) => {
          const active = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={active}
              className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage)] text-[var(--lm-text-primary)] font-semibold'
                  : 'border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] text-[var(--lm-text-secondary)] hover:bg-[var(--lm-bg-sage-soft)]'
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      {/* Live node inspector */}
      <div
        className="mt-3 rounded-xl bg-[var(--lm-bg-subtle)] p-3.5 text-sm"
        aria-live="polite"
      >
        <p className="font-semibold text-[var(--lm-text-primary)]">{selectedNode.label}</p>
        <p className="mt-1 text-[var(--lm-text-secondary)]" lang="en">
          {selectedNode.summaryEn}
        </p>
        {language === 'ur-roman' && (
          <p className="mt-1.5 text-[var(--lm-accent-text)]" lang="ur-Latn">
            Roman Urdu: {selectedNode.summaryUr}
          </p>
        )}
      </div>

      {showTextDescription && (
        <div className="mt-3 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] p-3.5 text-sm text-[var(--lm-text-secondary)]">
          <p className="font-semibold text-[var(--lm-text-primary)]">
            Full Audio & Textual Description
          </p>
          <p className="mt-1" lang="en">
            {audioDescription?.en ?? altText}
          </p>
          {language === 'ur-roman' && audioDescription?.urRoman && (
            <p className="mt-2 text-[var(--lm-accent-text)]" lang="ur-Latn">
              Roman Urdu: {audioDescription.urRoman}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
