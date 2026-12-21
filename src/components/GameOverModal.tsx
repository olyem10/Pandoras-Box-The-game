import React from 'react';
import {
  AlertTriangle,
  Clock,
  GraduationCap,
  HeartCrack,
  RotateCcw,
  RefreshCw,
  Skull,
} from 'lucide-react';
import { CompletedCaseRecord, LanguageCode } from '../types/clinical';

interface GameOverModalProps {
  record: CompletedCaseRecord;
  lang: LanguageCode;
  casesSolvedInShift: number;
  onOpenDebriefAndSba: () => void;
  onRetryCase: () => void;
  onStartNewShift: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  record,
  lang,
  casesSolvedInShift,
  onOpenDebriefAndSba,
  onRetryCase,
  onStartNewShift,
}) => {
  const isTimeout = record.deathCause === 'TIMEOUT';
  const wrongDecisions = record.wrongDecisions ?? [];
  const totalPenalty = wrongDecisions.reduce((acc, ev) => acc + Math.abs(ev.stabilityPenalty), 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-5 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border-2 border-rose-300 bg-[#FCFFFE] shadow-2xl">
        {/* Mortality Banner */}
        <div className="bg-rose-950 text-white px-5 py-5 sm:px-6 border-b border-rose-800">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-600/30 border border-rose-400/50">
              <Skull className="h-6 w-6 text-rose-200" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-300">
                {lang === 'bn'
                  ? 'গেম ওভার — ক্লিনিক্যাল মর্টালিটি ইভেন্ট'
                  : 'GAME OVER — CLINICAL MORTALITY EVENT'}
              </div>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-white leading-tight">
                {lang === 'bn'
                  ? `${record.patientName} মারা গেছেন`
                  : `Patient Expired: ${record.patientName}`}
              </h2>
              <div className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-rose-100">
                {isTimeout ? (
                  <>
                    <Clock className="h-4 w-4 text-amber-300 shrink-0" />
                    <span>
                      {lang === 'bn'
                        ? 'নির্ধারিত সময়সীমা শেষ (00:00) — সময়ের মধ্যে ডায়াগনোসিস ও মূল ট্রিটমেন্ট সম্পন্ন হয়নি'
                        : 'Diagnostic & Treatment Time Limit Expired (00:00)'}
                    </span>
                  </>
                ) : (
                  <>
                    <HeartCrack className="h-4 w-4 text-rose-300 shrink-0" />
                    <span>
                      {lang === 'bn'
                        ? 'রোগীর স্টেবিলিটি ০%-এ নেমে এসেছে — কার্ডিওপালমোনারি অ্যারেস্ট'
                        : 'Physiologic Stability Collapsed to 0% — Cardiopulmonary Arrest'}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* True Diagnosis Reveal */}
          <div className="rounded-xl border border-[#C7E4DF] bg-[#F2FAF9] p-4 space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0D7A6F]">
              Autopsy & Confirmed Diagnosis (Nelson 22nd Ed.)
            </div>
            <div className="text-base sm:text-lg font-bold text-[#142C30]">
              {record.diagnosisName}{' '}
              <span className="font-mono text-sm text-[#0D7A6F]">({record.icd10})</span>
            </div>
            <div className="text-xs text-[#4C6B70]">
              {record.caseData.nelsonRef.chapter} · {record.caseData.nelsonRef.pages} ·{' '}
              Shift Cases Mastered Before Mortality:{' '}
              <span className="font-bold font-mono tabular-nums text-[#142C30]">
                {casesSolvedInShift}
              </span>
            </div>
          </div>

          {/* Wrong Decisions & Stability Penalty Audit */}
          <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-900">
                <AlertTriangle className="h-4 w-4 text-rose-600" />
                <span>Mortality Audit: Clinical Errors & Stability Penalties</span>
              </div>
              <span className="font-mono text-xs font-bold tabular-nums text-rose-800">
                {wrongDecisions.length} Error{wrongDecisions.length === 1 ? '' : 's'}
                {totalPenalty > 0 ? ` (−${totalPenalty}% Stability)` : ''}
              </span>
            </div>

            {wrongDecisions.length === 0 ? (
              <p className="text-xs text-rose-900/80 leading-relaxed">
                No iatrogenic errors were recorded, but definitive ICD-10 diagnosis and core
                life-saving therapy were not completed before the clinical countdown expired.
              </p>
            ) : (
              <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                {wrongDecisions.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-lg border border-rose-200/80 bg-white px-3 py-2 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-rose-950">
                        [{ev.category}] {ev.action}
                      </div>
                      <div className="text-[11.5px] text-[#4C6569] leading-snug mt-0.5">
                        {ev.reason}
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-bold tabular-nums text-rose-700">
                      {ev.stabilityPenalty}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <button
              type="button"
              onClick={onOpenDebriefAndSba}
              className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#0D7A6F] hover:bg-[#0A635A] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <GraduationCap className="h-4 w-4 shrink-0" />
              <span>Debrief & 5-Option SBA</span>
            </button>

            <button
              type="button"
              onClick={onRetryCase}
              className="min-h-[48px] px-4 py-2.5 rounded-xl border border-[#B5DAD4] bg-[#EAF6F5] hover:bg-[#DAF0ED] text-[#123034] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 shrink-0" />
              <span>Retry This Case</span>
            </button>

            <button
              type="button"
              onClick={onStartNewShift}
              className="min-h-[48px] px-4 py-2.5 rounded-xl border border-rose-300 bg-white hover:bg-rose-50 text-rose-900 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="h-4 w-4 shrink-0" />
              <span>Start New Shift</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
