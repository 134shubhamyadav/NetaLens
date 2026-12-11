'use client';

import React, { useRef, useState } from 'react';
import {
  ALL_POLITICIANS,
  ALL_POSTERS,
  DEEP_AUDITED_POLITICIANS,
  getPoliticianBySlug
} from '@/data/allIndiaRegistry';
import { PoliticianProfile } from '@/types/politician';
import { scanPosterWithBackend } from '@/lib/api';
import {
  AlertTriangle,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  ScanLine,
  Upload,
  Camera,
  Sparkles,
  FileText,
  X
} from 'lucide-react';
import { PoliticianAvatar } from './PoliticianAvatar';

interface PosterSimulatorProps {
  onSelectPolitician: (politician: PoliticianProfile) => void;
}

interface LiveScanOutput {
  success: boolean;
  status?: 'MATCHED' | 'AMBIGUOUS_CONFIRMATION_REQUIRED' | 'UNABLE_TO_IDENTIFY';
  error?: string | { code?: string; message?: string };
  guardrail_passed?: boolean;
  requires_user_confirmation?: boolean;
  ocr_engine_status?: string;
  confidence_score?: number;
  detected_candidate_name?: string;
  detected_party?: string;
  detected_symbol?: string;
  detected_area?: string;
  extracted_slogans?: string[];
  ocr_tokens?: string[];
  visual_notes?: string;
  separation_notice?: string;
  matched_politician?: PoliticianProfile | null;
  candidate_suggestions?: PoliticianProfile[];
  ranked_suggestions?: Array<{
    slug: string;
    fullName: string;
    partyAbbreviation: string;
    constituencyName: string;
    stateName?: string;
    score: number;
    match_basis: string;
  }>;
}

const ALLOWED_UPLOAD_MIME = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

function extractErrorMessage(errField: LiveScanOutput['error']): string {
  if (!errField) return 'Could not process the submitted poster.';
  if (typeof errField === 'string') return errField;
  return errField.message || 'Could not process the submitted poster.';
}

