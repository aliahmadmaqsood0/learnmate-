import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Trash2,
  RefreshCw,
  SlidersHorizontal,
  BookOpen,
} from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useLearning } from '../context/LearningContext';
import { useAccessibility } from '../context/AccessibilityContext';
import type { DocumentFileType, StudyDocument } from '../types';

const ALLOWED_EXTENSIONS = ['.pdf', '.docx', '.pptx', '.png', '.jpg', '.jpeg'];
const MAX_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

function detectFileType(fileName: string): DocumentFileType | null {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.pdf')) return 'PDF';
  if (lower.endsWith('.docx')) return 'DOCX';
  if (lower.endsWith('.pptx')) return 'PPTX';
  if (lower.endsWith('.png') || lower.endsWith('.jpg') || lower.endsWith('.jpeg')) {
    return 'SCANNED';
  }
  return null;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function UploadPage() {
  const { documents, addDocument, removeDocument, replaceDocument, updateConfig } = useLearning();
  const { announce } = useAccessibility();
  const navigate = useNavigate();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [processingStage, setProcessingStage] = useState<string>('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState<string>(documents[0]?.id ?? '');
  const [replacingDocId, setReplacingDocId] = useState<string | null>(null);

  const selectedDoc = documents.find((d) => d.id === selectedDocId) ?? documents[0];

  const simulateFileProcessing = (
    fileName: string,
    fileType: DocumentFileType,
    sizeLabel: string,
    targetReplaceId?: string | null
  ) => {
    setErrorMessage('');
    setIsSimulating(true);
    setUploadProgress(15);
    setProcessingStage('Uploading document to local demo workspace...');
    announce(`Started uploading ${fileName}`, 'polite');

    const stages = [
      { delay: 350, pct: 45, stage: 'Validating file structure and page layout...' },
      { delay: 750, pct: 75, stage: 'Simulating chapter detection & lesson outline...' },
      { delay: 1150, pct: 100, stage: 'Document ready for voice-guided teaching.' },
    ];

    stages.forEach(({ delay, pct, stage }) => {
      window.setTimeout(() => {
        setUploadProgress(pct);
        setProcessingStage(stage);
      }, delay);
    });

    window.setTimeout(() => {
      const cleanTitle = fileName
        .replace(/\.[^.]+$/, '')
        .replace(/[_-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

      const newDoc: StudyDocument = {
        id: targetReplaceId || `doc-upload-${Date.now()}`,
        title: cleanTitle || 'Uploaded Study Document',
        subject: fileType === 'SCANNED' ? 'Scanned Notes · Demo' : 'Computer Science · Demo',
        fileName,
        fileType,
        fileSizeLabel: sizeLabel,
        pageCount: Math.floor(Math.random() * 24) + 12,
        uploadedAt: 'Just now',
        status: 'ready',
        progressPercent: 0,
        summary:
          'Frontend demo preview: mapped to LearnMate’s interactive OOP, OS, and Calculus sample lessons. Real OCR and extraction will connect via FastAPI in the backend phase.',
        chapters: [
          {
            id: `ch-${Date.now()}-1`,
            number: 1,
            title: 'Key Definitions & Foundations',
            topicIds: ['topic-oop-classes'],
            estimatedMinutes: 14,
          },
          {
            id: `ch-${Date.now()}-2`,
            number: 2,
            title: 'Worked Examples & Exam Review',
            topicIds: ['topic-oop-inheritance'],
            estimatedMinutes: 16,
          },
        ],
      };

      if (targetReplaceId) {
        replaceDocument(targetReplaceId, newDoc);
        setSelectedDocId(targetReplaceId);
        announce(`Replaced document with ${fileName}`, 'polite');
      } else {
        addDocument(newDoc);
        setSelectedDocId(newDoc.id);
        announce(`${fileName} uploaded and ready for teaching configuration.`, 'polite');
      }

      setIsSimulating(false);
      setReplacingDocId(null);
    }, 1400);
  };

  const validateAndProcessFile = (file: File, targetReplaceId?: string | null) => {
    const detected = detectFileType(file.name);
    if (!detected) {
      const msg = `Unsupported file format "${file.name}". Please choose a PDF, DOCX, PPTX, or scanned image (PNG/JPG).`;
      setErrorMessage(msg);
      announce(msg, 'assertive');
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      const msg = `File "${file.name}" exceeds the 25 MB frontend validation limit (${formatFileSize(file.size)}).`;
      setErrorMessage(msg);
      announce(msg, 'assertive');
      return;
    }

    simulateFileProcessing(file.name, detected, formatFileSize(file.size), targetReplaceId);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndProcessFile(file, null);
    }
    e.target.value = '';
  };

  const handleReplaceFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && replacingDocId) {
      validateAndProcessFile(file, replacingDocId);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      validateAndProcessFile(file, null);
    }
  };

  const handleLoadSampleScan = () => {
    simulateFileProcessing('Discrete_Math_Scanned_Notes.png', 'SCANNED', '2.6 MB', null);
  };

  const handleStartConfigure = (docId: string) => {
    updateConfig({ documentId: docId });
    navigate('/configure');
  };

  return (
    <DashboardLayout pageTitle="Document Upload" breadcrumb="Study Materials">
      <div className="mx-auto max-w-[1360px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
        {/* Upload Dropzone + Live Status */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section
            aria-labelledby="upload-zone-heading"
            className="rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 lg:col-span-7"
          >
            <h2
              id="upload-zone-heading"
              className="font-display text-xl font-bold text-[var(--lm-text-primary)]"
            >
              Upload Study Document
            </h2>
            <p className="mt-1 text-sm text-[var(--lm-text-secondary)]">
              Supported formats: PDF, DOCX, PPTX, and scanned pages (PNG/JPG) up to 25 MB. Frontend validation and upload simulation only—no actual OCR runs at this stage.
            </p>

            {/* Hidden File Inputs */}
            <input
              ref={fileInputRef}
              type="file"
              accept={ALLOWED_EXTENSIONS.join(',')}
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Choose a study file to upload"
            />
            <input
              ref={replaceInputRef}
              type="file"
              accept={ALLOWED_EXTENSIONS.join(',')}
              onChange={handleReplaceFileChange}
              className="sr-only"
              aria-label="Choose a replacement study file"
            />

            {/* Accessible Drag & Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`mt-5 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
                isDragging
                  ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage-soft)]'
                  : 'border-[var(--lm-border-strong)] bg-[var(--lm-bg-canvas)]'
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--lm-bg-sage)] text-[var(--lm-accent-text)]">
                <Upload className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-base font-bold text-[var(--lm-text-primary)]">
                Drag and drop your notes here
              </p>
              <p className="mt-1 text-xs text-[var(--lm-text-muted)]">
                PDF · DOCX · PPTX · Scanned PNG/JPG (Max 25 MB)
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={isSimulating}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--lm-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] disabled:opacity-50"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>Browse Files</span>
                </button>

                <button
                  type="button"
                  disabled={isSimulating}
                  onClick={handleLoadSampleScan}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--lm-border-strong)] bg-[var(--lm-bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)] disabled:opacity-50"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Simulate Scanned Upload</span>
                </button>
              </div>
            </div>

            {/* Validation Error Message */}
            {errorMessage && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--lm-danger-text)]/30 bg-[var(--lm-danger-bg)] p-3.5 text-sm font-medium text-[var(--lm-danger-text)]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Simulated Upload & Processing Progress */}
            {(isSimulating || uploadProgress > 0) && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] p-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--lm-text-primary)]">
                  <span>{processingStage}</span>
                  <span className="font-mono-math tabular-nums">{uploadProgress}%</span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Simulated document upload progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={uploadProgress}
                  className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--lm-bg-surface)]"
                >
                  <div
                    className="h-full rounded-full bg-[var(--lm-accent)] transition-[width] duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}
          </section>

          {/* Document Preview Placeholder */}
          <section
            aria-labelledby="doc-preview-heading"
            className="flex flex-col justify-between rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] p-6 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="doc-preview-heading"
                  className="font-display text-lg font-bold text-[var(--lm-text-primary)]"
                >
                  Document Preview
                </h2>
                {selectedDoc && (
                  <span className="text-xs font-semibold text-[var(--lm-accent-text)]">
                    {selectedDoc.fileType} · {selectedDoc.pageCount} pages
                  </span>
                )}
              </div>

              {selectedDoc ? (
                <div className="mt-4 space-y-4">
                  <div className="rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-canvas)] p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--lm-bg-sage)] text-[var(--lm-accent-text)]">
                        <BookOpen className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-base font-bold text-[var(--lm-text-primary)]">
                          {selectedDoc.title}
                        </p>
                        <p className="truncate text-xs text-[var(--lm-text-muted)]">
                          {selectedDoc.fileName} · {selectedDoc.fileSizeLabel}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-[var(--lm-text-secondary)]">
                      {selectedDoc.summary}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[var(--lm-text-muted)]">
                      Detected Chapters & Study Outline (Simulated Preview)
                    </p>
                    <ul className="mt-2 space-y-2">
                      {selectedDoc.chapters.map((ch) => (
                        <li
                          key={ch.id}
                          className="flex items-center justify-between rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-subtle)] px-3.5 py-2.5 text-sm"
                        >
                          <span className="font-medium text-[var(--lm-text-primary)]">
                            Chapter {ch.number}: {ch.title}
                          </span>
                          <span className="font-mono-math text-xs text-[var(--lm-text-muted)] tabular-nums">
                            ~{ch.estimatedMinutes} min
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-sm text-[var(--lm-text-secondary)]">
                  Select any uploaded document card below to inspect its structure.
                </p>
              )}
            </div>

            {selectedDoc && (
              <button
                type="button"
                onClick={() => handleStartConfigure(selectedDoc.id)}
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--lm-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] transition-colors"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Configure Teaching for This Document</span>
              </button>
            )}
          </section>
        </div>

        {/* Uploaded Document Information Cards */}
        <section aria-labelledby="library-heading" className="space-y-4">
          <h2
            id="library-heading"
            className="font-display text-xl font-bold text-[var(--lm-text-primary)]"
          >
            Your Study Library ({documents.length})
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => {
              const isSelected = selectedDoc?.id === doc.id;
              return (
                <article
                  key={doc.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                    isSelected
                      ? 'border-[var(--lm-accent)] bg-[var(--lm-bg-sage-soft)]'
                      : 'border-[var(--lm-border)] bg-[var(--lm-bg-surface)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[var(--lm-accent-text)]">
                        {doc.fileType} · {doc.fileSizeLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--lm-success-text)]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Ready</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedDocId(doc.id)}
                      className="mt-2 block text-left font-display text-base font-bold text-[var(--lm-text-primary)] hover:underline"
                    >
                      {doc.title}
                    </button>
                    <p className="mt-1 truncate text-xs text-[var(--lm-text-muted)]">
                      {doc.fileName} · {doc.pageCount} pages · {doc.uploadedAt}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--lm-border)] pt-4">
                    <button
                      type="button"
                      onClick={() => handleStartConfigure(doc.id)}
                      className="inline-flex min-h-[38px] flex-1 items-center justify-center rounded-xl bg-[var(--lm-accent)] px-3 py-1.5 text-xs font-semibold text-[var(--lm-accent-on-fill)] hover:bg-[var(--lm-accent-hover)] whitespace-nowrap"
                    >
                      Teach
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setReplacingDocId(doc.id);
                        replaceInputRef.current?.click();
                      }}
                      aria-label={`Replace file for ${doc.title}`}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--lm-text-primary)] hover:bg-[var(--lm-bg-subtle)] whitespace-nowrap"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Replace</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        removeDocument(doc.id);
                        announce(`Removed ${doc.title} from study library`, 'polite');
                      }}
                      aria-label={`Remove ${doc.title}`}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-[var(--lm-border)] bg-[var(--lm-bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--lm-danger-text)] hover:bg-[var(--lm-danger-bg)] whitespace-nowrap"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
