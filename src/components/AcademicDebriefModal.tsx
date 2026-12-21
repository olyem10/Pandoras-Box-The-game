import React, { useEffect, useState } from 'react';
import { CompletedCaseRecord, SbaQuizResult } from '../types/clinical';
import { getDepartmentById } from '../data/departments';
import { formatTaka } from '../utils/currency';
import { SbaQuizPanel } from './SbaQuizPanel';
import {
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Download,
  X,
  ClipboardCheck,
  GraduationCap,
  Clock,
  ShieldAlert,
} from 'lucide-react';

interface AcademicDebriefModalProps {
  record: CompletedCaseRecord;
  initialTab?: 'sba' | 'debrief' | 'monograph';
  onSaveSbaResult?: (recordId: string, result: SbaQuizResult) => void;
  onClose: () => void;
}

export const AcademicDebriefModal: React.FC<AcademicDebriefModalProps> = ({
  record,
  initialTab = 'sba',
  onSaveSbaResult,
  onClose,
}) => {
  const [activeView, setActiveView] = useState<'sba' | 'debrief' | 'monograph'>(initialTab);
  const dept = getDepartmentById(record.departmentId);
  const { academicDebrief, nelsonRef, textbookMonograph } = record.caseData;

  useEffect(() => {
    setActiveView(initialTab);
  }, [record.id, initialTab]);

  const wrongDecisions = record.wrongDecisions ?? [];
  const totalStabilityPenalty = wrongDecisions.reduce((sum, ev) => sum + Math.abs(ev.stabilityPenalty), 0);

  const handleExportReport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      platform: 'Pandoras Box The Game — Victoria Pediatric Hospital (Nelson Part XIV & XXI)',
      caseSummary: {
        patient: record.patientName,
        diagnosis: record.diagnosisName,
        icd10: record.icd10,
        department: dept.name,
        outcome: record.outcome,
        deathCause: record.deathCause ?? null,
        mode: record.mode,
      },
      nelsonReference: nelsonRef,
      clinicalPerformance: record.scores,
      stewardship: {
        testsOrdered: record.testsOrderedCount,
        keyTestsOrdered: record.necessaryTestsOrdered,
        totalKeyTests: record.totalKeyTests,
        diagnosticBudgetBdt: record.diagnosticBudgetBdt ?? null,
        diagnosticSpentBdt: record.diagnosticSpentBdt ?? null,
        harmEvents: record.harmEventsCount,
        wrongDecisionsCount: record.wrongDecisionsCount ?? wrongDecisions.length,
        wrongDecisions,
        durationSeconds: record.timeSeconds,
      },
      sbaQuizResult: record.sbaResult ?? null,
      academicDebrief,
      textbookMonograph,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pandoras-box-case-${record.icd10.replace(/\./g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2537]/50 backdrop-blur-xs p-2.5 sm:p-4">
      <div className="bg-white border border-[#DCE4EC] rounded-xl max-w-3xl w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#DCE4EC] flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B] mb-1">
              <span
                className={`font-semibold ${
                  record.outcome === 'DECEASED' ? 'text-[#C81E1E]' : 'text-[#047857]'
                }`}
              >
                {record.outcome === 'DECEASED'
                  ? record.deathCause === 'TIMEOUT'
                    ? 'MORTALITY REVIEW (TIMEOUT)'
                    : 'MORTALITY REVIEW (INSTABILITY)'
                  : 'CASE RESOLVED'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{dept.name}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{record.icd10}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#0D7A6F]">
                Nelson {nelsonRef.chapter} ({nelsonRef.pages})
              </span>
              <span aria-hidden="true">·</span>
              <span>{record.mode === 'ACADEMIC_OSCE' ? 'Academic OSCE' : 'Clinical Shift'}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0F2537] leading-snug">{record.diagnosisName}</h2>
            <p className="text-xs text-[#475569] mt-0.5">
              Patient: {record.patientName} ({record.caseData.patientProfile.ageDisplay}, {record.caseData.patientProfile.sex}) · Case Time: {record.timeSeconds}s
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close debrief"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F2537] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3-Tab Segmented Sub-Tab Switcher */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#F8FAFC] border-b border-[#DCE4EC] shrink-0">
          <div className="grid grid-cols-3 gap-1 p-1 bg-[#E2E8F0]/70 rounded-lg max-w-2xl">
            <button
              type="button"
              onClick={() => setActiveView('sba')}
              className={`min-h-[42px] px-2 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                activeView === 'sba'
                  ? 'bg-white text-[#0D7A6F] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F2537]'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {record.sbaResult
                  ? `SBA Quiz (${record.sbaResult.correct}/${record.sbaResult.total})`
                  : 'SBA Quiz (5 Options)'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveView('debrief')}
              className={`min-h-[42px] px-2 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                activeView === 'debrief'
                  ? 'bg-white text-[#0F2537] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F2537]'
              }`}
            >
              <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">OSCE &amp; Pearls</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveView('monograph')}
              className={`min-h-[42px] px-2 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                activeView === 'monograph'
                  ? 'bg-white text-[#0D7A6F] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F2537]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Nelson Monograph</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 space-y-5 sm:space-y-6">
          {activeView === 'sba' ? (
            <SbaQuizPanel
              key={record.id}
              caseData={record.caseData}
              existingResult={record.sbaResult}
              onSaveResult={(result) => onSaveSbaResult?.(record.id, result)}
            />
          ) : activeView === 'debrief' ? (
            <>
              {/* Quantitative Clinical Rubric Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pb-5 border-b border-[#E2E8F0]">
                <div>
                  <div className="text-xs text-[#64748B]">Overall Score</div>
                  <div className="font-mono text-2xl font-bold text-[#0F2537] tabular-nums mt-0.5">
                    {record.scores.total}
                    <span className="text-xs font-normal text-[#64748B]">/100</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#64748B]">History & Exam</div>
                  <div className="font-mono text-lg font-semibold text-[#0F2537] tabular-nums mt-1">
                    {record.scores.historyAndExam}/20
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#64748B]">Stewardship</div>
                  <div className="font-mono text-lg font-semibold text-[#0F2537] tabular-nums mt-1">
                    {record.scores.diagnosticStewardship}/25
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#64748B]">ICD-10 Accuracy</div>
                  <div className="font-mono text-lg font-semibold text-[#0F2537] tabular-nums mt-1">
                    {record.scores.diagnosisAccuracy}/30
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#64748B]">Treatment Safety</div>
                  <div className="font-mono text-lg font-semibold text-[#0F2537] tabular-nums mt-1">
                    {record.scores.treatmentSafety}/25
                  </div>
                </div>
              </div>

              {/* Stewardship Summary */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#334155]">
                <span className="flex items-center gap-1.5">
                  {record.correctDiagnosis ? (
                    <CheckCircle2 className="w-4 h-4 text-[#047857]" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-[#C81E1E]" />
                  )}
                  <span>
                    Primary Diagnosis: <strong>{record.correctDiagnosis ? 'Correct' : 'Incorrect'}</strong>
                  </span>
                </span>
                <span className="tabular-nums">
                  Key Investigations Ordered:{' '}
                  <strong>
                    {record.necessaryTestsOrdered}/{record.totalKeyTests}
                  </strong>{' '}
                  (Total ordered: {record.testsOrderedCount})
                </span>
                <span className="tabular-nums">
                  Adverse Safety Events: <strong>{record.harmEventsCount}</strong>
                </span>
                {record.diagnosticBudgetBdt !== undefined && (
                  <span className="tabular-nums font-mono text-[#0D7A6F]">
                    Diagnostic Spend:{' '}
                    <strong>
                      {formatTaka(record.diagnosticSpentBdt ?? 0)} / {formatTaka(record.diagnosticBudgetBdt)}
                    </strong>
                  </span>
                )}
                {record.deathCause && (
                  <span className="flex items-center gap-1 text-[#C81E1E] font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      Cause of Death: {record.deathCause === 'TIMEOUT' ? 'Countdown Expired' : '0% Stability Collapse'}
                    </span>
                  </span>
                )}
              </div>

              {/* Wrong Clinical Decisions Penalty Audit */}
              {wrongDecisions.length > 0 && (
                <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#991B1B]">
                    <span className="flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>Clinical Errors &amp; Stability Penalties ({wrongDecisions.length})</span>
                    </span>
                    <span className="font-mono tabular-nums">-{totalStabilityPenalty}% total</span>
                  </div>
                  <ul className="space-y-1.5">
                    {wrongDecisions.map((ev) => (
                      <li
                        key={ev.id}
                        className="flex items-start justify-between gap-3 text-xs text-[#7F1D1D] bg-white/80 rounded-lg px-2.5 py-1.5 border border-[#FECACA]"
                      >
                        <span>
                          <strong className="font-semibold">{ev.action}:</strong> {ev.reason}
                        </span>
                        <span className="font-mono font-bold text-[#C81E1E] tabular-nums shrink-0">
                          {ev.stabilityPenalty}%
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Academic Pathophysiology & Diagnostic Criteria */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#0F2537] mb-1.5">Pathophysiology</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">{academicDebrief.pathophysiology}</p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#0F2537] mb-1.5">Diagnostic Criteria & Scoring</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">{academicDebrief.diagnosticCriteria}</p>
                  {academicDebrief.scoringSystem && (
                    <p className="text-xs font-mono text-[#0D7A6F] mt-1.5">
                      Clinical Score: {academicDebrief.scoringSystem}
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#0F2537] mb-2">
                    High-Yield Clinical Pearls for Pediatric Grand Rounds
                  </h3>
                  <ul className="space-y-2 text-sm text-[#1E293B]">
                    {academicDebrief.clinicalPearls.map((pearl, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-mono text-xs font-semibold text-[#0D7A6F] mt-1">
                          0{idx + 1}.
                        </span>
                        <span>{pearl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#0D7A6F] shrink-0" />
                    <span>Evidence Reference: {academicDebrief.guidelineReference}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveView('sba')}
                      className="font-semibold text-[#0F2537] hover:text-[#0D7A6F] hover:underline cursor-pointer"
                    >
                      5-Option Academic SBA Quiz →
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveView('monograph')}
                      className="font-semibold text-[#0D7A6F] hover:underline cursor-pointer"
                    >
                      Read Full Disease Monograph →
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-5">
              {/* Textbook Citation Banner */}
              <div className="bg-[#F8FAFC] border border-[#DCE4EC] rounded-lg p-4">
                <div className="text-xs font-mono text-[#0D7A6F] font-semibold">
                  {nelsonRef.bookTitle}
                </div>
                <div className="text-xs text-[#475569] mt-1">
                  {nelsonRef.part} · {nelsonRef.chapter} · {nelsonRef.pages} · Chapter Author: {nelsonRef.author}
                </div>
              </div>

              {/* 6-Part Complete Disease Monograph */}
              <div className="space-y-4">
                <section>
                  <h3 className="text-sm font-semibold text-[#0F2537] mb-1">1. Epidemiology & Etiology</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {textbookMonograph.epidemiologyAndEtiology}
                  </p>
                </section>
                <section className="pt-3 border-t border-[#F1F5F9]">
                  <h3 className="text-sm font-semibold text-[#0F2537] mb-1">2. Pathogenesis & Renal Pathology</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {textbookMonograph.pathogenesisAndPathology}
                  </p>
                </section>
                <section className="pt-3 border-t border-[#F1F5F9]">
                  <h3 className="text-sm font-semibold text-[#0F2537] mb-1">3. Clinical Manifestations</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {textbookMonograph.clinicalManifestations}
                  </p>
                </section>
                <section className="pt-3 border-t border-[#F1F5F9]">
                  <h3 className="text-sm font-semibold text-[#0F2537] mb-1">4. Diagnostic Workup & Criteria</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {textbookMonograph.diagnosticWorkup}
                  </p>
                </section>
                <section className="pt-3 border-t border-[#F1F5F9]">
                  <h3 className="text-sm font-semibold text-[#0F2537] mb-1">5. Management & Pediatric Dosing</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {textbookMonograph.managementAndDosing}
                  </p>
                </section>
                <section className="pt-3 border-t border-[#F1F5F9]">
                  <h3 className="text-sm font-semibold text-[#0F2537] mb-1">6. Complications & Prognosis</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {textbookMonograph.complicationsAndPrognosis}
                  </p>
                </section>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-[#F8FAFC] border-t border-[#DCE4EC] flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 pb-safe">
          <button
            type="button"
            onClick={handleExportReport}
            className="w-full sm:w-auto min-h-[44px] px-4 py-2 text-xs font-semibold text-[#0F2537] bg-white border border-[#CBD5E1] hover:bg-[#F1F5F9] rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Case Report (JSON)</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto min-h-[44px] px-5 py-2 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] rounded-lg transition-colors cursor-pointer"
          >
            Return to Hospital Floor
          </button>
        </div>
      </div>
    </div>
  );
};