export const PosterSimulator: React.FC<PosterSimulatorProps> = ({ onSelectPolitician }) => {
  const [selectedPosterId, setSelectedPosterId] = useState<string>('poster-1');
  const [simulatedConfidenceMode, setSimulatedConfidenceMode] = useState<'high' | 'uncertain'>('high');
  const [mode, setMode] = useState<'sample' | 'upload' | 'text'>('sample');

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [posterTextInput, setPosterTextInput] = useState<string>('');
  const [scanning, setScanning] = useState(false);
  const [scanOutput, setScanOutput] = useState<LiveScanOutput | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const currentPoster = ALL_POSTERS.find(p => p.id === selectedPosterId) || ALL_POSTERS[0];
  const matchedPolitician =
    getPoliticianBySlug(currentPoster.matchedSlug) || ALL_POLITICIANS[0];

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    setMode('upload');
    setScanOutput(null);

    if (!ALLOWED_UPLOAD_MIME.has(file.type.toLowerCase())) {
      setPreviewUrl(null);
      setScanOutput({
        success: false,
        error: `Unsupported file type "${file.type || 'unknown'}". Upload a JPEG, PNG, or WebP poster image.`
      });
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setPreviewUrl(null);
      setScanOutput({
        success: false,
        error: 'Image exceeds the 5 MB upload limit. Please compress or crop the poster photo and retry.'
      });
      return;
    }

    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);
    setScanning(true);

    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await scanPosterWithBackend(fd);
      setScanOutput(res);
    } catch {
      setScanOutput({
        success: false,
        error: 'Network error while analyzing campaign poster image.'
      });
    } finally {
      setScanning(false);
    }
  };

  const handlePosterTextMatch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = posterTextInput.trim();
    if (!cleaned) return;
    setMode('text');
    setScanning(true);
    setScanOutput(null);

    try {
      const fd = new FormData();
      fd.append('poster_text', cleaned);
      const res = await scanPosterWithBackend(fd);
      setScanOutput(res);
    } catch {
      setScanOutput({
        success: false,
        error: 'Network error while resolving poster text.'
      });
    } finally {
      setScanning(false);
    }
  };

  const activePolitician =
    (mode === 'upload' || mode === 'text') && scanOutput?.guardrail_passed && scanOutput.matched_politician
      ? scanOutput.matched_politician
      : mode === 'sample'
        ? matchedPolitician
        : null;

  return (
    <section
      id="simulator"
      className="py-12 md:py-16 bg-[var(--canvas)] border-b border-[var(--border)] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-amber)]"></span>
            <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
              Multimodal Vision OCR &amp; All-India Entity Resolution Pipeline
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] font-serif-civic">
            Campaign Poster to Sworn Form 26 Record
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
            Upload a real street hoarding / pamphlet photo from anywhere in India or inspect pan-India sample hoardings (Mumbai, Varanasi, Chennai, Kolkata, Bengaluru, New Delhi) mapped against authenticated ECI Form 26 affidavits.
          </p>

          {/* Controls: Real Upload + Pan-India Sample Posters */}
          <div className="pt-4 flex flex-wrap gap-2 items-center">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              capture="environment"
              className="hidden"
              onClick={e => {
                (e.target as HTMLInputElement).value = '';
              }}
              onChange={e => handleFileSelected(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`px-3.5 py-1.5 rounded text-xs font-mono-data font-bold transition-linear-fast inline-flex items-center gap-1.5 cursor-pointer shadow-xs ${
                mode === 'upload'
                  ? 'bg-[var(--accent-amber)] text-stone-950'
                  : 'bg-[var(--ink)] text-[var(--canvas)] hover:opacity-90'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload / Snap Real Poster</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('text');
                setScanOutput(null);
              }}
              className={`px-3.5 py-1.5 rounded text-xs font-mono-data font-bold transition-linear-fast inline-flex items-center gap-1.5 cursor-pointer shadow-xs border ${
                mode === 'text'
                  ? 'bg-[var(--gov-navy)] text-white border-[var(--gov-navy)]'
                  : 'bg-[var(--card)] border-[var(--border)] text-[var(--ink)] hover:bg-[var(--subtle)]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Match by Poster Text ({ALL_POLITICIANS.length.toLocaleString('en-IN')})</span>
            </button>

            <span className="text-[11px] font-mono-data text-[var(--muted)] px-1">or test samples:</span>

            {ALL_POSTERS.map(poster => (
              <button
                key={poster.id}
                type="button"
                onClick={() => {
                  setMode('sample');
                  setSelectedPosterId(poster.id);
                }}
                className={`px-3 py-1.5 rounded text-xs font-mono-data transition-linear-fast cursor-pointer ${
                  mode === 'sample' && selectedPosterId === poster.id
                    ? 'bg-[var(--ink)] text-[var(--canvas)] font-semibold shadow-xs'
                    : 'bg-[var(--card)] border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--subtle)]'
                }`}
              >
                {poster.candidateName.split(' ')[0]} · {poster.title.match(/\(([A-Z]{2})\)/)?.[1] || 'IN'}
              </button>
            ))}

            {mode === 'sample' && (
              <button
                type="button"
                onClick={() =>
                  setSimulatedConfidenceMode(
                    simulatedConfidenceMode === 'high' ? 'uncertain' : 'high'
                  )
                }
                className={`px-3 py-1.5 rounded text-xs font-mono-data border transition-linear-fast inline-flex items-center gap-1.5 cursor-pointer ${
                  simulatedConfidenceMode === 'uncertain'
                    ? 'bg-amber-500/10 border-amber-500/30 text-[var(--accent-amber)] font-medium'
                    : 'bg-[var(--card)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--subtle)]'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>
                  {simulatedConfidenceMode === 'uncertain'
                    ? 'Guardrail Active (<70%)'
                    : 'Test <70% Guardrail'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Poster Canvas (5 cols) */}
          <div className="lg:col-span-5 bg-[var(--card)] rounded-xl p-5 text-[var(--ink)] border border-[var(--border)] shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)] text-xs font-mono-data text-[var(--muted)]">
              <span className="flex items-center gap-1.5 text-[var(--ink)] font-semibold">
                {mode === 'upload' ? (
                  <Camera className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                ) : (
                  <ScanLine className="w-3.5 h-3.5 text-[var(--accent-navy)]" />
                )}
                {mode === 'upload' ? 'Live Multimodal Poster Scan' : 'Feature Extraction Canvas'}
              </span>
              <span className="truncate max-w-[55%]">
                {mode === 'upload'
                  ? scanOutput?.detected_area || 'Uploaded Image'
                  : currentPoster.area}
              </span>
            </div>

            {mode === 'text' ? (
              <div className="mt-4 space-y-4">
                <form onSubmit={handlePosterTextMatch} className="space-y-3">
                  <label className="block text-xs font-mono-data text-[var(--ink-secondary)]">
                    Paste or type text from any street hoarding, ward pamphlet, or banner (name, party, constituency, or ward):
                  </label>
                  <textarea
                    rows={4}
                    value={posterTextInput}
                    onChange={e => setPosterTextInput(e.target.value)}
                    placeholder="e.g. Vote for Supriya Sule NCP Baramati, or Tejasvi Surya BJP Bengaluru South, or Ritu Tawde BMC Mumbai..."
                    className="w-full p-3 rounded-lg bg-[var(--subtle)] border border-[var(--border)] text-xs font-mono-data text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:border-[var(--gov-navy)]"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="submit"
                      disabled={scanning || !posterTextInput.trim()}
                      className="px-4 py-2 rounded-md bg-[var(--gov-navy)] text-white text-xs font-semibold font-mono-data disabled:opacity-50 cursor-pointer"
                    >
                      {scanning ? 'Resolving against 7,276 records...' : 'Resolve Poster Text'}
                    </button>
                    {['Narendra Modi Varanasi BJP', 'Supriya Sule Baramati', 'Tejasvi Surya Bengaluru', 'Ritu Tawde Mumbai'].map(
                      ex => (
                        <button
                          key={ex}
                          type="button"
                          onClick={() => setPosterTextInput(ex)}
                          className="px-2 py-1 rounded bg-[var(--subtle)] border border-[var(--border)] text-[10px] font-mono-data text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
                        >
                          {ex}
                        </button>
                      )
                    )}
                  </div>
                </form>

                {scanOutput?.success && (
                  <div className="p-3 rounded-lg bg-[var(--subtle)] border border-[var(--border)] space-y-1.5 text-[11px] font-mono-data">
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">Resolved Entity:</span>
                      <span className="font-bold text-[var(--ink)]">{scanOutput.detected_candidate_name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">Confidence Score:</span>
                      <span className="font-bold text-[var(--accent-emerald)]">
                        {scanOutput.confidence_score}%
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ) : mode === 'upload' ? (
              <div className="mt-4 space-y-3">
                <div className="relative aspect-4/5 rounded-lg bg-[var(--subtle)] border border-dashed border-[var(--border-strong)] overflow-hidden flex items-center justify-center">
                  {previewUrl ? (
                    <>
                      <img
                        src={previewUrl}
                        alt="Uploaded campaign poster"
                        className="w-full h-full object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setMode('sample');
                          setPreviewUrl(null);
                          setScanOutput(null);
                        }}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white hover:bg-black"
                        aria-label="Clear uploaded poster"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="text-center p-6 space-y-2">
                      <Upload className="w-8 h-8 text-[var(--muted)] mx-auto" />
                      <p className="text-xs font-mono-data text-[var(--muted)]">
                        Click &ldquo;Upload / Snap Real Poster&rdquo; to analyze any Indian campaign banner
                      </p>
                    </div>
                  )}

                  {scanning && (
                    <div className="absolute inset-0 bg-black/65 backdrop-blur-xs flex flex-col items-center justify-center text-white p-4 text-center space-y-2">
                      <div className="w-8 h-8 border-2 border-white/30 border-t-amber-400 rounded-full animate-spin" />
                      <p className="text-xs font-mono-data font-bold">
                        Running Multimodal OCR &amp; ECI Match...
                      </p>
                      <p className="text-[10px] font-mono-data text-stone-300">
                        Processed ephemerally in memory · Zero images stored
                      </p>
                    </div>
                  )}
                </div>

                {scanOutput?.success && (
                  <div className="p-3 rounded-lg bg-[var(--subtle)] border border-[var(--border)] space-y-2 text-[11px] font-mono-data">
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">Detected Name:</span>
                      <span className="font-bold text-[var(--ink)]">{scanOutput.detected_candidate_name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">Party / Symbol:</span>
                      <span className="text-[var(--ink)]">
                        {scanOutput.detected_party} · {scanOutput.detected_symbol}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">Confidence Score:</span>
                      <span className="font-bold text-[var(--accent-emerald)]">
                        {scanOutput.confidence_score}%
                      </span>
                    </div>
                    {scanOutput.ocr_tokens && scanOutput.ocr_tokens.length > 0 && (
                      <div className="pt-1.5 border-t border-[var(--border)]">
                        <span className="text-[10px] text-[var(--muted)] uppercase block mb-1">
                          Extracted OCR Tokens:
                        </span>
                        <p className="text-[var(--ink)] leading-relaxed">
                          {scanOutput.ocr_tokens.join(' · ')}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="relative mt-4 aspect-4/5 rounded bg-[var(--subtle)] border border-[var(--border)] flex flex-col justify-between p-5 overflow-hidden">
                <div className="relative z-10 space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] text-[10px] text-[var(--ink)] font-mono-data">
                    {currentPoster.title}
                  </span>
                  <p className="text-xs text-[var(--ink-secondary)] italic">
                    &ldquo;{currentPoster.extractedSlogans[0]}&rdquo;
                  </p>
                </div>

                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-48 h-44 border border-[var(--accent-amber)] rounded bg-[var(--accent-amber)]/5 flex flex-col justify-between p-2 pointer-events-none z-10">
                  <div className="flex items-center justify-between text-[10px] bg-[var(--card)] text-[var(--ink)] border border-[var(--border)] px-1.5 py-0.5 rounded font-mono-data">
                    <span>TARGET_FACE</span>
                    <span className="tabular-nums font-semibold">
                      {simulatedConfidenceMode === 'uncertain'
                        ? '64% (Review)'
                        : `${currentPoster.confidenceScore}% (Match)`}
                    </span>
                  </div>
                  <div className="text-[10px] text-center text-[var(--ink)] bg-[var(--card)]/90 border border-[var(--border)] rounded py-0.5 font-serif-civic">
                    {currentPoster.candidateName}
                  </div>
                </div>

                <div className="absolute bottom-16 right-4 w-36 h-16 border border-[var(--accent-navy)] rounded bg-[var(--accent-navy)]/5 p-1 flex flex-col justify-between pointer-events-none z-10">
                  <span className="text-[9px] bg-[var(--card)] text-[var(--ink)] border border-[var(--border)] px-1 py-0.5 rounded font-mono-data truncate">
                    SYMBOL: {currentPoster.symbol.split(' ')[0]}
                  </span>
                  <span className="text-[9px] text-[var(--muted)] text-right px-1 font-mono-data">
                    ECI Registered
                  </span>
                </div>

                <div className="relative z-10 mt-auto pt-3 border-t border-[var(--border)]">
                  <span className="inline-block text-[9px] font-mono-data text-[var(--muted)] uppercase tracking-wider mb-1">
                    Transcribed Multilingual OCR Tokens
                  </span>
                  <p className="text-xs text-[var(--ink)] bg-[var(--card)] p-2 rounded border border-[var(--border)] font-mono-data text-[11px] leading-relaxed">
                    {currentPoster.ocrTokens.join(' · ')}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-3 text-[11px] text-[var(--muted)] font-mono-data flex items-center justify-between">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[var(--accent-amber)]" />
                Ephemeral In-Memory Vision
              </span>
              <span className="text-[var(--accent-emerald)] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                All-India ECI Roll
              </span>
            </div>
          </div>

          {/* Right Column: Matched Report Card (7 cols) */}
          <div className="lg:col-span-7">
            {(mode === 'upload' || mode === 'text') && scanOutput && !scanOutput.success ? (
              <div className="bg-[var(--card)] border border-rose-500/30 rounded-xl p-6 space-y-3 shadow-xs">
                <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
                  <AlertTriangle className="w-5 h-5" />
                  <h3 className="text-base font-bold font-serif-civic">Poster Upload Validation / Scan Error</h3>
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {extractErrorMessage(scanOutput.error)}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3.5 py-1.5 rounded bg-[var(--ink)] text-[var(--canvas)] font-mono-data text-xs font-semibold cursor-pointer"
                  >
                    Upload Valid JPEG / PNG / WebP
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('text')}
                    className="px-3.5 py-1.5 rounded bg-[var(--gov-navy)] text-white font-mono-data text-xs font-semibold cursor-pointer"
                  >
                    Enter Visible Poster Text
                  </button>
                </div>
              </div>
            ) : (mode === 'upload' || mode === 'text') && scanOutput && !scanOutput.guardrail_passed ? (
              <div className="bg-[var(--card)] border border-amber-500/30 rounded-xl p-6 space-y-4 shadow-xs">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[var(--accent-amber)]" />
                  <h3 className="text-base font-bold text-[var(--ink)] font-serif-civic">
                    {scanOutput.status === 'AMBIGUOUS_CONFIRMATION_REQUIRED'
                      ? `Confirmation Required — Confidence ${scanOutput.confidence_score ?? 0}%`
                      : `Unable to Identify Candidate (${scanOutput.confidence_score ?? 0}% Confidence)`}
                  </h3>
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {scanOutput.visual_notes ||
                    'No indexed Indian elected representative met our 72% verified identification threshold in this submission. NetaLens never guesses a candidate from filenames or falls back to a default politician.'}
                </p>
                {scanOutput.separation_notice && (
                  <p className="text-[11px] font-mono-data text-[var(--muted)] bg-[var(--subtle)] px-3 py-2 rounded border border-[var(--border)]">
                    {scanOutput.separation_notice}
                  </p>
                )}
                {scanOutput.candidate_suggestions && scanOutput.candidate_suggestions.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-[var(--border)]">
                    <p className="text-[11px] font-mono-data uppercase text-[var(--muted)]">
                      Computed Candidate Suggestions (Explicit User Confirmation Required):
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {scanOutput.candidate_suggestions.slice(0, 4).map(pol => (
                        <div
                          key={pol.slug}
                          className="bg-[var(--subtle)] p-3 rounded border border-[var(--border)] flex items-center justify-between text-xs gap-2"
                        >
                          <div className="min-w-0">
                            <div className="font-bold text-[var(--ink)] font-serif-civic truncate">
                              {pol.fullName}
                            </div>
                            <div className="text-[11px] text-[var(--muted)] font-mono-data truncate">
                              {pol.partyAbbreviation} · {pol.constituencyName}, {pol.stateName}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectPolitician(pol)}
                            className="px-2.5 py-1 text-xs font-mono-data bg-[var(--gov-navy)] text-white rounded font-semibold shrink-0 cursor-pointer"
                          >
                            Confirm
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="pt-2 border-t border-[var(--border)] flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setMode('text')}
                    className="px-3 py-1.5 rounded bg-[var(--gov-navy)] text-white font-mono-data text-xs font-semibold cursor-pointer"
                  >
                    Match by Poster Text
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 rounded bg-[var(--ink)] text-[var(--canvas)] font-mono-data text-xs font-semibold cursor-pointer"
                  >
                    Upload Clearer Image
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('sample')}
                    className="px-3 py-1.5 rounded bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] font-mono-data text-xs cursor-pointer"
                  >
                    Return to Sample Illustrations
                  </button>
                </div>
              </div>
            ) : mode === 'sample' && simulatedConfidenceMode === 'uncertain' ? (
              <div className="bg-[var(--card)] border border-amber-500/30 rounded-xl p-6 space-y-4 shadow-xs">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-4 h-4 text-[var(--accent-amber)]" />
                    <h3 className="text-base font-bold text-[var(--ink)] font-serif-civic">
                      Ambiguous Match Guardrail (Confidence: 64%)
                    </h3>
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    Under NetaLens <strong>Data Integrity Rule #2</strong>, records are never automatically associated when confidence falls below the 70% threshold. Please confirm the intended candidate:
                  </p>
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-[11px] font-mono-data uppercase text-[var(--muted)] tracking-wide">
                    Potential Matches from ECI Electoral Roll:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {DEEP_AUDITED_POLITICIANS.slice(0, 4).map(pol => (
                      <div
                        key={pol.id}
                        className="bg-[var(--subtle)] p-3 rounded border border-[var(--border)] flex items-center justify-between text-xs gap-2"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-[var(--ink)] font-serif-civic truncate">
                            {pol.fullName}
                          </div>
                          <div className="text-[11px] text-[var(--muted)] font-mono-data truncate">
                            {pol.partyAbbreviation} · {pol.constituencyName}, {pol.stateName}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSimulatedConfidenceMode('high');
                            onSelectPolitician(pol);
                          }}
                          className="px-2.5 py-1 text-xs font-mono-data bg-[var(--ink)] text-[var(--canvas)] rounded font-semibold transition-linear-fast hover:opacity-90 shrink-0 cursor-pointer"
                        >
                          Confirm
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : activePolitician ? (
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden shadow-xs">
                <div className="bg-[var(--subtle)] p-5 border-b border-[var(--border)]">
                  <div className="flex items-center justify-between text-xs font-mono-data text-[var(--muted)] mb-3">
                    <span className="text-[var(--ink)] font-semibold flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
                      ECI Form 26 Sworn Match
                    </span>
                    <span>
                      {activePolitician.districtName ? `${activePolitician.districtName}, ` : ''}
                      {activePolitician.stateName || 'India'}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <PoliticianAvatar
                        fullName={activePolitician.fullName}
                        slug={activePolitician.slug}
                        imageUrl={activePolitician.photoUrl}
                        partyColorHex={activePolitician.partyColorHex}
                        size="lg"
                      />
                      <div>
                        <h3 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                          {activePolitician.fullName}
                        </h3>
                        <p className="text-xs text-[var(--muted)] font-serif-civic mt-0.5">
                          {activePolitician.vernacularName} · {activePolitician.currentDesignation}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-2 font-mono-data text-xs">
                          <span
                            className="px-2 py-0.5 rounded text-[10px] font-bold text-white"
                            style={{ backgroundColor: activePolitician.partyColorHex }}
                          >
                            {activePolitician.partyAbbreviation}
                          </span>
                          <span className="text-[var(--muted)]">·</span>
                          <span className="text-[var(--ink-secondary)]">
                            {activePolitician.constituencyName} ({activePolitician.constituencyType})
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectPolitician(activePolitician)}
                      className="px-3.5 py-1.5 text-xs font-semibold font-mono-data bg-[var(--ink)] text-[var(--canvas)] rounded hover:opacity-90 inline-flex items-center gap-1 shrink-0 transition-linear-fast shadow-xs cursor-pointer"
                    >
                      <span>Full Record</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono-data">
                  <div className="p-3.5 rounded bg-[var(--subtle)] border border-[var(--border)]">
                    <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">
                      Declared Assets
                    </span>
                    <span className="text-lg font-bold text-[var(--ink)] tabular-nums">
                      {activePolitician.finances.totalAssets.formattedDisplay.split('(')[0]}
                    </span>
                    <div className="text-[11px] text-[var(--muted)] mt-2 space-y-0.5 border-t border-[var(--border)] pt-2">
                      <div className="flex justify-between gap-2">
                        <span>Movable (Self):</span>
                        <span className="tabular-nums text-[var(--ink)]">
                          {activePolitician.finances.movableAssetsSelf.formattedDisplay.split('(')[0]}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>Immovable (Self):</span>
                        <span className="tabular-nums text-[var(--ink)]">
                          {activePolitician.finances.immovableAssetsSelf.formattedDisplay.split('(')[0]}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>Liabilities (Self):</span>
                        <span className="tabular-nums text-[var(--ink)]">
                          {activePolitician.finances.totalLiabilitiesSelf.formattedDisplay.split('(')[0]}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded bg-[var(--subtle)] border border-[var(--border)]">
                    <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">
                      Criminal Cases
                    </span>
                    <span className="text-lg font-bold text-[var(--ink)] tabular-nums">
                      {activePolitician.legal.totalCases.formattedDisplay.split('(')[0]}
                    </span>
                    <div className="text-[11px] text-[var(--muted)] mt-2 space-y-0.5 border-t border-[var(--border)] pt-2">
                      <div className="flex justify-between">
                        <span>Convictions:</span>
                        <span className="font-semibold text-[var(--ink)] tabular-nums">
                          {activePolitician.legal.convictions.formattedDisplay}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pending Cases:</span>
                        <span className="font-semibold text-[var(--ink)] tabular-nums">
                          {activePolitician.legal.pendingCases.formattedDisplay}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded bg-[var(--subtle)] border border-[var(--border)] font-sans">
                    <span className="text-[10px] uppercase font-mono-data text-[var(--muted)] block mb-1">
                      Education
                    </span>
                    <p className="font-semibold text-[var(--ink)] text-xs">
                      {activePolitician.education.degree.value ||
                        activePolitician.education.degree.formattedDisplay}
                    </p>
                    <p className="text-[11px] text-[var(--muted)] mt-0.5">
                      {activePolitician.education.institution.value} (
                      {activePolitician.education.declaredYear.formattedDisplay})
                    </p>
                  </div>

                  <div className="p-3.5 rounded bg-[var(--subtle)] border border-[var(--border)]">
                    <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">
                      Legislative Performance
                    </span>
                    <div>
                      <span className="text-base font-bold text-[var(--ink)] tabular-nums">
                        {activePolitician.legislative?.attendancePercentage.formattedDisplay || 'Not Indexed'}
                      </span>
                      <p className="text-[11px] text-[var(--muted)] mt-0.5">
                        {activePolitician.legislative?.chamberDisplayName || activePolitician.constituencyType}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-10 text-center text-xs font-mono-data text-[var(--muted)]">
                Upload a campaign poster photo or select a sample hoarding above to inspect its sworn ECI Form 26 record.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
