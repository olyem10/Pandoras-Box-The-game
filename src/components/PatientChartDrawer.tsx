import React, { useState } from 'react';
import {
  ActivePatient,
  DepartmentId,
  ExamId,
  GameMode,
  InvestigationCategory,
  LanguageCode,
} from '../types/clinical';
import { DEPARTMENTS, getDepartmentById, getRoomById } from '../data/departments';
import { INVESTIGATIONS, PHYSICAL_EXAMS, getInvestigationById } from '../data/investigations';
import { getFallbackInvestigationResult } from '../data/clinicalCases';
import { EcgVisualizer } from './EcgVisualizer';
import { t } from '../utils/i18n';
import { formatTaka } from '../utils/currency';
import {
  Stethoscope,
  FlaskConical,
  ClipboardCheck,
  Syringe,
  ArrowRightLeft,
  AlertTriangle,
  CheckCircle2,
  X,
  Clock,
  BookOpen,
  Lock,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Wallet,
} from 'lucide-react';

function formatCountdown(seconds: number): string {
  const safe = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface PatientChartDrawerProps {
  patient: ActivePatient;
  gameMode: GameMode;
  budget: number;
  lang: LanguageCode;
  onClose: () => void;
  onPerformExam: (patientId: string, examId: ExamId) => void;
  onOrderInvestigation: (patientId: string, investigationId: string) => void;
  onTransferDepartment: (patientId: string, targetDept: DepartmentId) => void;
  onConfirmDiagnosis: (patientId: string, icd10: string) => void;
  onApplyTreatment: (patientId: string, treatmentId: string) => void;
  onUpdateNotes: (patientId: string, notes: string) => void;
  onCompleteCase: (patientId: string) => void;
}

type ChartTab = 'exam' | 'workup' | 'diagnosis' | 'treatment' | 'reference';

export const PatientChartDrawer: React.FC<PatientChartDrawerProps> = ({
  patient,
  gameMode,
  budget,
  lang,
  onClose,
  onPerformExam,
  onOrderInvestigation,
  onTransferDepartment,
  onConfirmDiagnosis,
  onApplyTreatment,
  onUpdateNotes,
  onCompleteCase,
}) => {
  const [activeTab, setActiveTab] = useState<ChartTab>('exam');
  const [invFilter, setInvFilter] = useState<'ALL' | InvestigationCategory>('ALL');
  const [pendingDiagnosis, setPendingDiagnosis] = useState<string>(patient.selectedDiagnosisIcd10 || '');
  const [revealedRefIds, setRevealedRefIds] = useState<Record<string, boolean>>({});
  const [penaltyLogExpanded, setPenaltyLogExpanded] = useState(false);

  const { caseData, vitalsLive } = patient;
  const currentDept = getDepartmentById(patient.currentDepartment);
  const currentRoom = getRoomById(patient.currentRoomId);

  const stabilityLabel =
    patient.stability < 35 ? 'CRITICAL' : patient.stability < 68 ? 'UNSTABLE' : 'STABLE';
  const stabilityTextColor =
    patient.stability < 35 ? 'text-[#C81E1E]' : patient.stability < 68 ? 'text-[#B45309]' : 'text-[#047857]';
  const stabilityBarColor =
    patient.stability < 35 ? 'bg-[#C81E1E]' : patient.stability < 68 ? 'bg-[#D97706]' : 'bg-[#059669]';

  const requiredTreatments = caseData.treatments.filter((tr) => tr.isRequired);
  const completedRequiredCount = requiredTreatments.filter((tr) =>
    patient.appliedTreatments.includes(tr.id)
  ).length;
  const readyForDischarge = patient.diagnosisLocked && completedRequiredCount === requiredTreatments.length;

  const timeRemainingSec = Math.max(0, patient.timeRemainingSec);
  const timeLimitSec = Math.max(1, patient.timeLimitSec);
  const timeProgressPct = Math.max(0, Math.min(100, (timeRemainingSec / timeLimitSec) * 100));
  const timerStateLabel = readyForDischarge
    ? 'STABILIZED'
    : timeRemainingSec <= 30
      ? 'TIME CRITICAL'
      : timeRemainingSec <= 60
        ? 'TIME LOW'
        : 'ON CLOCK';
  const timerTextColor = readyForDischarge
    ? 'text-[#047857]'
    : timeRemainingSec <= 30
      ? 'text-[#C81E1E]'
      : timeRemainingSec <= 60
        ? 'text-[#B45309]'
        : 'text-[#0D7A6F]';
  const timerBarColor = readyForDischarge
    ? 'bg-[#059669]'
    : timeRemainingSec <= 30
      ? 'bg-[#C81E1E]'
      : timeRemainingSec <= 60
        ? 'bg-[#D97706]'
        : 'bg-[#0D7A6F]';

  const wrongDecisions = patient.wrongDecisions ?? [];
  const totalPenaltyPct = wrongDecisions.reduce((acc, ev) => acc + Math.abs(ev.stabilityPenalty), 0);

  const diagnosticBudgetBdt = Math.max(0, patient.diagnosticBudgetBdt ?? 0);
  const diagnosticSpentBdt = Math.max(0, patient.diagnosticSpentBdt ?? 0);
  const remainingCaseBudget = Math.max(0, diagnosticBudgetBdt - diagnosticSpentBdt);
  const budgetRemainingPct =
    diagnosticBudgetBdt > 0
      ? Math.max(0, Math.min(100, (remainingCaseBudget / diagnosticBudgetBdt) * 100))
      : 0;
  const budgetTextColor =
    budgetRemainingPct <= 15
      ? 'text-[#C81E1E]'
      : budgetRemainingPct <= 35
        ? 'text-[#B45309]'
        : 'text-[#0D7A6F]';
  const budgetBarColor =
    budgetRemainingPct <= 15
      ? 'bg-[#C81E1E]'
      : budgetRemainingPct <= 35
        ? 'bg-[#D97706]'
        : 'bg-[#0D7A6F]';

  const filteredInvestigations = INVESTIGATIONS.filter((inv) =>
    invFilter === 'ALL' ? true : inv.category === invFilter
  );

  // Ordered investigations first so results are effortless to review
  const completedInvIds = Object.values(patient.orderedInvestigations)
    .filter((o) => o.status === 'COMPLETE')
    .map((o) => o.id);

  return (
    <aside className="fixed inset-0 z-30 lg:static lg:inset-auto lg:z-auto w-full lg:w-[480px] xl:w-[520px] bg-white lg:border-l border-[#DCE4EC] flex flex-col h-[100dvh] lg:h-full shrink-0 overflow-hidden">
      {/* Chart Header */}
      <div className="px-3.5 sm:px-5 py-3 sm:py-4 border-b border-[#DCE4EC] shrink-0">
        <div className="flex items-start justify-between gap-2.5 sm:gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-[#64748B] mb-1">
              <span className={`font-semibold ${caseData.acuity === 'CRITICAL' ? 'text-[#C81E1E]' : caseData.acuity === 'URGENT' ? 'text-[#B45309]' : 'text-[#047857]'}`}>
                {caseData.acuity}
              </span>
              <span aria-hidden="true">·</span>
              <span>{caseData.patientProfile.arrivalMethod}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{currentDept.name}</span>
              {currentRoom && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="font-mono text-[#0F2537]">{currentRoom.shortCode}</span>
                </>
              )}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[#0F2537] leading-snug">
              {caseData.patientProfile.name}{' '}
              <span className="font-normal text-[#475569] text-xs sm:text-sm tabular-nums">
                ({caseData.patientProfile.ageDisplay}, {caseData.patientProfile.sex}
                {caseData.patientProfile.weightKg ? ` · ${caseData.patientProfile.weightKg} kg` : ''}
                {caseData.patientProfile.heightCm ? ` · ${caseData.patientProfile.heightCm} cm` : ''})
              </span>
            </h2>
            <p className="text-xs text-[#334155] mt-1 leading-relaxed">
              {caseData.patientProfile.chiefComplaint}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close patient chart"
            className="min-h-[40px] sm:min-h-0 px-2.5 sm:p-1.5 rounded-lg sm:rounded-md bg-[#F1F5F9] sm:bg-transparent text-[#0F2537] sm:text-[#64748B] hover:bg-[#E2E8F0] sm:hover:bg-[#F1F5F9] hover:text-[#0F2537] shrink-0 cursor-pointer flex items-center gap-1 text-xs font-semibold"
          >
            <X className="w-4 h-4" />
            <span className="lg:hidden">Floor</span>
          </button>
        </div>

        {/* Stability Meter, Countdown Timer & Transfer Bar */}
        <div className="mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-[#F1F5F9] space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="min-w-0">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-[#64748B]">Physiologic Stability</span>
                <span className={`font-mono font-semibold tabular-nums ${stabilityTextColor}`}>
                  {Math.round(patient.stability)}% · {stabilityLabel}
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${stabilityBarColor}`}
                  style={{ width: `${Math.max(0, Math.min(100, patient.stability))}%` }}
                />
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-[#64748B] flex items-center gap-1">
                  {readyForDischarge ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#047857] shrink-0" />
                  ) : (
                    <Clock className={`w-3.5 h-3.5 shrink-0 ${timerTextColor}`} />
                  )}
                  <span>{t(lang, 'timeRemaining')}</span>
                </span>
                <span className={`font-mono font-semibold tabular-nums ${timerTextColor}`}>
                  {formatCountdown(timeRemainingSec)} · {timerStateLabel}
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${timerBarColor}`}
                  style={{ width: `${readyForDischarge ? 100 : timeProgressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Per-Patient Minimum Diagnostic Budget Bar (BDT) */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-1 text-xs mb-1">
              <span className="text-[#64748B] flex items-center gap-1">
                <Wallet className={`w-3.5 h-3.5 shrink-0 ${budgetTextColor}`} />
                <span>{t(lang, 'diagnosticBudget')}</span>
              </span>
              <span className={`font-mono font-semibold tabular-nums ${budgetTextColor}`}>
                {formatTaka(remainingCaseBudget)} / {formatTaka(diagnosticBudgetBdt)}{' '}
                <span className="text-[11px] font-normal text-[#64748B]">
                  ({t(lang, 'spentBudget')}: {formatTaka(diagnosticSpentBdt)})
                </span>
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${budgetBarColor}`}
                style={{ width: `${budgetRemainingPct}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 w-full">
            <ArrowRightLeft className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
            <select
              aria-label={t(lang, 'transferDept')}
              value={patient.currentDepartment}
              onChange={(e) => onTransferDepartment(patient.instanceId, e.target.value as DepartmentId)}
              className="flex-1 min-w-0 max-w-full text-xs font-medium bg-[#F8FAFC] border border-[#CBD5E1] rounded-md px-2 py-2 sm:py-1.5 text-[#0F2537] focus:outline-none focus:ring-2 focus:ring-[#0D7A6F]/30 cursor-pointer"
            >
              {DEPARTMENTS.filter(
                (d) => !['radiology', 'clinical_lab', 'biopsy_path', 'genetics_subspec'].includes(d.id)
              ).map((dept) => (
                <option key={dept.id} value={dept.id}>
                  Transfer: {dept.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Live Bedside Vitals Strip */}
      <div className="grid grid-cols-3 sm:grid-cols-6 bg-[#F8FAFC] border-b border-[#DCE4EC] shrink-0 text-center">
        <div className="py-1.5 sm:py-2 px-1 border-r border-b sm:border-b-0 border-[#E2E8F0]">
          <div className="text-[10px] text-[#64748B] font-medium">HR</div>
          <div className={`font-mono text-xs font-semibold tabular-nums mt-0.5 ${vitalsLive.hr > 145 || vitalsLive.hr < 60 ? 'text-[#C81E1E]' : 'text-[#0F2537]'}`}>
            {Math.round(vitalsLive.hr)}
          </div>
        </div>
        <div className="py-1.5 sm:py-2 px-1 border-r border-b sm:border-b-0 border-[#E2E8F0]">
          <div className="text-[10px] text-[#64748B] font-medium">BP</div>
          <div className={`font-mono text-xs font-semibold tabular-nums mt-0.5 ${vitalsLive.sbp < 75 || vitalsLive.sbp > 130 ? 'text-[#C81E1E]' : 'text-[#0F2537]'}`}>
            {Math.round(vitalsLive.sbp)}/{Math.round(vitalsLive.dbp)}
          </div>
        </div>
        <div className="py-1.5 sm:py-2 px-1 sm:border-r border-b sm:border-b-0 border-[#E2E8F0]">
          <div className="text-[10px] text-[#64748B] font-medium">SpO2</div>
          <div className={`font-mono text-xs font-semibold tabular-nums mt-0.5 ${vitalsLive.spo2 < 93 ? 'text-[#C81E1E]' : 'text-[#047857]'}`}>
            {Math.round(vitalsLive.spo2)}%
          </div>
        </div>
        <div className="py-1.5 sm:py-2 px-1 border-r border-[#E2E8F0]">
          <div className="text-[10px] text-[#64748B] font-medium">RR</div>
          <div className={`font-mono text-xs font-semibold tabular-nums mt-0.5 ${vitalsLive.rr > 28 ? 'text-[#B45309]' : 'text-[#0F2537]'}`}>
            {Math.round(vitalsLive.rr)}
          </div>
        </div>
        <div className="py-1.5 sm:py-2 px-1 border-r border-[#E2E8F0]">
          <div className="text-[10px] text-[#64748B] font-medium">Temp</div>
          <div className={`font-mono text-xs font-semibold tabular-nums mt-0.5 ${vitalsLive.temp >= 38.0 ? 'text-[#B45309]' : 'text-[#0F2537]'}`}>
            {vitalsLive.temp.toFixed(1)}°
          </div>
        </div>
        <div className="py-1.5 sm:py-2 px-1">
          <div className="text-[10px] text-[#64748B] font-medium">GCS</div>
          <div className={`font-mono text-xs font-semibold tabular-nums mt-0.5 ${vitalsLive.gcs < 15 ? 'text-[#C81E1E]' : 'text-[#0F2537]'}`}>
            {vitalsLive.gcs}/15
          </div>
        </div>
      </div>

      {/* Wrong Clinical Decisions & Stability Penalty Log */}
      {wrongDecisions.length > 0 && (
        <div className="bg-[#FEF2F2] border-b border-[#FECACA] px-3.5 py-2 shrink-0">
          <button
            type="button"
            onClick={() => setPenaltyLogExpanded((prev) => !prev)}
            className="w-full flex items-center justify-between gap-2 text-xs font-semibold text-[#991B1B] cursor-pointer"
          >
            <span className="flex items-center gap-1.5 min-w-0">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-[#C81E1E]" />
              <span className="truncate">
                {t(lang, 'stabilityPenalty')}: {wrongDecisions.length}{' '}
                {wrongDecisions.length === 1 ? 'error' : 'errors'}
              </span>
            </span>
            <span className="flex items-center gap-1.5 font-mono tabular-nums shrink-0 text-[#C81E1E]">
              <span>-{totalPenaltyPct}%</span>
              {penaltyLogExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </span>
          </button>
          <div className="mt-1.5 space-y-1 max-h-24 overflow-y-auto">
            {(penaltyLogExpanded ? wrongDecisions.slice().reverse() : wrongDecisions.slice(-1)).map((ev) => (
              <div
                key={ev.id}
                className="flex items-start justify-between gap-2 text-[11px] text-[#7F1D1D] leading-snug"
              >
                <span className="min-w-0">
                  <strong>{ev.action}:</strong> {ev.reason}
                </span>
                <span className="font-mono font-bold text-[#C81E1E] tabular-nums shrink-0">
                  {ev.stabilityPenalty}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Clinical Workflow Segmented Tabs */}
      <div className="px-2.5 sm:px-4 py-2 sm:py-2.5 bg-white border-b border-[#DCE4EC] shrink-0">
        <div className="grid grid-cols-5 gap-1 p-1 bg-[#F1F5F9] rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTab('exam')}
            className={`px-1 sm:px-1.5 py-1.5 min-h-[44px] sm:min-h-0 text-[10px] sm:text-[11px] font-semibold rounded-md transition-colors flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 whitespace-nowrap cursor-pointer ${
              activeTab === 'exam' ? 'bg-white text-[#0F2537] shadow-xs' : 'text-[#475569] hover:text-[#0F2537]'
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Exam</span>
            <span className="hidden sm:inline truncate">{t(lang, 'examTab')}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('workup')}
            className={`px-1 sm:px-1.5 py-1.5 min-h-[44px] sm:min-h-0 text-[10px] sm:text-[11px] font-semibold rounded-md transition-colors flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 whitespace-nowrap cursor-pointer ${
              activeTab === 'workup' ? 'bg-white text-[#0F2537] shadow-xs' : 'text-[#475569] hover:text-[#0F2537]'
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Labs</span>
            <span className="hidden sm:inline truncate">{t(lang, 'workupTab')}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('diagnosis')}
            className={`px-1 sm:px-1.5 py-1.5 min-h-[44px] sm:min-h-0 text-[10px] sm:text-[11px] font-semibold rounded-md transition-colors flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 whitespace-nowrap cursor-pointer ${
              activeTab === 'diagnosis' ? 'bg-white text-[#0F2537] shadow-xs' : 'text-[#475569] hover:text-[#0F2537]'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Dx</span>
            <span className="hidden sm:inline truncate">{t(lang, 'diagnosisTab')}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('treatment')}
            className={`px-1 sm:px-1.5 py-1.5 min-h-[44px] sm:min-h-0 text-[10px] sm:text-[11px] font-semibold rounded-md transition-colors flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 whitespace-nowrap cursor-pointer ${
              activeTab === 'treatment' ? 'bg-white text-[#0F2537] shadow-xs' : 'text-[#475569] hover:text-[#0F2537]'
            }`}
          >
            <Syringe className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Tx</span>
            <span className="hidden sm:inline truncate">{t(lang, 'treatmentTab')}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reference')}
            className={`px-1 sm:px-1.5 py-1.5 min-h-[44px] sm:min-h-0 text-[10px] sm:text-[11px] font-semibold rounded-md transition-colors flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 whitespace-nowrap cursor-pointer ${
              activeTab === 'reference' ? 'bg-white text-[#0D7A6F] shadow-xs' : 'text-[#475569] hover:text-[#0F2537]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Nelson</span>
            <span className="hidden sm:inline truncate">{t(lang, 'referenceTab')}</span>
          </button>
        </div>
      </div>

      {/* Scrollable Clinical Tab Content */}
      <div className="flex-1 overflow-y-auto px-3.5 sm:px-5 py-3.5 sm:py-4 space-y-5">
        {/* TAB 1: HISTORY & PHYSICAL EXAM */}
        {activeTab === 'exam' && (
          <>
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3.5">
              <div className="text-xs font-semibold text-[#0F2537] mb-1">Triage Nursing Note</div>
              <p className="text-xs text-[#334155] leading-relaxed">{caseData.patientProfile.triageNote}</p>
            </div>

            {patient.discoveredSymptoms.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-[#0F2537] mb-2">
                  Uncovered Clinical Signs ({patient.discoveredSymptoms.length})
                </div>
                <ul className="space-y-1.5 text-xs text-[#1E293B]">
                  {patient.discoveredSymptoms.map((sym, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#0D7A6F] font-mono mt-0.5">•</span>
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {PHYSICAL_EXAMS.map((exam) => {
                const isDone = patient.completedExams.includes(exam.id);
                const result = caseData.exams[exam.id];
                return (
                  <div key={exam.id} className="py-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#0F2537]">{exam.name}</div>
                        {!isDone && <p className="text-xs text-[#64748B] mt-0.5">{exam.description}</p>}
                      </div>
                      {!isDone ? (
                        <button
                          type="button"
                          onClick={() => onPerformExam(patient.instanceId, exam.id)}
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Perform Exam
                        </button>
                      ) : (
                        <span
                          className={`text-xs font-mono font-semibold whitespace-nowrap shrink-0 ${
                            result.isAbnormal ? 'text-[#B45309]' : 'text-[#047857]'
                          }`}
                        >
                          {result.isAbnormal ? 'ABNORMAL' : 'NORMAL'}
                        </span>
                      )}
                    </div>
                    {isDone && (
                      <p className="text-xs text-[#1E293B] bg-[#F8FAFC] rounded-md p-2.5 mt-2 leading-relaxed border border-[#E2E8F0]">
                        {result.finding}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* TAB 2: DIAGNOSTIC WORKUP (LABS, IMAGING, SPECIALIST) */}
        {activeTab === 'workup' && (
          <>
            {/* Per-Patient Diagnostic Budget Allowance Card */}
            <div className="bg-[#F2FAF9] border border-[#CBE7E3] rounded-lg p-3 space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0F2537] flex items-center gap-1.5">
                  <Wallet className="w-3.5 h-3.5 text-[#0D7A6F] shrink-0" />
                  <span>{t(lang, 'diagnosticBudget')}</span>
                </span>
                <span className={`font-mono font-bold tabular-nums ${budgetTextColor}`}>
                  {t(lang, 'remainingBudget')}: {formatTaka(remainingCaseBudget)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#475569] font-mono tabular-nums">
                <span>
                  {t(lang, 'spentBudget')}: {formatTaka(diagnosticSpentBdt)}
                </span>
                <span>Limit: {formatTaka(diagnosticBudgetBdt)}</span>
              </div>
              <div className="w-full h-1.5 bg-[#DCE4EC] rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${budgetBarColor}`}
                  style={{ width: `${budgetRemainingPct}%` }}
                />
              </div>
            </div>

            {/* Completed Results Section */}
            {completedInvIds.length > 0 && (
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#0F2537]">
                  Completed Diagnostic Reports ({completedInvIds.length})
                </div>
                {completedInvIds.map((invId) => {
                  const def = getInvestigationById(invId);
                  if (!def) return null;
                  const result = caseData.investigations[invId] || getFallbackInvestigationResult(invId);
                  return (
                    <div key={invId} className="border border-[#DCE4EC] rounded-lg p-3.5 bg-white space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0F2537]">{def.name}</span>
                        <span className="text-[11px] font-mono text-[#64748B] shrink-0">{def.category}</span>
                      </div>
                      <p className="text-xs text-[#334155] leading-relaxed">{result.summary}</p>

                      {/* ECG Waveform Strip */}
                      {result.ecgPattern && (
                        <EcgVisualizer pattern={result.ecgPattern} hr={Math.round(vitalsLive.hr)} />
                      )}

                      {/* Structured Lab Table */}
                      {result.metrics && result.metrics.length > 0 && (
                        <div className="overflow-x-auto border-t border-[#F1F5F9] pt-2">
                          <table className="w-full text-xs">
                            <thead>
                              <tr className="text-left text-[11px] text-[#64748B]">
                                <th className="pb-1 font-medium">Analyte</th>
                                <th className="pb-1 font-medium text-right">Result</th>
                                <th className="pb-1 font-medium text-right">Reference</th>
                                <th className="pb-1 font-medium text-right">Flag</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#F1F5F9] font-mono tabular-nums">
                              {result.metrics.map((m, i) => (
                                <tr key={i}>
                                  <td className="py-1 font-sans text-[#0F2537] font-medium">{m.label}</td>
                                  <td className="py-1 text-right font-semibold text-[#0F2537]">
                                    {m.value} <span className="text-[#64748B] font-normal">{m.unit}</span>
                                  </td>
                                  <td className="py-1 text-right text-[#64748B]">{m.reference}</td>
                                  <td
                                    className={`py-1 text-right font-semibold ${
                                      m.flag === 'CRITICAL'
                                        ? 'text-[#C81E1E]'
                                        : m.flag === 'HIGH' || m.flag === 'LOW'
                                          ? 'text-[#B45309]'
                                          : 'text-[#047857]'
                                    }`}
                                  >
                                    {m.flag}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* Radiology / Imaging Structured Findings */}
                      {result.imagingFindings && result.imagingFindings.length > 0 && (
                        <div className="bg-[#0F2537] text-[#F8FAFC] rounded-md p-3 space-y-1">
                          <div className="text-[11px] font-mono text-[#94A3B8]">
                            {result.imagingModality === 'BIOPSY'
                              ? 'RENAL BIOPSY / PATHOLOGY REPORT'
                              : result.imagingModality === 'GENETICS'
                                ? 'GENETICS & SUBSPECIALTY REPORT'
                                : 'RADIOLOGY / IMAGING REPORT'}{' '}
                            · {result.imagingModality}
                          </div>
                          <ul className="space-y-1 text-xs">
                            {result.imagingFindings.map((line, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-[#38BDF8] font-mono">-</span>
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Filter & Order New Investigations */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="text-xs font-semibold text-[#0F2537]">Order Hospital Investigations</div>
                <div className="flex items-center gap-1 bg-[#F1F5F9] p-0.5 rounded-md">
                  {(['ALL', 'LAB', 'IMAGING', 'SPECIALIST'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setInvFilter(cat)}
                      className={`px-2 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                        invFilter === cat ? 'bg-white text-[#0F2537] shadow-xs' : 'text-[#64748B] hover:text-[#0F2537]'
                      }`}
                    >
                      {cat === 'ALL' ? 'All' : cat === 'LAB' ? 'Lab' : cat === 'IMAGING' ? 'Imaging' : 'Specialty'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                {filteredInvestigations.map((inv) => {
                  const state = patient.orderedInvestigations[inv.id];
                  const dept = getDepartmentById(inv.departmentId);
                  const overCaseBudget = inv.cost > remainingCaseBudget;
                  const overHospitalFund = gameMode === 'SHIFT' && budget < inv.cost;
                  return (
                    <div key={inv.id} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#0F2537]">{inv.name}</div>
                        <div className="text-[11px] text-[#64748B] flex items-center gap-1.5 mt-0.5">
                          <span>{dept.name}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-mono tabular-nums ${
                              !state && overCaseBudget ? 'text-[#C81E1E] font-semibold' : ''
                            }`}
                          >
                            {formatTaka(inv.cost)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{inv.durationSec}s</span>
                        </div>
                      </div>

                      {!state ? (
                        <button
                          type="button"
                          disabled={overCaseBudget || overHospitalFund}
                          onClick={() => onOrderInvestigation(patient.instanceId, inv.id)}
                          className="px-3 py-1.5 text-xs font-semibold rounded-md bg-[#F1F5F9] text-[#0F2537] hover:bg-[#0D7A6F] hover:text-white disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {overCaseBudget ? t(lang, 'overCaseBudget') : 'Order'}
                        </button>
                      ) : state.status === 'PENDING' ? (
                        <div className="w-24 shrink-0">
                          <div className="flex items-center justify-between text-[10px] font-mono text-[#0D7A6F] mb-1">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Running
                            </span>
                            <span className="tabular-nums">{Math.round(state.progress)}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#0D7A6F] transition-all duration-150"
                              style={{ width: `${state.progress}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs font-mono font-semibold text-[#047857] shrink-0">
                          REPORTED
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* TAB 3: DIFFERENTIAL & ICD-10 DIAGNOSIS */}
        {activeTab === 'diagnosis' && (
          <div className="space-y-4">
            <div>
              <div className="text-sm font-semibold text-[#0F2537]">
                Differential Diagnosis & ICD-10 Coding
              </div>
              <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                {gameMode === 'ACADEMIC_OSCE'
                  ? 'OSCE Exam Mode active: Diagnostic hints are disabled. Synthesize physical findings, biomarkers, and imaging to lock the exact ICD-10 code.'
                  : 'Review clinical signs and investigation reports, then select the primary ICD-10 diagnosis to unlock targeted definitive therapy.'}
              </p>
            </div>

            {patient.diagnosisLocked && (
              <div
                className={`p-3.5 rounded-lg border text-xs ${
                  patient.diagnosisCorrect
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                    : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                }`}
              >
                <div className="font-semibold flex items-center gap-1.5">
                  {patient.diagnosisCorrect ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    {patient.diagnosisCorrect
                      ? `Confirmed Diagnosis: ${caseData.diagnosisName} (${caseData.icd10})`
                      : `Diagnostic Mismatch — True Pathology: ${caseData.diagnosisName} (${caseData.icd10})`}
                  </span>
                </div>
                {!patient.diagnosisCorrect && (
                  <p className="mt-1.5 leading-relaxed">
                    Peer review updated the working chart to the true diagnosis so you can still stabilize and treat the patient safely.
                  </p>
                )}
              </div>
            )}

            <div className="space-y-2">
              {caseData.differentials.map((diff) => {
                const isSelected = pendingDiagnosis === diff.icd10;
                const isTrue = diff.icd10 === caseData.icd10;
                const dept = getDepartmentById(diff.departmentId);
                return (
                  <button
                    key={diff.icd10}
                    type="button"
                    disabled={patient.diagnosisLocked}
                    onClick={() => setPendingDiagnosis(diff.icd10)}
                    className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer disabled:cursor-default ${
                      patient.diagnosisLocked && isTrue
                        ? 'border-[#059669] bg-[#ECFDF5]'
                        : isSelected
                          ? 'border-[#0D7A6F] bg-[#F0FDFA]'
                          : 'border-[#DCE4EC] bg-white hover:border-[#94A3B8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#0F2537]">{diff.name}</span>
                      <span className="font-mono text-xs text-[#475569] shrink-0">{diff.icd10}</span>
                    </div>
                    <div className="text-xs text-[#64748B] mt-1">
                      Primary Specialty: {dept.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {!patient.diagnosisLocked && (
              <button
                type="button"
                disabled={!pendingDiagnosis}
                onClick={() => onConfirmDiagnosis(patient.instanceId, pendingDiagnosis)}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
              >
                {t(lang, 'confirmDiagnosis')}
              </button>
            )}

            {/* Clinical Assessment Notes (for academic reflection) */}
            <div className="pt-3 border-t border-[#E2E8F0]">
              <label className="block text-xs font-semibold text-[#0F2537] mb-1.5">
                Physician Clinical Reasoning Notes (Included in Case Export)
              </label>
              <textarea
                rows={3}
                value={patient.clinicalNotes}
                onChange={(e) => onUpdateNotes(patient.instanceId, e.target.value)}
                placeholder="Document your differential reasoning, pediatric scoring criteria (e.g., Bedside Schwartz eGFR, KDIGO AKI/CKD, WHO Lupus Class, Urine AG, C3/C4), or bedside impressions..."
                className="w-full text-xs p-2.5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537] focus:outline-none focus:ring-2 focus:ring-[#0D7A6F]/30"
              />
            </div>
          </div>
        )}

        {/* TAB 4: EVIDENCE-BASED TREATMENT & MANAGEMENT */}
        {activeTab === 'treatment' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#475569]">
              <span>Definitive Therapy Progress</span>
              <span className="font-mono font-semibold text-[#0F2537] tabular-nums">
                {completedRequiredCount} / {requiredTreatments.length} Core Orders
              </span>
            </div>

            {patient.harmEvents.length > 0 && (
              <div className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] space-y-2">
                <div className="text-xs font-semibold text-[#991B1B] flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Clinical Safety Alert — Contraindicated Intervention</span>
                </div>
                {patient.harmEvents.map((ev, i) => (
                  <div key={i} className="text-xs text-[#7F1D1D] leading-relaxed">
                    <span className="font-semibold">{ev.treatmentName}:</span> {ev.reason}
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-2.5">
              {caseData.treatments.map((tx) => {
                const isApplied = patient.appliedTreatments.includes(tx.id);
                const needsTransfer =
                  tx.requiredDepartmentId && patient.currentDepartment !== tx.requiredDepartmentId;
                const reqDept = tx.requiredDepartmentId
                  ? getDepartmentById(tx.requiredDepartmentId)
                  : null;

                return (
                  <div
                    key={tx.id}
                    className={`p-3.5 rounded-lg border ${
                      isApplied
                        ? tx.isContraindicated
                          ? 'bg-[#FEF2F2] border-[#FECACA]'
                          : 'bg-[#ECFDF5] border-[#A7F3D0]'
                        : 'bg-white border-[#DCE4EC]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs font-mono text-[#64748B] mb-0.5">
                          {tx.category === 'CONTRAINDICATED' ? 'THERAPEUTIC OPTION' : tx.category}
                          {reqDept ? ` · Requires ${reqDept.name}` : ''}
                        </div>
                        <div className="text-sm font-semibold text-[#0F2537]">{tx.name}</div>
                        <p className="text-xs text-[#475569] mt-1 leading-relaxed">{tx.description}</p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-end gap-2">
                      {isApplied ? (
                        <span
                          className={`text-xs font-mono font-semibold ${
                            tx.isContraindicated ? 'text-[#C81E1E]' : 'text-[#047857]'
                          }`}
                        >
                          {tx.isContraindicated ? 'ADVERSE EVENT LOGGED' : 'ADMINISTERED'}
                        </span>
                      ) : needsTransfer && reqDept ? (
                        <button
                          type="button"
                          onClick={() => onTransferDepartment(patient.instanceId, reqDept.id)}
                          className="px-3 py-1.5 text-xs font-semibold text-[#0F2537] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Transfer to {reqDept.shortCode} First
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onApplyTreatment(patient.instanceId, tx.id)}
                          className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Administer Order
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: NELSON TEXTBOOK REFERENCE & COMPLETE MONOGRAPH */}
        {activeTab === 'reference' && (
          <div className="space-y-4">
            {!patient.diagnosisLocked && gameMode === 'ACADEMIC_OSCE' ? (
              <div className="p-6 rounded-xl border border-[#DCE4EC] bg-[#F8FAFC] text-center space-y-2.5">
                <Lock className="w-6 h-6 text-[#64748B] mx-auto" />
                <div className="text-sm font-semibold text-[#0F2537]">
                  Nelson Textbook Monograph Locked (OSCE Exam Mode)
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  To preserve OSCE diagnostic integrity, the complete Nelson Textbook disease chapter unlocks automatically as soon as you confirm your ICD-10 diagnosis in the Diagnosis tab.
                </p>
              </div>
            ) : !patient.diagnosisLocked && !revealedRefIds[patient.instanceId] ? (
              <div className="p-5 rounded-xl border border-[#DCE4EC] bg-[#F8FAFC] space-y-3">
                <div className="flex items-start gap-2.5">
                  <BookOpen className="w-5 h-5 text-[#0D7A6F] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-[#0F2537]">
                      Complete Nelson Disease Monograph Available
                    </div>
                    <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                      Reading this reference before confirming the diagnosis will reveal the underlying condition. Unlock it now if you are studying in guided academic rounds, or lock your diagnosis first to test yourself.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedRefIds((prev) => ({ ...prev, [patient.instanceId]: true }))
                    }
                    className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] rounded-lg transition-colors cursor-pointer"
                  >
                    Reveal Nelson Monograph Early (Study Mode)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('diagnosis')}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0F2537] bg-white border border-[#CBD5E1] hover:bg-[#F1F5F9] rounded-lg transition-colors cursor-pointer"
                  >
                    Go to Diagnosis Tab First
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="bg-[#F8FAFC] border border-[#DCE4EC] rounded-lg p-3.5 space-y-1">
                  <div className="text-xs font-mono font-semibold text-[#0D7A6F]">
                    {caseData.nelsonRef.bookTitle}
                  </div>
                  <div className="text-xs text-[#475569]">
                    {caseData.nelsonRef.part} · {caseData.nelsonRef.chapter} · {caseData.nelsonRef.pages}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    Chapter Author: {caseData.nelsonRef.author} · ICD-10: <span className="font-mono">{caseData.icd10}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#0F2537]">{caseData.diagnosisName}</h3>
                </div>

                <div className="space-y-4 text-xs text-[#334155] leading-relaxed">
                  <div>
                    <div className="font-semibold text-[#0F2537] mb-1">1. Epidemiology & Etiology</div>
                    <p>{caseData.textbookMonograph.epidemiologyAndEtiology}</p>
                  </div>
                  <div className="pt-3 border-t border-[#F1F5F9]">
                    <div className="font-semibold text-[#0F2537] mb-1">2. Pathogenesis & Renal Pathology</div>
                    <p>{caseData.textbookMonograph.pathogenesisAndPathology}</p>
                  </div>
                  <div className="pt-3 border-t border-[#F1F5F9]">
                    <div className="font-semibold text-[#0F2537] mb-1">3. Clinical Manifestations</div>
                    <p>{caseData.textbookMonograph.clinicalManifestations}</p>
                  </div>
                  <div className="pt-3 border-t border-[#F1F5F9]">
                    <div className="font-semibold text-[#0F2537] mb-1">4. Diagnostic Workup & Criteria</div>
                    <p>{caseData.textbookMonograph.diagnosticWorkup}</p>
                  </div>
                  <div className="pt-3 border-t border-[#F1F5F9]">
                    <div className="font-semibold text-[#0F2537] mb-1">5. Management & Pediatric Dosing</div>
                    <p>{caseData.textbookMonograph.managementAndDosing}</p>
                  </div>
                  <div className="pt-3 border-t border-[#F1F5F9]">
                    <div className="font-semibold text-[#0F2537] mb-1">6. Complications & Prognosis</div>
                    <p>{caseData.textbookMonograph.complicationsAndPrognosis}</p>
                  </div>
                  <div className="pt-3 border-t border-[#E2E8F0]">
                    <div className="font-semibold text-[#0F2537] mb-1.5">High-Yield Board Pearls</div>
                    <ul className="space-y-1.5">
                      {caseData.academicDebrief.clinicalPearls.map((pearl, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono font-semibold text-[#0D7A6F]">0{i + 1}.</span>
                          <span>{pearl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Bottom Action Footer */}
      <div className="px-3.5 sm:px-5 py-3 pb-safe bg-[#F8FAFC] border-t border-[#DCE4EC] shrink-0">
        {readyForDischarge ? (
          <button
            type="button"
            onClick={() => onCompleteCase(patient.instanceId)}
            className="w-full min-h-[44px] py-2.5 px-4 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors cursor-pointer"
          >
            {t(lang, 'dischargePatient')}
          </button>
        ) : (
          <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
            <span className="leading-snug">
              {!patient.diagnosisLocked
                ? 'Step 1: Confirm ICD-10 diagnosis'
                : `Step 2: Core orders (${completedRequiredCount}/${requiredTreatments.length})`}
            </span>
            <button
              type="button"
              onClick={() => setActiveTab(!patient.diagnosisLocked ? 'diagnosis' : 'treatment')}
              className="min-h-[36px] px-2.5 text-[#0D7A6F] font-semibold hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              {!patient.diagnosisLocked ? 'Go to Diagnosis' : 'Go to Treatment'}
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
