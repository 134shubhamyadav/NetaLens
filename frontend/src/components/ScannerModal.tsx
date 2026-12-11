'use client';

import React, { useState, useRef } from 'react';
import { PoliticianProfile } from '@/types/politician';
import { scanPosterWithBackend } from '@/lib/api';
import {
  X,
  Upload,
  CheckCircle2,
  AlertTriangle,
  ScanLine,
  FileText,
  ShieldCheck
} from 'lucide-react';

interface ScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPolitician: (politician: PoliticianProfile) => void;
}

interface ModalScanResult {
  status: 'MATCHED' | 'AMBIGUOUS_CONFIRMATION_REQUIRED' | 'UNABLE_TO_IDENTIFY' | 'ERROR';
  confidenceScore: number;
  detectedName: string;
  notes: string;
  matchedPolitician: PoliticianProfile | null;
  suggestions: PoliticianProfile[];
}

const ALLOWED_IMAGE_MIMES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export const ScannerModal: React.FC<ScannerModalProps> = ({
  isOpen,
  onClose,
  onSelectPolitician
}) => {
  const [posterText, setPosterText] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<ModalScanResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const reset = () => {
    setResult(null);
    setPosterText('');
    setIsScanning(false);
  };

  const executeScan = async (formData: FormData) => {
    setIsScanning(true);
    setResult(null);
    try {
      const data = await scanPosterWithBackend(formData);
      if (!data.success) {
        const msg =
          typeof data.error === 'string'
            ? data.error
            : data.error?.message || 'Poster scan failed.';
        setResult({
          status: 'ERROR',
          confidenceScore: 0,
          detectedName: 'Validation / Scan Error',
          notes: msg,
          matchedPolitician: null,
          suggestions: []
        });
        return;
      }

      setResult({
        status: data.status || (data.guardrail_passed ? 'MATCHED' : 'UNABLE_TO_IDENTIFY'),
        confidenceScore: data.confidence_score ?? 0,
        detectedName: data.detected_candidate_name || 'Unidentified',
        notes:
          data.visual_notes ||
          'No representative met the 72% verified identification threshold.',
        matchedPolitician: data.guardrail_passed ? data.matched_politician || null : null,
        suggestions: Array.isArray(data.candidate_suggestions)
          ? data.candidate_suggestions
          : []
      });
    } catch {
      setResult({
        status: 'ERROR',
        confidenceScore: 0,
        detectedName: 'Network Error',
        notes: 'Unable to reach the poster scanner API. Please retry.',
        matchedPolitician: null,
        suggestions: []
      });
    } finally {
      setIsScanning(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_MIMES.has(file.type.toLowerCase())) {
      setResult({
        status: 'ERROR',
        confidenceScore: 0,
        detectedName: 'Unsupported File',
        notes: 'Only JPEG, PNG, and WebP poster images are accepted.',
        matchedPolitician: null,
        suggestions: []
      });
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setResult({
        status: 'ERROR',
        confidenceScore: 0,
        detectedName: 'File Too Large',
        notes: 'Uploaded image exceeds the 5 MB size limit.',
        matchedPolitician: null,
        suggestions: []
      });
      return;
    }

    // Never pass file.name as poster_text; filenames must never determine a match
    const fd = new FormData();
    fd.append('file', file);
    if (posterText.trim()) {
      fd.append('poster_text', posterText.trim());
    }
    void executeScan(fd);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = posterText.trim();
    if (!cleaned) return;
    const fd = new FormData();
    fd.append('poster_text', cleaned);
    void executeScan(fd);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Campaign Poster Scanner"
    >
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl max-w-xl w-full overflow-hidden shadow-xl animate-gov-modal">
        <div className="px-5 py-4 border-b border-[var(--border)] bg-[var(--subtle)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ScanLine className="w-4 h-4 text-[var(--gov-navy)]" />
            <h2 className="text-sm font-serif-civic font-bold text-[var(--ink)]">
              Campaign Poster Scanner
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              reset();
              onClose();
            }}
            aria-label="Close scanner"
            className="p-1 rounded hover:bg-[var(--card)] text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <form onSubmit={handleTextSubmit} className="space-y-3">
            <label className="block text-xs font-medium text-[var(--ink-secondary)]">
              Enter visible text from a hoarding or pamphlet (candidate name, party, constituency):
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={posterText}
                onChange={e => setPosterText(e.target.value)}
                placeholder="e.g. Supriya Sule NCP Baramati"
                className="flex-1 px-3 py-2 rounded-md bg-[var(--subtle)] border border-[var(--border)] text-xs text-[var(--ink)] focus:outline-hidden focus:border-[var(--gov-navy)]"
              />
              <button
                type="submit"
                disabled={isScanning || !posterText.trim()}
                className="px-3.5 py-2 rounded-md bg-[var(--gov-navy)] text-white text-xs font-semibold disabled:opacity-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resolve</span>
              </button>
            </div>
          </form>

          <div className="pt-2 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={isScanning}
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 rounded-md border border-[var(--border)] bg-[var(--subtle)] hover:border-[var(--gov-navy)] text-xs font-semibold text-[var(--ink)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Poster Photo (JPEG/PNG/WebP, max 5 MB)</span>
            </button>
            <span className="text-[11px] font-mono-data text-[var(--muted)] inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--gov-green)]" />
              Zero images stored
            </span>
          </div>

          {isScanning && (
            <div className="p-4 rounded-lg bg-[var(--subtle)] border border-[var(--border)] text-xs font-mono-data text-[var(--muted)]">
              Validating upload and matching extracted text against registry...
            </div>
          )}

          {result && !isScanning && (
            <div className="p-4 rounded-lg bg-[var(--subtle)] border border-[var(--border)] space-y-3 text-xs">
              <div className="flex items-center gap-2 font-semibold text-[var(--ink)]">
                {result.status === 'MATCHED' ? (
                  <CheckCircle2 className="w-4 h-4 text-[var(--gov-green)]" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-[var(--accent-amber)]" />
                )}
                <span>
                  {result.status === 'MATCHED'
                    ? `Match Found (${result.confidenceScore}%)`
                    : result.status === 'AMBIGUOUS_CONFIRMATION_REQUIRED'
                      ? `Confirmation Required (${result.confidenceScore}%)`
                      : result.status === 'ERROR'
                        ? result.detectedName
                        : 'Unable to Identify Candidate'}
                </span>
              </div>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{result.notes}</p>

              {result.matchedPolitician && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectPolitician(result.matchedPolitician!);
                    reset();
                    onClose();
                  }}
                  className="px-3.5 py-2 rounded-md bg-[var(--gov-navy)] text-white text-xs font-semibold cursor-pointer"
                >
                  Open Dossier: {result.matchedPolitician.fullName}
                </button>
              )}

              {!result.matchedPolitician && result.suggestions.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-[var(--border)]">
                  <p className="text-[11px] font-mono-data uppercase text-[var(--muted)]">
                    Confirm Intended Representative:
                  </p>
                  {result.suggestions.slice(0, 4).map(pol => (
                    <button
                      key={pol.slug}
                      type="button"
                      onClick={() => {
                        onSelectPolitician(pol);
                        reset();
                        onClose();
                      }}
                      className="w-full text-left px-3 py-2 rounded bg-[var(--card)] border border-[var(--border)] hover:border-[var(--gov-navy)] flex items-center justify-between cursor-pointer"
                    >
                      <span className="font-semibold text-[var(--ink)]">{pol.fullName}</span>
                      <span className="text-[11px] font-mono-data text-[var(--muted)]">
                        {pol.partyAbbreviation} · {pol.constituencyName}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
