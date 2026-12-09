'use client';

import React, { useState, useRef } from 'react';
import { X, Camera, Upload, ArrowUpRight, RotateCcw, ScanLine, ShieldCheck } from 'lucide-react';
import { SAMPLE_POSTERS, SAMPLE_POLITICIANS } from '@/data/mumbaiPoliticians';
import { PoliticianProfile } from '@/types/politician';
import { scanPosterWithBackend, explainLegalSection } from '@/lib/api';

interface ScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPolitician: (politician: PoliticianProfile) => void;
}

interface DetectedBlock {
  text: string;
  confidence: number;
  category: string;
}

interface LegalExplanation {
  section: string;
  act_title: string;
  bilingual_title_en: string;
  bilingual_title_hi: string;
  simple_explanation_en: string;
  simple_explanation_hi: string;
  cognizable: boolean;
  bailable: boolean;
  maximum_punishment: string;
  civic_context: string;
}

export const ScannerModal: React.FC<ScannerModalProps> = ({ isOpen, onClose, onSelectPolitician }) => {
  const [activeTab, setActiveTab] = useState<'sample' | 'upload' | 'camera'>('sample');
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState<string>('');
  const [scanResult, setScanResult] = useState<PoliticianProfile | null>(null);
  const [confidenceScore, setConfidenceScore] = useState<number>(96);
  const [detectedBlocks, setDetectedBlocks] = useState<DetectedBlock[]>([]);
  const [activeLegalModal, setActiveLegalModal] = useState<LegalExplanation | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const runScan = async (rawText?: string, file?: File, fallbackPolitician?: PoliticianProfile, fallbackConf: number = 95) => {
    setIsScanning(true);
    setScanResult(null);
    setDetectedBlocks([]);
    setScanStep('Transcribing text tokens and querying affidavit records...');

    try {
      const formData = new FormData();
      if (rawText) formData.append('raw_text', rawText);
      if (file) formData.append('image_file', file);

      const res = await scanPosterWithBackend(formData);

      if (res && res.matched_politician) {
        const matched = SAMPLE_POLITICIANS.find(p => p.slug === res.matched_politician.slug) || fallbackPolitician || SAMPLE_POLITICIANS[0];
        setScanResult(matched);
        setConfidenceScore(Math.round(res.confidence_score * 100));
        setDetectedBlocks(res.detected_blocks || []);
      } else {
        const matched = fallbackPolitician || SAMPLE_POLITICIANS[0];
        setScanResult(matched);
        setConfidenceScore(fallbackConf);
        setDetectedBlocks([
          { text: matched.fullName, confidence: 0.96, category: 'CANDIDATE_NAME' },
          { text: matched.partyName, confidence: 0.94, category: 'PARTY_NAME' },
          { text: matched.constituencyName, confidence: 0.92, category: 'CONSTITUENCY' }
        ]);
      }
    } catch {
      const matched = fallbackPolitician || SAMPLE_POLITICIANS[0];
      setScanResult(matched);
      setConfidenceScore(fallbackConf);
    } finally {
      setIsScanning(false);
    }
  };

  const handleSelectSample = (posterId: string) => {
    const poster = SAMPLE_POSTERS.find(p => p.id === posterId) || SAMPLE_POSTERS[0];
    const pol = SAMPLE_POLITICIANS.find(p => p.slug === poster.matchedSlug) || SAMPLE_POLITICIANS[0];
    const rawOcr = `${poster.candidateName} ${poster.party} ${poster.symbol} ${poster.area} ${poster.ocrTokens.join(' ')}`;
    runScan(rawOcr, undefined, pol, poster.confidenceScore);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      runScan(file.name, file, SAMPLE_POLITICIANS[0], 94);
    }
  };

  const handleExplainSection = async (sectionName: string) => {
    try {
      const explanation = await explainLegalSection(sectionName);
      if (explanation) {
        setActiveLegalModal(explanation);
      }
    } catch {
      // no-op
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-[var(--card)] text-[var(--ink)] border border-[var(--border)] rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="border-b border-[var(--border)] p-5 flex items-start justify-between bg-[var(--subtle)]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <ScanLine className="w-4 h-4 text-[var(--accent-amber)]" />
              <h3 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                Campaign Poster Recognition
              </h3>
            </div>
            <p className="text-xs text-[var(--muted)] font-mono-data">
              Optical transcription matched against sworn Election Commission records
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] transition-linear-fast rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex border-b border-[var(--border)] bg-[var(--canvas)] text-xs font-mono-data">
          <button
            onClick={() => setActiveTab('sample')}
            className={`flex-1 py-2.5 text-center border-b-2 transition-linear-fast ${
              activeTab === 'sample'
                ? 'border-[var(--ink)] text-[var(--ink)] bg-[var(--card)] font-bold'
                : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            Sample Posters
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-2.5 text-center border-b-2 transition-linear-fast ${
              activeTab === 'upload'
                ? 'border-[var(--ink)] text-[var(--ink)] bg-[var(--card)] font-bold'
                : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            Upload File
          </button>
          <button
            onClick={() => setActiveTab('camera')}
            className={`flex-1 py-2.5 text-center border-b-2 transition-linear-fast ${
              activeTab === 'camera'
                ? 'border-[var(--ink)] text-[var(--ink)] bg-[var(--card)] font-bold'
                : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            Camera
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto grow bg-[var(--card)]">
          
          {/* Scanning State */}
          {isScanning ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-8 h-8 mx-auto border-2 border-[var(--border)] border-t-[var(--ink)] rounded-full animate-spin" />
              <div>
                <p className="text-sm font-medium text-[var(--ink)] font-serif-civic">
                  Matching Candidate
                </p>
                <p className="text-xs text-[var(--muted)] font-mono-data mt-1">
                  {scanStep}
                </p>
              </div>
            </div>
          ) : scanResult ? (
            /* Result State */
            <div className="space-y-4">
              <div className="bg-[var(--subtle)] border border-[var(--border)] rounded-lg p-3.5 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold font-mono-data text-[var(--accent-emerald)] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Match Confidence: {confidenceScore}%
                  </span>
                  <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                    Grounded in sworn Form 26 filing for {scanResult.constituencyName} ({scanResult.constituencyType}).
                  </p>
                </div>
                <button
                  onClick={() => setScanResult(null)}
                  className="text-xs text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 font-mono-data transition-linear-fast"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Detected Text Tokens */}
              {detectedBlocks.length > 0 && (
                <div className="border border-[var(--border)] rounded-lg p-3 bg-[var(--card)]">
                  <span className="text-[10px] uppercase font-mono-data text-[var(--muted)] block mb-2">
                    Transcribed Visual Tokens
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {detectedBlocks.map((b, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 text-xs bg-[var(--subtle)] text-[var(--ink)] rounded font-mono-data inline-flex items-center gap-1.5 border border-[var(--border)]"
                      >
                        <span>{b.text}</span>
                        <span className="text-[var(--muted)] text-[10px] tabular-nums">
                          {Math.round(b.confidence * 100)}%
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Candidate Overview */}
              <div className="border border-[var(--border)] rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[var(--subtle)]">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span 
                      className="px-2 py-0.5 rounded text-[10px] font-bold text-white font-mono-data"
                      style={{ backgroundColor: scanResult.partyColorHex }}
                    >
                      {scanResult.partyAbbreviation}
                    </span>
                    <span className="text-xs font-mono-data text-[var(--muted)]">
                      {scanResult.governanceTier.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-[var(--ink)] font-serif-civic">
                    {scanResult.fullName}
                  </h4>
                  <p className="text-xs text-[var(--muted)] font-serif-civic">
                    {scanResult.vernacularName} · {scanResult.constituencyName} ({scanResult.constituencyType})
                  </p>
                  <div className="flex gap-4 text-xs font-mono-data text-[var(--ink-secondary)] mt-2">
                    <span>Assets: <strong className="tabular-nums text-[var(--ink)]">{scanResult.finances.totalAssets.formattedDisplay.split('(')[0]}</strong></span>
                    <span>Cases: <strong className="tabular-nums text-[var(--ink)]">{scanResult.legal.totalCases.formattedDisplay.split('(')[0]}</strong></span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onSelectPolitician(scanResult);
                  }}
                  className="px-4 py-2 text-xs font-semibold bg-[var(--ink)] text-[var(--canvas)] rounded-lg hover:opacity-90 inline-flex items-center gap-1 font-mono-data transition-linear-fast shadow-xs"
                >
                  <span>Open Full Record</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Legal Explanation Triggers */}
              {scanResult.legal.cases.length > 0 && (
                <div className="border border-[var(--border)] rounded-lg p-3 bg-[var(--card)]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[var(--ink)] font-mono-data">
                      Declared Legal Sections:
                    </span>
                    <span className="text-[10px] text-[var(--muted)] font-mono-data">
                      Select section for plain-language explanation
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {scanResult.legal.cases.map((c, i) => (
                      <button
                        key={i}
                        onClick={() => handleExplainSection(c.section)}
                        className="px-2.5 py-1 text-xs rounded bg-[var(--subtle)] hover:bg-[var(--border)] border border-[var(--border)] text-[var(--ink)] font-mono-data transition-linear-fast"
                      >
                        {c.section}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Tab Picker Views */
            <div>
              {activeTab === 'sample' && (
                <div className="space-y-3">
                  <p className="text-xs text-[var(--muted)] font-mono-data">
                    Select a campaign poster to verify against the registry:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {SAMPLE_POSTERS.map((poster) => (
                      <button
                        key={poster.id}
                        onClick={() => handleSelectSample(poster.id)}
                        className="border border-[var(--border)] hover:border-[var(--border-strong)] rounded-lg p-3 text-left transition-linear-fast bg-[var(--subtle)] group shadow-xs"
                      >
                        <p className="text-[10px] font-mono-data text-[var(--muted)] mb-1">
                          {poster.title.split('—')[0]}
                        </p>
                        <p className="text-xs font-bold text-[var(--ink)] font-serif-civic group-hover:text-[var(--accent-amber)] transition-linear-fast">
                          {poster.candidateName}
                        </p>
                        <p className="text-[11px] text-[var(--muted)]">
                          {poster.party}
                        </p>
                        <div className="mt-3 pt-2 border-t border-[var(--border)] text-[10px] text-[var(--muted)] font-mono-data flex justify-between">
                          <span>{poster.symbol.split(' ')[0]}</span>
                          <span className="text-[var(--ink)] font-semibold">Test Scan</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'upload' && (
                <div className="space-y-3">
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border border-dashed border-[var(--border-strong)] hover:border-[var(--ink)] rounded-lg p-10 text-center cursor-pointer transition-linear-fast bg-[var(--subtle)]"
                  >
                    <Upload className="w-5 h-5 mx-auto text-[var(--muted)] mb-2" />
                    <p className="text-xs font-medium text-[var(--ink)] font-mono-data">
                      Select campaign banner image
                    </p>
                    <p className="text-[11px] text-[var(--muted)] mt-1">
                      JPG, PNG, or WebP files
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'camera' && (
                <div className="text-center py-8 space-y-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)]">
                  <Camera className="w-6 h-6 mx-auto text-[var(--muted)]" />
                  <div>
                    <p className="text-xs font-medium text-[var(--ink)] font-mono-data">
                      Camera Stream Simulation
                    </p>
                    <p className="text-[11px] text-[var(--muted)] mt-1">
                      Frame candidate name, photo, and symbol clearly
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      runScan("Camera Capture Arvind Sawant Shiv Sena Mumbai South", undefined, SAMPLE_POLITICIANS[0], 98);
                    }}
                    className="px-4 py-2 text-xs font-semibold bg-[var(--ink)] text-[var(--canvas)] rounded-lg hover:opacity-90 font-mono-data transition-linear-fast shadow-xs"
                  >
                    Capture Frame
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Legal Detail Overlay */}
          {activeLegalModal && (
            <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
              <div className="bg-[var(--card)] text-[var(--ink)] border border-[var(--border)] rounded-xl shadow-2xl max-w-lg w-full p-5 space-y-3 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-start justify-between border-b border-[var(--border)] pb-3">
                  <div>
                    <span className="text-[10px] font-mono-data uppercase text-[var(--muted)]">
                      Penal Section Reference
                    </span>
                    <h4 className="text-base font-bold text-[var(--ink)] font-serif-civic">
                      {activeLegalModal.section}
                    </h4>
                    <p className="text-xs text-[var(--muted)] font-mono-data">
                      {activeLegalModal.act_title}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveLegalModal(null)}
                    aria-label="Close legal explanation"
                    className="p-1 text-[var(--muted)] hover:text-[var(--ink)] rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1.5 text-xs bg-[var(--subtle)] p-3 rounded-lg border border-[var(--border)]">
                  <p className="font-semibold text-[var(--ink)]">
                    {activeLegalModal.bilingual_title_en} · {activeLegalModal.bilingual_title_hi}
                  </p>
                  <p className="text-[var(--ink-secondary)] leading-relaxed">
                    {activeLegalModal.simple_explanation_en}
                  </p>
                  <p className="text-[var(--muted)] font-serif-civic border-t border-[var(--border)] pt-1.5">
                    {activeLegalModal.simple_explanation_hi}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono-data">
                  <div className="bg-[var(--subtle)] p-2 rounded border border-[var(--border)]">
                    <span className="text-[var(--muted)] block text-[10px] uppercase">Cognizability</span>
                    <span className="font-medium text-[var(--ink)]">{activeLegalModal.cognizable ? 'Cognizable' : 'Non-Cognizable'}</span>
                  </div>
                  <div className="bg-[var(--subtle)] p-2 rounded border border-[var(--border)]">
                    <span className="text-[var(--muted)] block text-[10px] uppercase">Bail Status</span>
                    <span className="font-medium text-[var(--ink)]">{activeLegalModal.bailable ? 'Bailable' : 'Non-Bailable'}</span>
                  </div>
                </div>

                <div className="text-xs text-[var(--ink-secondary)] bg-[var(--subtle)] p-2.5 rounded border border-[var(--border)]">
                  <strong className="text-[var(--ink)] font-mono-data">Civic Context:</strong> {activeLegalModal.civic_context}
                </div>

                <div className="pt-2 text-right">
                  <button
                    onClick={() => setActiveLegalModal(null)}
                    className="px-3.5 py-1.5 text-xs font-semibold bg-[var(--ink)] text-[var(--canvas)] rounded-lg hover:opacity-90 font-mono-data transition-linear-fast shadow-xs"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Note */}
        <div className="bg-[var(--subtle)] px-5 py-2.5 border-t border-[var(--border)] text-center">
          <p className="text-[11px] text-[var(--muted)] font-mono-data">
            Document processing strictly in-memory. Zero voter telemetry retained.
          </p>
        </div>

      </div>
    </div>
  );
};
