import React from 'react';
import { ClinicalCase, CompletedCaseRecord, LanguageCode } from '../types/clinical';
import { getDepartmentById } from '../data/departments';
import { formatTaka } from '../utils/currency';
import { t } from '../utils/i18n';
import { BookOpen, FileText, RotateCcw, Trash2 } from 'lucide-react';

interface AcademicLogPanelProps {
  records: CompletedCaseRecord[];
  totalCurriculumCases?: number;
  lang?: LanguageCode;
  onInspectRecord: (record: CompletedCaseRecord) => void;
  onRepeatCase?: (caseData: ClinicalCase) => void;
  onClearHistory: () => void;
}

export const AcademicLogPanel: React.FC<AcademicLogPanelProps> = ({
  records,
  totalCurriculumCases = 31,
  lang = 'en',
  onInspectRecord,
  onRepeatCase,
  onClearHistory,
}) => {
  const totalCases = records.length;
  const uniqueMastered = new Set(
    records.filter((r) => r.outcome !== 'DECEASED').map((r) => r.caseId)
  ).size;
  const avgScore =
    totalCases > 0 ? Math.round(records.reduce((s, r) => s + r.scores.total, 0) / totalCases) : 0;
  const diagnosticAccuracy =
    totalCases > 0
      ? Math.round((records.filter((r) => r.correctDiagnosis).length / totalCases) * 100)
      : 0;
  const zeroHarmRate =
    totalCases > 0
      ? Math.round((records.filter((r) => r.harmEventsCount === 0).length / totalCases) * 100)
      : 0;
  const sbaRecords = records.filter((r) => Boolean(r.sbaResult));
  const sbaCorrectTotal = sbaRecords.reduce((sum, r) => sum + (r.sbaResult?.correct ?? 0), 0);
  const sbaTotalQs = sbaRecords.reduce((sum, r) => sum + (r.sbaResult?.total ?? 0), 0);
  const sbaAccuracy = sbaTotalQs > 0 ? Math.round((sbaCorrectTotal / sbaTotalQs) * 100) : null;

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE4EC] pb-4 sm:pb-5">
        <div>
          <div className="text-xs font-medium text-[#64748B] mb-1">
            Pandoras Box The Game · Victoria Pediatric Hospital · Nelson Part XIV &amp; XXI Portfolio
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F2537] tracking-tight">
            Academic Clinical Log &amp; Nelson Disease Mastery
          </h1>
          <p className="text-xs sm:text-sm text-[#475569] mt-1 max-w-2xl">
            Track diagnostic accuracy, investigation stewardship, pediatric dosing safety, and review complete Nelson Textbook disease monographs from completed rounds.
          </p>
        </div>

        {totalCases > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="min-h-[40px] px-3.5 py-2 text-xs font-medium text-[#475569] hover:text-[#C81E1E] border border-[#DCE4EC] bg-white rounded-lg transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset Academic Log</span>
          </button>
        )}
      </div>

      {/* 4-Column Academic Performance Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 sm:p-5">
          <div className="text-xs text-[#64748B]">Nelson Curriculum Mastery</div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-[#0F2537] tabular-nums mt-1">
            {uniqueMastered}
            <span className="text-xs sm:text-sm font-normal text-[#64748B]">/{totalCurriculumCases}</span>
          </div>
          <div className="text-xs text-[#64748B] mt-1 tabular-nums">{totalCases} total rounds logged</div>
        </div>
        <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 sm:p-5">
          <div className="text-xs text-[#64748B]">Mean Clinical Rubric</div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-[#0D7A6F] tabular-nums mt-1">
            {avgScore}
            <span className="text-xs sm:text-sm font-normal text-[#64748B]">/100</span>
          </div>
          <div className="text-xs text-[#64748B] mt-1">Exam · Stewardship · Safety</div>
        </div>
        <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 sm:p-5">
          <div className="text-xs text-[#64748B]">ICD-10 Accuracy</div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-[#0F2537] tabular-nums mt-1">
            {diagnosticAccuracy}%
          </div>
          <div className="text-xs text-[#64748B] mt-1">First-attempt diagnosis match</div>
        </div>
        <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 sm:p-5">
          <div className="text-xs text-[#64748B]">Zero-Harm &amp; SBA Mastery</div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-[#047857] tabular-nums mt-1">
            {zeroHarmRate}%
          </div>
          <div className="text-xs text-[#64748B] mt-1 tabular-nums">
            {sbaAccuracy !== null
              ? `SBA Quiz: ${sbaAccuracy}% (${sbaCorrectTotal}/${sbaTotalQs})`
              : 'No contraindicated orders'}
          </div>
        </div>
      </div>

      {/* Case Log Table / Mobile Cards */}
      {totalCases === 0 ? (
        <div className="bg-white border border-[#DCE4EC] rounded-xl p-8 sm:p-12 text-center">
          <BookOpen className="w-8 h-8 text-[#94A3B8] mx-auto mb-3" />
          <h2 className="text-base font-semibold text-[#0F2537]">No Completed Clinical Cases Yet</h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 max-w-md mx-auto">
            Examine, diagnose, and treat a patient on the Hospital Floor to generate your first graded academic debrief and unlock its pathophysiology review.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-[#DCE4EC] rounded-xl overflow-hidden">
          {/* Mobile Card List */}
          <div className="md:hidden divide-y divide-[#E2E8F0]">
            {records.map((rec) => {
              const dept = getDepartmentById(rec.departmentId);
              return (
                <div key={rec.id} className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#0F2537] leading-snug">{rec.diagnosisName}</div>
                      <div className="text-[11px] text-[#64748B] font-mono mt-0.5">
                        {rec.icd10} · {rec.caseData.nelsonRef.chapter} · {rec.patientName}
                      </div>
                    </div>
                    <div className="font-mono text-sm font-bold text-[#0F2537] tabular-nums shrink-0">
                      {rec.scores.total}/100
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="text-xs text-[#475569] flex flex-wrap items-center gap-2">
                      <span>{dept.shortCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{rec.mode === 'ACADEMIC_OSCE' ? 'OSCE' : 'Shift'}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-mono font-semibold ${
                          rec.outcome === 'DECEASED' ? 'text-[#C81E1E]' : 'text-[#047857]'
                        }`}
                      >
                        {rec.outcome}
                        {rec.outcome !== 'DECEASED' ? ' · OVER' : ''}
                      </span>
                      {rec.diagnosticBudgetBdt !== undefined && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-[#0D7A6F] tabular-nums">
                            {formatTaka(rec.diagnosticSpentBdt ?? 0)}/{formatTaka(rec.diagnosticBudgetBdt)}
                          </span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          rec.sbaResult ? 'text-[#0D7A6F]' : 'text-[#64748B]'
                        }`}
                      >
                        {rec.sbaResult
                          ? `SBA ${rec.sbaResult.correct}/${rec.sbaResult.total}`
                          : 'SBA Pending'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {onRepeatCase && (
                        <button
                          type="button"
                          onClick={() => onRepeatCase(rec.caseData)}
                          className="min-h-[38px] inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#0F2537] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{t(lang, 'repeatCase')}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onInspectRecord(rec)}
                        className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0D7A6F] bg-[#F0FDFA] rounded-lg cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Debrief &amp; SBA</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#DCE4EC] text-left text-xs font-semibold text-[#475569]">
                  <th className="py-3 px-4">Diagnosis &amp; ICD-10</th>
                  <th className="py-3 px-4">Specialty</th>
                  <th className="py-3 px-4">Mode</th>
                  <th className="py-3 px-4 text-right">Stewardship</th>
                  <th className="py-3 px-4 text-right">Score</th>
                  <th className="py-3 px-4 text-right">SBA Quiz</th>
                  <th className="py-3 px-4 text-right">Outcome</th>
                  <th className="py-3 px-4 text-right">Debrief</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {records.map((rec) => {
                  const dept = getDepartmentById(rec.departmentId);
                  return (
                    <tr key={rec.id} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-[#0F2537]">{rec.diagnosisName}</div>
                        <div className="text-xs text-[#64748B] font-mono mt-0.5">
                          {rec.icd10} · {rec.caseData.nelsonRef.chapter} ({rec.caseData.nelsonRef.pages}) · {rec.patientName}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#334155]">{dept.name}</td>
                      <td className="py-3.5 px-4 text-xs text-[#64748B]">
                        {rec.mode === 'ACADEMIC_OSCE' ? 'OSCE' : 'Shift'}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs text-[#334155] tabular-nums">
                        <div>
                          {rec.necessaryTestsOrdered}/{rec.totalKeyTests} key ({rec.testsOrderedCount} total)
                        </div>
                        {rec.diagnosticBudgetBdt !== undefined && (
                          <div className="text-[11px] text-[#0D7A6F] mt-0.5">
                            {formatTaka(rec.diagnosticSpentBdt ?? 0)} / {formatTaka(rec.diagnosticBudgetBdt)}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold text-[#0F2537] tabular-nums">
                        {rec.scores.total}/100
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs font-semibold tabular-nums">
                        {rec.sbaResult ? (
                          <span className="text-[#0D7A6F]">
                            {rec.sbaResult.correct}/{rec.sbaResult.total}
                          </span>
                        ) : (
                          <span className="text-[#94A3B8]">Pending</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs font-semibold whitespace-nowrap">
                        <span className={rec.outcome === 'DECEASED' ? 'text-[#C81E1E]' : 'text-[#047857]'}>
                          {rec.outcome}
                          {rec.outcome !== 'DECEASED' ? ' · OVER' : ''}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          {onRepeatCase && (
                            <button
                              type="button"
                              onClick={() => onRepeatCase(rec.caseData)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#0F2537] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-md transition-colors cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>{t(lang, 'repeatCase')}</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onInspectRecord(rec)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0D7A6F] hover:bg-[#F0FDFA] rounded-md transition-colors cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Review</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
