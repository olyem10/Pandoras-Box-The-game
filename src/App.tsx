import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivePatient,
  ClinicalCase,
  CompletedCaseRecord,
  DeathCause,
  DepartmentId,
  ExamId,
  GameMode,
  LanguageCode,
  SbaQuizResult,
  TimerPreset,
  WrongDecisionEvent,
} from './types/clinical';
import {
  ALL_ROOMS,
  DEPARTMENTS,
  getDefaultRoomForDepartment,
  getDepartmentById,
  getRoomById,
} from './data/departments';
import { CLINICAL_CASES } from './data/clinicalCases';
import { getInvestigationById } from './data/investigations';
import { HospitalCanvas } from './components/HospitalCanvas';
import { PatientChartDrawer } from './components/PatientChartDrawer';
import { AcademicDebriefModal } from './components/AcademicDebriefModal';
import { GameOverModal } from './components/GameOverModal';
import { DepartmentsPanel } from './components/DepartmentsPanel';
import { AcademicLogPanel } from './components/AcademicLogPanel';
import { CaseAuthorPanel } from './components/CaseAuthorPanel';
import { TextbookReferencePanel } from './components/TextbookReferencePanel';
import { clinicalAudio, setSoundMuted } from './utils/sound';
import { t } from './utils/i18n';
import { calculateCaseDiagnosticBudget, formatTaka, shuffleArray } from './utils/currency';
import {
  Volume2,
  VolumeX,
  Plus,
  Building2,
  Stethoscope,
  GraduationCap,
  ChevronRight,
  Activity,
  BookOpen,
  X,
  Users,
  Map as MapIcon,
  ClipboardList,
  FilePlus2,
  Clock,
  RotateCcw,
} from 'lucide-react';

type AppScreen = 'TITLE_MENU' | 'PLAYING';
type NavSection = 'floor' | 'departments' | 'reference' | 'academic' | 'author';

const STORAGE_KEYS = {
  RECORDS: 'victoria_ped_records_v2',
  UPGRADES: 'victoria_ped_upgrades_v2',
  BUDGET: 'victoria_ped_budget_bdt_v3',
  CUSTOM_CASES: 'victoria_ped_custom_cases_v2',
  TIMER_PRESET: 'victoria_ped_timer_preset_v1',
};

function getCaseTimeLimitSec(acuity: ClinicalCase['acuity'], preset: TimerPreset): number {
  if (preset === 'STRICT') {
    return acuity === 'CRITICAL' ? 150 : acuity === 'URGENT' ? 180 : 210;
  }
  if (preset === 'EXTENDED') {
    return acuity === 'CRITICAL' ? 360 : acuity === 'URGENT' ? 450 : 540;
  }
  return acuity === 'CRITICAL' ? 240 : acuity === 'URGENT' ? 300 : 360;
}

function formatCountdown(seconds: number): string {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function isPatientTimerFrozen(p: ActivePatient): boolean {
  const req = p.caseData.treatments.filter((tr) => tr.isRequired);
  const reqDone = req.filter((tr) => p.appliedTreatments.includes(tr.id)).length;
  return p.diagnosisLocked && req.length > 0 && reqDone >= req.length;
}

function getRoomSlotTile(roomId: string, slotIndex: number): { x: number; y: number } {
  const room = getRoomById(roomId);
  if (!room) return { x: 4, y: 4 };
  const offsets = [
    { dx: 0, dy: 0 },
    { dx: 1.15, dy: 0.2 },
    { dx: -1.15, dy: 0.2 },
    { dx: 0.55, dy: -0.9 },
    { dx: -0.55, dy: -0.9 },
  ];
  const off = offsets[slotIndex % offsets.length];
  return {
    x: Math.max(room.x + 0.8, Math.min(room.x + room.w - 0.8, room.x + room.w * 0.5 + off.dx)),
    y: Math.max(room.y + 1.1, Math.min(room.y + room.h - 0.8, room.y + room.h * 0.58 + off.dy)),
  };
}

function createActivePatient(caseData: ClinicalCase, timerPreset: TimerPreset): ActivePatient {
  const initialRoom = getDefaultRoomForDepartment(caseData.initialDepartment);
  const timeLimitSec = getCaseTimeLimitSec(caseData.acuity, timerPreset);

  return {
    instanceId: `pt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    caseData,
    currentDepartment: caseData.initialDepartment,
    currentRoomId: initialRoom.id,
    targetRoomId: initialRoom.id,
    x: 2.2,
    y: 14.5,
    status: 'WALKING',
    stability: caseData.acuity === 'CRITICAL' ? 68 : caseData.acuity === 'URGENT' ? 84 : 94,
    timeLimitSec,
    timeRemainingSec: timeLimitSec,
    lowTimeWarned: false,
    diagnosticBudgetBdt: calculateCaseDiagnosticBudget(caseData),
    diagnosticSpentBdt: 0,
    admittedAt: Date.now(),
    completedExams: [],
    discoveredSymptoms: [],
    orderedInvestigations: {},
    selectedDiagnosisIcd10: null,
    diagnosisLocked: false,
    diagnosisCorrect: null,
    appliedTreatments: [],
    harmEvents: [],
    wrongDecisions: [],
    clinicalNotes: '',
    vitalsLive: { ...caseData.vitals },
  };
}

function calculateAcademicScore(patient: ActivePatient, outcome: 'CURED' | 'STABILIZED' | 'DECEASED') {
  const { caseData } = patient;
  // 1. History & Physical Exam (max 20)
  const examsDone = patient.completedExams.length;
  const historyAndExam = Math.min(20, examsDone * 5);

  // 2. Diagnostic Stewardship (max 25)
  const orderedIds = Object.keys(patient.orderedInvestigations);
  const keyIds = caseData.keyInvestigations;
  let diagnosticStewardship = 25;
  let necessaryTestsOrdered = 0;

  if (keyIds.length === 0) {
    // Clinical diagnosis (e.g., Tension Pneumothorax) — penalize delaying with unnecessary scans
    diagnosticStewardship = Math.max(8, 25 - orderedIds.length * 6);
  } else {
    necessaryTestsOrdered = keyIds.filter((id) => orderedIds.includes(id)).length;
    const unnecessaryCount = orderedIds.filter((id) => !keyIds.includes(id)).length;
    const coverageScore = Math.round((necessaryTestsOrdered / keyIds.length) * 25);
    diagnosticStewardship = Math.max(5, coverageScore - unnecessaryCount * 3);
  }

  // 3. Diagnosis Accuracy (max 30)
  const diagnosisAccuracy = patient.diagnosisCorrect ? 30 : 0;

  // 4. Treatment Safety & Outcomes (max 25)
  const requiredCount = caseData.treatments.filter((tr) => tr.isRequired).length;
  const requiredDone = caseData.treatments.filter(
    (tr) => tr.isRequired && patient.appliedTreatments.includes(tr.id)
  ).length;
  let treatmentSafety = Math.round((requiredDone / Math.max(1, requiredCount)) * 25);
  treatmentSafety = Math.max(0, treatmentSafety - patient.harmEvents.length * 10);
  if (outcome === 'DECEASED') treatmentSafety = Math.min(treatmentSafety, 5);

  const total = Math.min(100, historyAndExam + diagnosticStewardship + diagnosisAccuracy + treatmentSafety);
  return {
    scores: {
      total,
      historyAndExam,
      diagnosticStewardship,
      diagnosisAccuracy,
      treatmentSafety,
    },
    necessaryTestsOrdered,
  };
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('TITLE_MENU');
  const [activeNav, setActiveNav] = useState<NavSection>('floor');
  const [gameMode, setGameMode] = useState<GameMode>('SHIFT');
  const [lang, setLang] = useState<LanguageCode>('en');
  const [muted, setMuted] = useState(false);
  const [simSpeed, setSimSpeed] = useState<0 | 1 | 2>(1);

  // Persisted Hospital & Academic Progression
  const [budget, setBudget] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.BUDGET);
      return raw ? Number(raw) : 65000;
    } catch {
      return 65000;
    }
  });

  const [installedUpgrades, setInstalledUpgrades] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.UPGRADES);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedRecords, setCompletedRecords] = useState<CompletedCaseRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.RECORDS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [customCases, setCustomCases] = useState<ClinicalCase[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_CASES);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [timerPreset, setTimerPreset] = useState<TimerPreset>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.TIMER_PRESET);
      if (raw === 'STRICT' || raw === 'STANDARD' || raw === 'EXTENDED') return raw;
      return 'STANDARD';
    } catch {
      return 'STANDARD';
    }
  });

  // Live Simulation State
  const [patients, setPatients] = useState<ActivePatient[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [focusedDepartment, setFocusedDepartment] = useState<DepartmentId | 'ALL'>('ALL');
  const [activeDebrief, setActiveDebrief] = useState<CompletedCaseRecord | null>(null);
  const [debriefInitialTab, setDebriefInitialTab] = useState<'sba' | 'debrief' | 'monograph'>('sba');
  const [gameOverRecord, setGameOverRecord] = useState<CompletedCaseRecord | null>(null);
  const [casesSolvedInShift, setCasesSolvedInShift] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedCaseToAdmit, setSelectedCaseToAdmit] = useState<string>('RANDOM');
  const [mobileRosterOpen, setMobileRosterOpen] = useState(false);

  const allAvailableCases = useMemo(
    () => [...customCases, ...CLINICAL_CASES],
    [customCases]
  );

  // Per-device completed cases (survived rounds): marked OVER and excluded from Admit Patient & random pool
  const completedCaseIds = useMemo(
    () =>
      Array.from(
        new Set(completedRecords.filter((r) => r.outcome !== 'DECEASED').map((r) => r.caseId))
      ),
    [completedRecords]
  );

  const completedCaseIdSet = useMemo(() => new Set(completedCaseIds), [completedCaseIds]);

  const uncompletedCases = useMemo(
    () => allAvailableCases.filter((c) => !completedCaseIdSet.has(c.id)),
    [allAvailableCases, completedCaseIdSet]
  );

  useEffect(() => {
    if (selectedCaseToAdmit !== 'RANDOM' && completedCaseIdSet.has(selectedCaseToAdmit)) {
      setSelectedCaseToAdmit('RANDOM');
    }
  }, [selectedCaseToAdmit, completedCaseIdSet]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BUDGET, String(budget));
      localStorage.setItem(STORAGE_KEYS.UPGRADES, JSON.stringify(installedUpgrades));
      localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(completedRecords));
      localStorage.setItem(STORAGE_KEYS.CUSTOM_CASES, JSON.stringify(customCases));
      localStorage.setItem(STORAGE_KEYS.TIMER_PRESET, timerPreset);
    } catch {
      // Ignore storage quota errors
    }
  }, [budget, installedUpgrades, completedRecords, customCases, timerPreset]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 4200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
  };

  const admitCase = (caseData: ClinicalCase, options?: { isReplay?: boolean }) => {
    const activeCount = patients.filter((p) => p.status !== 'DISCHARGED' && p.status !== 'DECEASED').length;
    if (activeCount >= 8) {
      showToast('Hospital active ward cap reached (8 concurrent cases). Complete a case to admit more.');
      return;
    }
    const newPatient = createActivePatient(caseData, timerPreset);
    setPatients((prev) => [newPatient, ...prev]);
    setSelectedPatientId(newPatient.instanceId);
    setSelectedRoomId(null);
    setMobileRosterOpen(false);
    setActiveNav('floor');
    clinicalAudio.admit();
    const prefix = options?.isReplay ? '[REPEAT] ' : '';
    showToast(
      `${prefix}Admitted ${caseData.patientProfile.name} (${caseData.acuity} · ${formatCountdown(newPatient.timeLimitSec)} · Diag Budget ${formatTaka(newPatient.diagnosticBudgetBdt)}) to ${getDepartmentById(caseData.initialDepartment).name}`
    );
  };

  const handleAdmitAction = () => {
    if (screen === 'TITLE_MENU') {
      startHospitalSession(gameMode);
      return;
    }
    if (uncompletedCases.length === 0) {
      showToast(
        'All cases on this device are OVER. Repeat any case from Nelson Reference / Academic Log or reset device progress.'
      );
      return;
    }
    if (selectedCaseToAdmit !== 'RANDOM') {
      const found = uncompletedCases.find((c) => c.id === selectedCaseToAdmit);
      if (found) {
        admitCase(found);
        return;
      }
    }
    const activeCaseIds = new Set(
      patients
        .filter((p) => p.status !== 'DISCHARGED' && p.status !== 'DECEASED')
        .map((p) => p.caseData.id)
    );
    const pool = uncompletedCases.filter((c) => !activeCaseIds.has(c.id));
    const source = pool.length > 0 ? pool : uncompletedCases;
    const chosen = source[Math.floor(Math.random() * source.length)];
    admitCase(chosen);
  };

  const seedStarterPatients = (preset: TimerPreset) => {
    const starterCases = shuffleArray(uncompletedCases).slice(0, 2);
    if (starterCases.length === 0) {
      setPatients([]);
      setSelectedPatientId(null);
      showToast(
        'All clinical cases on this device are completed (OVER). Open Nelson Reference to repeat any case or reset progress.'
      );
      return;
    }
    const seeded = starterCases.map((caseItem, idx) => {
      const pt = createActivePatient(caseItem, preset);
      const slot = getRoomSlotTile(pt.currentRoomId, idx);
      pt.x = slot.x;
      pt.y = slot.y;
      pt.status = 'WAITING';
      return pt;
    });
    setPatients(seeded);
    if (typeof window === 'undefined' || window.innerWidth >= 1024) {
      setSelectedPatientId(seeded[0].instanceId);
    } else {
      setSelectedPatientId(null);
    }
  };

  const startHospitalSession = (mode: GameMode) => {
    setGameMode(mode);
    setScreen('PLAYING');
    setActiveNav('floor');
    setGameOverRecord(null);
    if (patients.filter((p) => p.status !== 'DISCHARGED' && p.status !== 'DECEASED').length === 0) {
      seedStarterPatients(timerPreset);
    }
    clinicalAudio.admit();
  };

  // Helper to complete & grade a case (used for discharge or mortality)
  const finalizeCaseRef = useRef<
    (patient: ActivePatient, outcome: 'CURED' | 'STABILIZED' | 'DECEASED', deathCause?: DeathCause) => void
  >(() => {});

  const finalizeCase = (
    patient: ActivePatient,
    outcome: 'CURED' | 'STABILIZED' | 'DECEASED',
    deathCause?: DeathCause
  ) => {
    const { scores, necessaryTestsOrdered } = calculateAcademicScore(patient, outcome);
    const elapsedSec = Math.max(10, Math.round((Date.now() - patient.admittedAt) / 1000));

    const record: CompletedCaseRecord = {
      id: `rec_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      caseId: patient.caseData.id,
      patientName: patient.caseData.patientProfile.name,
      diagnosisName: patient.caseData.diagnosisName,
      icd10: patient.caseData.icd10,
      departmentId: patient.caseData.primaryDepartment,
      mode: gameMode,
      completedAt: new Date().toISOString(),
      outcome,
      deathCause,
      scores,
      correctDiagnosis: Boolean(patient.diagnosisCorrect),
      testsOrderedCount: Object.keys(patient.orderedInvestigations).length,
      necessaryTestsOrdered,
      totalKeyTests: patient.caseData.keyInvestigations.length,
      harmEventsCount: patient.harmEvents.length,
      wrongDecisionsCount: patient.wrongDecisions.length,
      wrongDecisions: patient.wrongDecisions,
      diagnosticBudgetBdt: patient.diagnosticBudgetBdt,
      diagnosticSpentBdt: patient.diagnosticSpentBdt,
      isReplay: completedCaseIdSet.has(patient.caseData.id),
      timeSeconds: elapsedSec,
      caseData: patient.caseData,
    };

    setCompletedRecords((prev) => [record, ...prev]);
    setPatients((prev) =>
      prev.map((p) =>
        p.instanceId === patient.instanceId
          ? { ...p, status: outcome === 'DECEASED' ? 'DECEASED' : 'DISCHARGED' }
          : p
      )
    );
    if (selectedPatientId === patient.instanceId) {
      setSelectedPatientId(null);
    }

    if (outcome !== 'DECEASED') {
      const reward = Math.round(5000 + scores.total * 120);
      setBudget((b) => b + reward);
      setCasesSolvedInShift((c) => c + 1);
      clinicalAudio.success();
      setDebriefInitialTab('sba');
      setActiveDebrief(record);
    } else {
      clinicalAudio.alert();
      setGameOverRecord(record);
    }
  };

  finalizeCaseRef.current = finalizeCase;

  // Real-time Simulation Tick (100ms smooth pathing, diagnostic progress, countdown timer, physiological deterioration)
  useEffect(() => {
    if (screen !== 'PLAYING' || simSpeed === 0 || activeDebrief !== null || gameOverRecord !== null) return;

    const dt = 0.1 * simSpeed; // seconds per tick
    const interval = setInterval(() => {
      const newlyDeceased: Array<{ patient: ActivePatient; cause: DeathCause }> = [];
      let completedLabNotice: string | null = null;
      let lowTimeWarningName: string | null = null;

      setPatients((prev) =>
        prev.map((p, idx) => {
          if (p.status === 'DISCHARGED' || p.status === 'DECEASED') return p;

          let nextX = p.x;
          let nextY = p.y;
          let nextStatus = p.status;
          let nextRoomId = p.currentRoomId;

          // 1. Corridor-guided smooth movement toward targetRoomId
          const targetCenter = getRoomSlotTile(p.targetRoomId, idx);
          const distToTarget = Math.hypot(targetCenter.x - p.x, targetCenter.y - p.y);
          if (distToTarget > 0.25) {
            const speedTilesPerSec = 5.2;
            const step = speedTilesPerSec * dt;
            // Walk via main horizontal spine corridor (y=14.5) if crossing north/south wings
            const crossingSpine = (p.y < 13 && targetCenter.y > 16) || (p.y > 16 && targetCenter.y < 13);
            let wpX = targetCenter.x;
            let wpY = targetCenter.y;
            if (crossingSpine && Math.abs(p.y - 14.5) > 1.0 && Math.abs(p.x - 13) > 1.2 && Math.abs(p.x - 34) > 1.2) {
              // Route to nearest vertical cross corridor (x=13 or x=34)
              const nearestCorridorX = Math.abs(p.x - 13) < Math.abs(p.x - 34) ? 13 : 34;
              wpX = nearestCorridorX;
              wpY = 14.5;
            }
            const dx = wpX - p.x;
            const dy = wpY - p.y;
            const d = Math.hypot(dx, dy) || 1;
            nextX = p.x + (dx / d) * Math.min(step, d);
            nextY = p.y + (dy / d) * Math.min(step, d);
            nextStatus = 'WALKING';
          } else {
            nextRoomId = p.targetRoomId;
            if (p.status === 'WALKING') {
              nextStatus = 'WAITING';
            }
          }

          // 2. Advance pending investigations
          let updatedInvestigations = p.orderedInvestigations;
          let invChanged = false;
          for (const invKey of Object.keys(p.orderedInvestigations)) {
            const state = p.orderedInvestigations[invKey];
            if (state.status === 'PENDING') {
              const def = getInvestigationById(invKey);
              const dept = def ? getDepartmentById(def.departmentId) : null;
              const speedBonus = dept
                ? dept.upgrades.reduce(
                    (acc, u) => (installedUpgrades.includes(u.id) ? acc + u.turnaroundBonusPct / 100 : acc),
                    0
                  )
                : 0;
              const duration = Math.max(1.5, (def?.durationSec || 4) * (1 - Math.min(0.6, speedBonus)));
              const nextProg = Math.min(100, state.progress + (dt / duration) * 100);
              if (!invChanged) {
                updatedInvestigations = { ...p.orderedInvestigations };
                invChanged = true;
              }
              if (nextProg >= 100) {
                updatedInvestigations[invKey] = { ...state, progress: 100, status: 'COMPLETE' };
                completedLabNotice = `${def?.shortName || invKey} result ready for ${p.caseData.patientProfile.name}`;
              } else {
                updatedInvestigations[invKey] = { ...state, progress: nextProg };
              }
            }
          }

          // 3. Physiological Stability, Case Countdown Timer & Live Vitals
          const requiredTx = p.caseData.treatments.filter((tr) => tr.isRequired);
          const appliedReqCount = requiredTx.filter((tr) => p.appliedTreatments.includes(tr.id)).length;
          const isStabilized = appliedReqCount >= requiredTx.length && requiredTx.length > 0;
          const isCaseCompleted = p.diagnosisLocked && isStabilized;

          // Countdown freezes once ICD-10 diagnosis + all required treatments are completed
          const nextTimeRemaining = isCaseCompleted
            ? p.timeRemainingSec
            : Math.max(0, p.timeRemainingSec - dt);
          let nextLowTimeWarned = Boolean(p.lowTimeWarned);
          if (!isCaseCompleted && !nextLowTimeWarned && nextTimeRemaining <= 30 && nextTimeRemaining > 0) {
            nextLowTimeWarned = true;
            lowTimeWarningName = p.caseData.patientProfile.name;
          }

          let nextStability = p.stability;
          if (isStabilized) {
            nextStability = Math.min(100, p.stability + dt * 1.4);
          } else {
            // Slower deterioration in Academic OSCE mode so physicians can study without frantic stress
            const modeFactor = gameMode === 'ACADEMIC_OSCE' ? 0.25 : 0.65;
            const upgradeMitigation =
              p.currentDepartment === 'picu' && installedUpgrades.includes('upg_picu_crrt')
                ? 0.55
                : (p.currentDepartment === 'nephrology' && installedUpgrades.includes('upg_neph_ckd_care')) ||
                    (p.currentDepartment === 'nicu' && installedUpgrades.includes('upg_nicu_hfov'))
                  ? 0.72
                  : 1.0;
            const decayPerSec = (p.caseData.deteriorationRate / 60) * modeFactor * upgradeMitigation;
            // Partial stabilization if at least 1 required tx applied
            const partialFactor = appliedReqCount > 0 ? 0.35 : 1.0;
            nextStability = Math.max(0, p.stability - decayPerSec * partialFactor * dt * 10);
          }

          // Live vitals drift subtly toward normal pediatric baseline as stability improves
          const recoveryRatio = isStabilized ? 0.04 * dt : 0;
          const nextVitals = {
            ...p.vitalsLive,
            hr: p.vitalsLive.hr + (96 - p.vitalsLive.hr) * recoveryRatio,
            sbp: p.vitalsLive.sbp + (102 - p.vitalsLive.sbp) * recoveryRatio,
            dbp: p.vitalsLive.dbp + (64 - p.vitalsLive.dbp) * recoveryRatio,
            spo2: Math.min(99, p.vitalsLive.spo2 + (99 - p.vitalsLive.spo2) * recoveryRatio),
            rr: p.vitalsLive.rr + (18 - p.vitalsLive.rr) * recoveryRatio,
          };

          const updated: ActivePatient = {
            ...p,
            x: nextX,
            y: nextY,
            currentRoomId: nextRoomId,
            status: nextStatus,
            orderedInvestigations: updatedInvestigations,
            stability: nextStability,
            timeRemainingSec: nextTimeRemaining,
            lowTimeWarned: nextLowTimeWarned,
            vitalsLive: nextVitals,
          };

          if (nextTimeRemaining <= 0) {
            if (!newlyDeceased.some((d) => d.patient.instanceId === updated.instanceId)) {
              newlyDeceased.push({ patient: updated, cause: 'TIMEOUT' });
            }
          } else if (nextStability <= 0) {
            if (!newlyDeceased.some((d) => d.patient.instanceId === updated.instanceId)) {
              newlyDeceased.push({ patient: updated, cause: 'INSTABILITY' });
            }
          }

          return updated;
        })
      );

      if (lowTimeWarningName) {
        clinicalAudio.alert();
        showToast(`CRITICAL TIME: ${lowTimeWarningName} has <= 30 seconds remaining to diagnose & treat!`);
      } else if (completedLabNotice) {
        clinicalAudio.labComplete();
        showToast(completedLabNotice);
      }

      if (newlyDeceased.length > 0) {
        for (const item of newlyDeceased) {
          finalizeCaseRef.current(item.patient, 'DECEASED', item.cause);
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, [screen, simSpeed, gameMode, installedUpgrades, activeDebrief, gameOverRecord]);

  // Clinical Actions
  const handlePerformExam = (patientId: string, examId: ExamId) => {
    clinicalAudio.click();
    setPatients((prev) =>
      prev.map((p) => {
        if (p.instanceId !== patientId || p.completedExams.includes(examId)) return p;
        const examRes = p.caseData.exams[examId];
        const mergedSymptoms = Array.from(
          new Set([...p.discoveredSymptoms, ...examRes.discoveredSymptoms])
        );
        return {
          ...p,
          completedExams: [...p.completedExams, examId],
          discoveredSymptoms: mergedSymptoms,
        };
      })
    );
  };

  const handleOrderInvestigation = (patientId: string, investigationId: string) => {
    const def = getInvestigationById(investigationId);
    if (!def) return;
    const patient = patients.find((p) => p.instanceId === patientId);
    if (!patient || patient.orderedInvestigations[investigationId]) return;

    const remainingCaseBudget = Math.max(0, patient.diagnosticBudgetBdt - patient.diagnosticSpentBdt);
    if (def.cost > remainingCaseBudget) {
      clinicalAudio.alert();
      showToast(
        `Exceeds patient's diagnostic budget: ${def.shortName} costs ${formatTaka(def.cost)}, only ${formatTaka(remainingCaseBudget)} remaining.`
      );
      return;
    }

    if (gameMode === 'SHIFT' && budget < def.cost) {
      clinicalAudio.alert();
      showToast(
        `Insufficient hospital fund (${formatTaka(budget)}) for ${def.shortName} (${formatTaka(def.cost)}).`
      );
      return;
    }
    if (gameMode === 'SHIFT') {
      setBudget((b) => Math.max(0, b - def.cost));
    }

    const isUnnecessary = !patient.caseData.keyInvestigations.includes(investigationId);
    const penalty = isUnnecessary
      ? patient.caseData.keyInvestigations.length === 0
        ? -6
        : -5
      : 0;
    const nextStability = Math.max(0, patient.stability + penalty);

    const wrongEvent: WrongDecisionEvent | null = isUnnecessary
      ? {
          id: `wd_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: Date.now(),
          category: 'INVESTIGATION',
          action: def.shortName,
          reason:
            patient.caseData.keyInvestigations.length === 0
              ? 'Clinical emergency diagnosis — delaying care for unnecessary testing reduces stability.'
              : 'Unnecessary / low-yield investigation ordered outside key diagnostic pathway.',
          stabilityPenalty: penalty,
        }
      : null;

    // If imaging, biopsy, or genetics/subspecialty consult, route patient visually to the diagnostic wing
    const shouldRoute =
      def.category === 'IMAGING' ||
      def.id === 'renal_biopsy' ||
      def.id === 'genetics_audiology_eye';

    const updatedPatient: ActivePatient = {
      ...patient,
      targetRoomId: shouldRoute ? def.targetRoomId : patient.targetRoomId,
      stability: nextStability,
      diagnosticSpentBdt: patient.diagnosticSpentBdt + def.cost,
      wrongDecisions: wrongEvent ? [...patient.wrongDecisions, wrongEvent] : patient.wrongDecisions,
      orderedInvestigations: {
        ...patient.orderedInvestigations,
        [investigationId]: {
          id: investigationId,
          status: 'PENDING',
          progress: 0,
          orderedAt: Date.now(),
        },
      },
    };

    setPatients((prev) => prev.map((p) => (p.instanceId === patientId ? updatedPatient : p)));

    if (isUnnecessary) {
      clinicalAudio.alert();
      showToast(`Unnecessary study (${def.shortName}): ${penalty}% stability penalty.`);
    } else {
      clinicalAudio.click();
    }

    if (nextStability <= 0) {
      finalizeCase(updatedPatient, 'DECEASED', 'INSTABILITY');
    }
  };

  const handleTransferDepartment = (patientId: string, targetDept: DepartmentId) => {
    const patient = patients.find((p) => p.instanceId === patientId);
    if (!patient || patient.currentDepartment === targetDept) return;

    const targetRoom = getDefaultRoomForDepartment(targetDept);
    const isAppropriate =
      targetDept === patient.caseData.primaryDepartment ||
      targetDept === patient.caseData.initialDepartment ||
      patient.caseData.treatments.some((tr) => tr.requiredDepartmentId === targetDept);

    const penalty = isAppropriate ? 0 : -8;
    const nextStability = Math.max(0, patient.stability + penalty);

    const wrongEvent: WrongDecisionEvent | null = !isAppropriate
      ? {
          id: `wd_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: Date.now(),
          category: 'TRANSFER',
          action: getDepartmentById(targetDept).name,
          reason: `Inappropriate ward transfer not indicated for this pathology or required treatment.`,
          stabilityPenalty: penalty,
        }
      : null;

    const updatedPatient: ActivePatient = {
      ...patient,
      currentDepartment: targetDept,
      targetRoomId: targetRoom.id,
      status: 'WALKING',
      stability: nextStability,
      wrongDecisions: wrongEvent ? [...patient.wrongDecisions, wrongEvent] : patient.wrongDecisions,
    };

    setPatients((prev) => prev.map((p) => (p.instanceId === patientId ? updatedPatient : p)));

    if (!isAppropriate) {
      clinicalAudio.alert();
      showToast(
        `Inappropriate transfer to ${getDepartmentById(targetDept).name}: ${penalty}% stability penalty.`
      );
    } else {
      clinicalAudio.click();
      showToast(`Transferred patient to ${getDepartmentById(targetDept).name} (${targetRoom.name})`);
    }

    if (nextStability <= 0) {
      finalizeCase(updatedPatient, 'DECEASED', 'INSTABILITY');
    }
  };

  const handleConfirmDiagnosis = (patientId: string, icd10: string) => {
    const patient = patients.find((p) => p.instanceId === patientId);
    if (!patient || patient.diagnosisLocked) return;

    const isCorrect = patient.caseData.icd10 === icd10;
    const penalty = isCorrect ? 0 : -22;
    const nextStability = Math.max(0, patient.stability + penalty);

    const wrongEvent: WrongDecisionEvent | null = !isCorrect
      ? {
          id: `wd_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: Date.now(),
          category: 'DIAGNOSIS',
          action: `Selected ${icd10}`,
          reason: `Incorrect primary diagnosis (true diagnosis: ${patient.caseData.icd10} ${patient.caseData.diagnosisName}).`,
          stabilityPenalty: penalty,
        }
      : null;

    const updatedPatient: ActivePatient = {
      ...patient,
      selectedDiagnosisIcd10: icd10,
      diagnosisLocked: true,
      diagnosisCorrect: isCorrect,
      stability: nextStability,
      wrongDecisions: wrongEvent ? [...patient.wrongDecisions, wrongEvent] : patient.wrongDecisions,
    };

    setPatients((prev) => prev.map((p) => (p.instanceId === patientId ? updatedPatient : p)));

    if (isCorrect) {
      clinicalAudio.success();
      showToast(`Accurate ICD-10 diagnosis confirmed: ${patient.caseData.diagnosisName}`);
    } else {
      clinicalAudio.alert();
      showToast(
        `Wrong diagnosis (${penalty}% stability). Chart corrected to ${patient.caseData.icd10}.`
      );
    }

    if (nextStability <= 0) {
      finalizeCase(updatedPatient, 'DECEASED', 'INSTABILITY');
    }
  };

  const handleApplyTreatment = (patientId: string, treatmentId: string) => {
    const patient = patients.find((p) => p.instanceId === patientId);
    if (!patient || patient.appliedTreatments.includes(treatmentId)) return;

    const tx = patient.caseData.treatments.find((item) => item.id === treatmentId);
    if (!tx) return;

    const effectiveDelta = tx.isContraindicated ? Math.min(tx.stabilityDelta, -25) : tx.stabilityDelta;
    const nextStability = Math.max(0, Math.min(100, patient.stability + effectiveDelta));

    const nextHarmEvents = tx.isContraindicated
      ? [
          ...patient.harmEvents,
          {
            treatmentName: tx.name,
            reason: tx.contraindicationReason || 'Contraindicated for this clinical pathology.',
          },
        ]
      : patient.harmEvents;

    const wrongEvent: WrongDecisionEvent | null = tx.isContraindicated
      ? {
          id: `wd_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: Date.now(),
          category: 'TREATMENT',
          action: tx.name,
          reason: tx.contraindicationReason || 'Contraindicated for this clinical pathology.',
          stabilityPenalty: effectiveDelta,
        }
      : null;

    const updatedPatient: ActivePatient = {
      ...patient,
      appliedTreatments: [...patient.appliedTreatments, treatmentId],
      stability: nextStability,
      harmEvents: nextHarmEvents,
      wrongDecisions: wrongEvent ? [...patient.wrongDecisions, wrongEvent] : patient.wrongDecisions,
    };

    setPatients((prev) => prev.map((p) => (p.instanceId === patientId ? updatedPatient : p)));

    if (tx.isContraindicated) {
      clinicalAudio.alert();
      showToast(`Safety Alert: ${tx.name} is contraindicated! (${effectiveDelta}% stability)`);
    } else {
      clinicalAudio.success();
      showToast(`Order administered: ${tx.name}`);
    }

    if (nextStability <= 0) {
      finalizeCase(updatedPatient, 'DECEASED', 'INSTABILITY');
    }
  };

  const handleSaveSbaResult = (recordId: string, result: SbaQuizResult) => {
    setCompletedRecords((prev) =>
      prev.map((rec) => (rec.id === recordId ? { ...rec, sbaResult: result } : rec))
    );
    setActiveDebrief((prev) => (prev && prev.id === recordId ? { ...prev, sbaResult: result } : prev));
    clinicalAudio.success();
  };

  const handleRetryCase = () => {
    if (!gameOverRecord) return;
    const retryPatient = createActivePatient(gameOverRecord.caseData, timerPreset);
    const slot = getRoomSlotTile(retryPatient.currentRoomId, 0);
    retryPatient.x = slot.x;
    retryPatient.y = slot.y;
    retryPatient.status = 'WAITING';
    setPatients((prev) => [
      retryPatient,
      ...prev.filter((p) => p.status !== 'DECEASED' && p.status !== 'DISCHARGED'),
    ]);
    setSelectedPatientId(retryPatient.instanceId);
    setSelectedRoomId(null);
    setGameOverRecord(null);
    setActiveNav('floor');
    clinicalAudio.admit();
    showToast(
      `Retrying ${retryPatient.caseData.patientProfile.name} (${formatCountdown(retryPatient.timeLimitSec)} on clock)`
    );
  };

  const handleStartNewShift = () => {
    setGameOverRecord(null);
    setActiveDebrief(null);
    setCasesSolvedInShift(0);
    setSimSpeed(1);
    setActiveNav('floor');
    seedStarterPatients(timerPreset);
    clinicalAudio.admit();
    showToast('New clinical shift started at Victoria Pediatric Hospital.');
  };

  const handleUpdateNotes = (patientId: string, notes: string) => {
    setPatients((prev) =>
      prev.map((p) => (p.instanceId === patientId ? { ...p, clinicalNotes: notes } : p))
    );
  };

  const handleCompleteCase = (patientId: string) => {
    const pt = patients.find((p) => p.instanceId === patientId);
    if (!pt) return;
    finalizeCase(pt, pt.stability >= 75 ? 'CURED' : 'STABILIZED');
  };

  const handlePurchaseUpgrade = (upgradeId: string, cost: number) => {
    if (budget < cost || installedUpgrades.includes(upgradeId)) return;
    setBudget((b) => b - cost);
    setInstalledUpgrades((prev) => [...prev, upgradeId]);
    clinicalAudio.success();
    showToast(`Hospital facility upgrade installed (${formatTaka(cost)}).`);
  };

  const handleSaveCustomCase = (newCase: ClinicalCase) => {
    setCustomCases((prev) => [newCase, ...prev]);
    clinicalAudio.success();
  };

  const handleDeleteCustomCase = (caseId: string) => {
    setCustomCases((prev) => prev.filter((c) => c.id !== caseId));
  };

  const activePatients = patients.filter((p) => p.status !== 'DISCHARGED' && p.status !== 'DECEASED');
  const selectedPatient = activePatients.find((p) => p.instanceId === selectedPatientId) || null;
  const inspectedRoom = selectedRoomId ? getRoomById(selectedRoomId) : null;

  const avgRating =
    completedRecords.length > 0
      ? Math.round(completedRecords.reduce((acc, r) => acc + r.scores.total, 0) / completedRecords.length)
      : 100;

  return (
    <div className="min-h-[100dvh] h-[100dvh] flex flex-col bg-[#EAF6F5] text-[#0F2537] overflow-hidden">
      {/* STRICT 3-ZONE TOP BAR CONTRACT */}
      <header className="h-12 sm:h-14 bg-[#FCFFFE] border-b border-[#CFE3E2] px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-8 shrink-0 z-20">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => {
            setScreen('TITLE_MENU');
            setMobileRosterOpen(false);
          }}
          className="font-display text-sm sm:text-lg font-extrabold tracking-tight text-[#0F2537] whitespace-nowrap shrink-0 truncate cursor-pointer"
        >
          Pandoras Box The Game
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]">
          <button
            type="button"
            onClick={() => {
              setScreen('PLAYING');
              setActiveNav('floor');
            }}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'PLAYING' && activeNav === 'floor'
                ? 'border-[#0D7A6F] text-[#0F2537] font-semibold'
                : 'border-transparent hover:text-[#0F2537]'
            }`}
          >
            {t(lang, 'navFloor')}
          </button>
          <button
            type="button"
            onClick={() => {
              setScreen('PLAYING');
              setActiveNav('departments');
            }}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'PLAYING' && activeNav === 'departments'
                ? 'border-[#0D7A6F] text-[#0F2537] font-semibold'
                : 'border-transparent hover:text-[#0F2537]'
            }`}
          >
            {t(lang, 'navDepartments')}
          </button>
          <button
            type="button"
            onClick={() => {
              setScreen('PLAYING');
              setActiveNav('reference');
            }}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'PLAYING' && activeNav === 'reference'
                ? 'border-[#0D7A6F] text-[#0F2537] font-semibold'
                : 'border-transparent hover:text-[#0F2537]'
            }`}
          >
            {t(lang, 'navReference')}
          </button>
          <button
            type="button"
            onClick={() => {
              setScreen('PLAYING');
              setActiveNav('academic');
            }}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'PLAYING' && activeNav === 'academic'
                ? 'border-[#0D7A6F] text-[#0F2537] font-semibold'
                : 'border-transparent hover:text-[#0F2537]'
            }`}
          >
            {t(lang, 'navAcademic')}
          </button>
          <button
            type="button"
            onClick={() => {
              setScreen('PLAYING');
              setActiveNav('author');
            }}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'PLAYING' && activeNav === 'author'
                ? 'border-[#0D7A6F] text-[#0F2537] font-semibold'
                : 'border-transparent hover:text-[#0F2537]'
            }`}
          >
            {t(lang, 'navAuthor')}
          </button>
        </nav>

        {/* Zone 3: 1 primary CTA button */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={handleAdmitAction}
            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {screen === 'TITLE_MENU' ? t(lang, 'startShift') : t(lang, 'admitPatient')}
          </button>
        </div>
      </header>

      {/* TITLE / CLINICAL SHIFT BRIEFING SCREEN */}
      {screen === 'TITLE_MENU' && (
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-[#E6F4FE] via-[#EEF9F7] to-[#FFF8EC]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-7 sm:py-12 lg:py-16 space-y-8 sm:space-y-12 pb-safe">
            {/* 2-Column Balanced Hero Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6 sm:space-y-8">
                <div className="space-y-3 sm:space-y-4">
                  <div className="text-xs font-medium text-[#64748B] flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>Victoria Pediatric Hospital</span>
                    <span aria-hidden="true">·</span>
                    <span>Nelson Textbook of Pediatrics (22nd Ed.)</span>
                    <span aria-hidden="true">·</span>
                    <span>Part XIV (Ch. 194–213) &amp; Part XXI (Ch. 557–573)</span>
                  </div>
                  <h1
                    className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2537] tracking-tight leading-[1.1]"
                    style={{ textWrap: 'balance' }}
                  >
                    Pandoras Box The Game
                  </h1>
                  <div className="text-base sm:text-lg font-semibold text-[#0D7A6F] leading-snug">
                    Pediatric Nephrology &amp; Rheumatology hospital diagnostic simulator
                  </div>
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                    Built for pediatricians, fellows, and medical educators. Manage 10 specialized pediatric wings, work up {allAvailableCases.length} Nelson Part XIV (Rheumatic Diseases) &amp; Part XXI (Nephrology) cases from bedside history and autoantibodies to biopsy and imaging, prescribe weight-based regimens, and master difficult 5-option SBA exams.
                  </p>
                </div>

                {/* Mode & Language Selection */}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setGameMode('SHIFT')}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        gameMode === 'SHIFT'
                          ? 'bg-white border-[#0D7A6F] shadow-xs'
                          : 'bg-[#F8FAFC] border-[#DCE4EC] hover:border-[#94A3B8]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#0F2537]">Clinical Shift Mode</span>
                        <Activity className="w-4 h-4 text-[#0D7A6F]" />
                      </div>
                      <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                        Real-time pediatric ward management, facility upgrades, diagnostic stewardship, and optional early textbook study reveal.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setGameMode('ACADEMIC_OSCE')}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        gameMode === 'ACADEMIC_OSCE'
                          ? 'bg-white border-[#0D7A6F] shadow-xs'
                          : 'bg-[#F8FAFC] border-[#DCE4EC] hover:border-[#94A3B8]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#0F2537]">Academic OSCE Mode</span>
                        <GraduationCap className="w-4 h-4 text-[#0D7A6F]" />
                      </div>
                      <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                        Blinded examination rounds with gentler deterioration, rubric grading, and full Nelson disease monograph unlocked after diagnosis.
                      </p>
                    </button>
                  </div>

                  {/* Case Countdown Timer Difficulty Selector */}
                  <div className="bg-white border border-[#DCE4EC] rounded-xl p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#0F2537] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#0D7A6F]" />
                        <span>{t(lang, 'timerLabel')}</span>
                      </span>
                      <span className="text-[11px] text-[#B45309] font-medium">
                        Timeout or 0% stability = Game Over
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'STRICT', label: t(lang, 'timerStrict'), sub: '2.5–3.5m' },
                          { id: 'STANDARD', label: t(lang, 'timerStandard'), sub: '4–6m' },
                          { id: 'EXTENDED', label: t(lang, 'timerExtended'), sub: '6–9m' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTimerPreset(opt.id)}
                          className={`min-h-[44px] px-2.5 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                            timerPreset === opt.id
                              ? 'bg-[#F0FDFA] border-[#0D7A6F] text-[#0F2537]'
                              : 'bg-[#F8FAFC] border-[#DCE4EC] text-[#475569] hover:border-[#94A3B8]'
                          }`}
                        >
                          <div className="text-xs font-bold leading-tight">{opt.label}</div>
                          <div className="text-[11px] font-mono text-[#64748B] tabular-nums mt-0.5">
                            {opt.sub}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => startHospitalSession(gameMode)}
                      className="min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>
                        {gameMode === 'ACADEMIC_OSCE' ? t(lang, 'startOsce') : t(lang, 'startShift')}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setScreen('PLAYING');
                        setActiveNav('reference');
                      }}
                      className="min-h-[44px] px-4 py-3 text-sm font-semibold text-[#0F2537] bg-white hover:bg-[#F8FAFC] border border-[#DCE4EC] rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 text-[#0D7A6F]" />
                      <span>Nelson Reference ({allAvailableCases.length} Diseases)</span>
                    </button>

                    <div className="flex items-center gap-1 bg-white border border-[#DCE4EC] p-1 rounded-lg self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          lang === 'en' ? 'bg-[#0F2537] text-white' : 'text-[#475569] hover:text-[#0F2537]'
                        }`}
                      >
                        English
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang('bn')}
                        className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          lang === 'bn' ? 'bg-[#0F2537] text-white' : 'text-[#475569] hover:text-[#0F2537]'
                        }`}
                      >
                        বাংলা UI
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Architectural Department Blueprint Card */}
              <div className="lg:col-span-6 bg-white border border-[#DCE4EC] rounded-xl p-4 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3.5 sm:pb-4 border-b border-[#E2E8F0]">
                    <div>
                      <div className="text-xs text-[#64748B]">Pandoras Box The Game · Floorplan</div>
                      <h2 className="text-base font-bold text-[#0F2537] mt-0.5">
                        10 Pediatric Subspecialty &amp; Critical Care Wings
                      </h2>
                    </div>
                    <Building2 className="w-5 h-5 text-[#0D7A6F] shrink-0" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 py-4 sm:py-5">
                    {DEPARTMENTS.map((dept) => (
                      <div key={dept.id} className="flex items-start justify-between gap-2 text-xs">
                        <div>
                          <div className="font-semibold text-[#0F2537]">
                            {lang === 'bn' ? dept.nameBn : dept.name}
                          </div>
                          <div className="text-[#64748B] mt-0.5">{dept.facilitiesSummary[0]}</div>
                        </div>
                        <span
                          className="font-mono text-[11px] font-semibold shrink-0"
                          style={{ color: dept.accentHex }}
                        >
                          {dept.shortCode}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 text-xs">
                  <div>
                    <div className="font-semibold text-[#0F2537]">01. Pediatric Exam</div>
                    <div className="text-[#64748B] mt-0.5">Age/height BP, edema, growth &amp; eye/ear signs</div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#0F2537]">02. Clinical Workup</div>
                    <div className="text-[#64748B] mt-0.5">UA casts, ESR/ferritin, autoantibodies, Echo/MRI &amp; biopsy</div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#0F2537]">03. Nelson Study</div>
                    <div className="text-[#64748B] mt-0.5">Complete 6-part monograph &amp; OSCE debrief</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-Column Capability Strip below Hero Split */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-[#DCE4EC]">
              <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 sm:p-5">
                <div className="font-mono text-lg sm:text-2xl font-bold text-[#0F2537] tabular-nums">10 Pediatric Wings</div>
                <div className="text-xs text-[#64748B] mt-1">
                  Ped ED, Nephro-Rheum, Dialysis/Apheresis, PICU, Tissue Biopsy, Radiology, Lab, Transplant, NICU &amp; Genetics
                </div>
              </div>
              <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 sm:p-5">
                <div className="font-mono text-lg sm:text-2xl font-bold text-[#0F2537] tabular-nums">
                  {ALL_ROOMS.length} Rooms
                </div>
                <div className="text-xs text-[#64748B] mt-1">
                  HD/PD/CRRT Bays, Plasmapheresis, LM/IF/EM Pathology, 2D Echo/MRI, Transplant Suite &amp; NICU
                </div>
              </div>
              <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 sm:p-5">
                <div className="font-mono text-lg sm:text-2xl font-bold text-[#0F2537] tabular-nums">
                  {allAvailableCases.length} Nelson Cases
                </div>
                <div className="text-xs text-[#64748B] mt-1">
                  Nelson Part XIV (Rheumatic Diseases) &amp; Part XXI (Nephrology) with pediatric dosing &amp; monographs
                </div>
              </div>
              <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 sm:p-5">
                <div className="font-mono text-lg sm:text-2xl font-bold text-[#0D7A6F] tabular-nums">
                  {completedRecords.length} Logged
                </div>
                <div className="text-xs text-[#64748B] mt-1">
                  Tracked in your Academic Portfolio with exportable JSON case &amp; Nelson monograph debriefs
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* MAIN HOSPITAL WORKSPACE */}
      {screen === 'PLAYING' && (
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Workspace Secondary Control & Clinical KPI Strip (Desktop/Tablet only to preserve mobile viewport) */}
          <div className="hidden md:flex bg-[#F2FAF9] border-b border-[#CFE3E2] px-6 py-2 flex-wrap items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-4 text-xs">
              {/* Game Mode Toggle */}
              <div className="flex items-center gap-1 bg-white border border-[#DCE4EC] p-0.5 rounded-md">
                <button
                  type="button"
                  onClick={() => setGameMode('SHIFT')}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                    gameMode === 'SHIFT' ? 'bg-[#0F2537] text-white' : 'text-[#475569] hover:text-[#0F2537]'
                  }`}
                >
                  Clinical Shift
                </button>
                <button
                  type="button"
                  onClick={() => setGameMode('ACADEMIC_OSCE')}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                    gameMode === 'ACADEMIC_OSCE' ? 'bg-[#0D7A6F] text-white' : 'text-[#475569] hover:text-[#0F2537]'
                  }`}
                >
                  Academic OSCE
                </button>
              </div>

              {/* Case Timer Preset Selector */}
              <div className="flex items-center gap-1 bg-white border border-[#DCE4EC] p-0.5 rounded-md">
                <Clock className="w-3.5 h-3.5 text-[#0D7A6F] ml-1.5 mr-0.5 shrink-0" />
                {(
                  [
                    { id: 'STRICT', label: 'Strict' },
                    { id: 'STANDARD', label: 'Std' },
                    { id: 'EXTENDED', label: 'Ext' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTimerPreset(opt.id)}
                    title={`Case timer preset: ${opt.id}`}
                    className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                      timerPreset === opt.id
                        ? 'bg-[#0F2537] text-white'
                        : 'text-[#475569] hover:text-[#0F2537]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Language Toggle */}
              <div className="flex items-center gap-1 bg-white border border-[#DCE4EC] p-0.5 rounded-md">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2 py-1 text-[11px] font-semibold rounded cursor-pointer ${
                    lang === 'en' ? 'bg-[#0F2537] text-white' : 'text-[#475569]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('bn')}
                  className={`px-2 py-1 text-[11px] font-semibold rounded cursor-pointer ${
                    lang === 'bn' ? 'bg-[#0F2537] text-white' : 'text-[#475569]'
                  }`}
                >
                  বাংলা
                </button>
              </div>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                className="p-1.5 rounded-md text-[#475569] hover:bg-white hover:text-[#0F2537] border border-transparent hover:border-[#DCE4EC] cursor-pointer"
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Clean Unboxed KPI Metadata */}
            <div className="flex items-center gap-4 text-xs text-[#475569] tabular-nums">
              <span>
                {t(lang, 'activePatients')}:{' '}
                <strong className="font-mono text-[#0F2537]">{activePatients.length}/8</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t(lang, 'budget')}:{' '}
                <strong className="font-mono text-[#0D7A6F]">{formatTaka(budget)}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t(lang, 'reputation')}:{' '}
                <strong className="font-mono text-[#0F2537]">{avgRating}/100</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t(lang, 'casesSolved')}:{' '}
                <strong className="font-mono text-[#047857]">
                  {completedCaseIds.length}/{allAvailableCases.length} OVER
                </strong>
              </span>
            </div>
          </div>

          {/* ACTIVE VIEW ROUTER */}
          {activeNav === 'floor' && (
            <div className="flex-1 flex min-h-0 overflow-hidden relative">
              {/* Left Patient Roster & Case Admission Sidebar */}
              <aside className="hidden md:flex w-[275px] bg-white border-r border-[#DCE4EC] flex-col shrink-0 overflow-hidden">
                <div className="p-3.5 border-b border-[#DCE4EC] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-bold text-[#0F2537]">Admit Clinical Case</div>
                    <span className="font-mono text-[10px] font-semibold text-[#047857] tabular-nums">
                      {completedCaseIds.length}/{allAvailableCases.length} OVER
                    </span>
                  </div>
                  {uncompletedCases.length === 0 ? (
                    <div className="rounded-lg border border-[#CBE7E3] bg-[#F2FAF9] p-3 space-y-2">
                      <div className="text-xs font-bold text-[#047857]">
                        {t(lang, 'allCasesOver')}
                      </div>
                      <p className="text-[11px] text-[#475569] leading-relaxed">
                        {lang === 'bn'
                          ? 'এই ডিভাইসের সব কেস OVER হয়েছে। যেকোনো কেস Repeat করতে নেলসন লাইব্রেরি খুলুন অথবা প্রগ্রেস রিসেট করুন।'
                          : 'All cases on this device are OVER. Repeat any case from the Nelson Reference Library or reset device progress.'}
                      </p>
                      <div className="flex flex-col gap-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveNav('reference')}
                          className="w-full py-1.5 px-2.5 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{t(lang, 'repeatCase')} (Nelson)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setCompletedRecords([]);
                            showToast('Completed case progress reset on this device.');
                          }}
                          className="w-full py-1.5 px-2.5 text-xs font-semibold text-[#0F2537] bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{t(lang, 'resetCompleted')}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <select
                        aria-label="Choose clinical case to admit"
                        value={selectedCaseToAdmit}
                        onChange={(e) => setSelectedCaseToAdmit(e.target.value)}
                        className="w-full text-xs px-2.5 py-1.5 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537] focus:outline-none focus:ring-2 focus:ring-[#0D7A6F]/30"
                      >
                        <option value="RANDOM">
                          {t(lang, 'randomUnplayed')} ({uncompletedCases.length})
                        </option>
                        {uncompletedCases.map((c) => (
                          <option key={c.id} value={c.id}>
                            [{getDepartmentById(c.primaryDepartment).shortCode}] {c.title}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={handleAdmitAction}
                        className="w-full py-1.5 px-3 text-xs font-semibold text-white bg-[#0F2537] hover:bg-[#1E293B] rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t(lang, 'admitPatient')}</span>
                      </button>
                    </>
                  )}
                </div>

                {/* Active Patient List */}
                <div className="flex-1 overflow-y-auto divide-y divide-[#E2E8F0]">
                  {activePatients.length === 0 ? (
                    <div className="p-5 text-xs text-[#64748B] leading-relaxed text-center">
                      No active inpatients on the floor. Click <strong>Admit Patient</strong> above to begin rounds.
                    </div>
                  ) : (
                    activePatients.map((p) => {
                      const isSel = selectedPatientId === p.instanceId;
                      const dept = getDepartmentById(p.currentDepartment);
                      const timerFrozen = isPatientTimerFrozen(p);
                      const timerColor = timerFrozen
                        ? 'text-[#047857]'
                        : p.timeRemainingSec <= 30
                          ? 'text-[#C81E1E]'
                          : p.timeRemainingSec <= 60
                            ? 'text-[#B45309]'
                            : 'text-[#475569]';
                      return (
                        <button
                          key={p.instanceId}
                          type="button"
                          onClick={() => {
                            setSelectedPatientId(p.instanceId);
                            setSelectedRoomId(null);
                            clinicalAudio.click();
                          }}
                          className={`w-full text-left p-3.5 transition-colors cursor-pointer ${
                            isSel ? 'bg-[#F0FDFA]' : 'hover:bg-[#F8FAFC]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span
                              className={`font-semibold ${
                                p.stability < 40 || p.caseData.acuity === 'CRITICAL'
                                  ? 'text-[#C81E1E]'
                                  : p.caseData.acuity === 'URGENT'
                                    ? 'text-[#B45309]'
                                    : 'text-[#047857]'
                              }`}
                            >
                              {p.caseData.acuity}
                            </span>
                            <div className="flex items-center gap-2 font-mono tabular-nums">
                              <span className={`font-bold ${timerColor}`}>
                                {timerFrozen ? 'STABILIZED' : formatCountdown(p.timeRemainingSec)}
                              </span>
                              <span className="text-[#64748B]">{dept.shortCode}</span>
                            </div>
                          </div>
                          <div className="text-sm font-bold text-[#0F2537] mt-0.5 truncate">
                            {p.caseData.patientProfile.name}{' '}
                            <span className="font-normal text-xs text-[#64748B]">
                              {p.caseData.patientProfile.ageDisplay}, {p.caseData.patientProfile.sex}
                            </span>
                          </div>
                          <div className="text-xs text-[#475569] truncate mt-0.5">
                            {p.caseData.patientProfile.chiefComplaint}
                          </div>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                              <div
                                className={`h-full transition-all duration-300 ${
                                  p.stability < 40
                                    ? 'bg-[#C81E1E]'
                                    : p.stability < 70
                                      ? 'bg-[#D97706]'
                                      : 'bg-[#059669]'
                                }`}
                                style={{ width: `${Math.round(p.stability)}%` }}
                              />
                            </div>
                            <span className="font-mono text-[11px] font-semibold text-[#334155] tabular-nums">
                              {Math.round(p.stability)}%
                            </span>
                            {p.wrongDecisions.length > 0 && (
                              <span className="font-mono text-[10px] font-semibold text-[#C81E1E] tabular-nums">
                                ({p.wrongDecisions.length} err)
                              </span>
                            )}
                          </div>
                          <div className="mt-1 flex items-center justify-between text-[10px] font-mono text-[#64748B] tabular-nums">
                            <span>{t(lang, 'diagnosticBudget')}</span>
                            <span className="text-[#0D7A6F] font-semibold">
                              {formatTaka(Math.max(0, p.diagnosticBudgetBdt - p.diagnosticSpentBdt))}/
                              {formatTaka(p.diagnosticBudgetBdt)}
                            </span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Selected Room Inspector Mini Panel */}
                {inspectedRoom && (
                  <div className="p-3.5 bg-[#F8FAFC] border-t border-[#DCE4EC] space-y-2 shrink-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F2537]">{inspectedRoom.name}</span>
                      <span className="font-mono text-[11px] text-[#0D7A6F] font-semibold">
                        {inspectedRoom.shortCode}
                      </span>
                    </div>
                    <div className="text-xs text-[#475569]">
                      {inspectedRoom.staffName} · {inspectedRoom.staffRole}
                    </div>
                    <div className="text-[11px] text-[#64748B]">
                      Facilities: {inspectedRoom.equipment.map((e) => e.name).join(', ')}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveNav('departments')}
                      className="text-xs font-semibold text-[#0D7A6F] hover:underline cursor-pointer"
                    >
                      Manage & Upgrade Wing →
                    </button>
                  </div>
                )}
              </aside>

              {/* Center Interactive Hospital Floorplan Canvas */}
              <div className="flex-1 min-w-0 h-full relative">
                <HospitalCanvas
                  patients={patients}
                  selectedPatientId={selectedPatientId}
                  selectedRoomId={selectedRoomId}
                  onSelectPatient={(id) => {
                    setSelectedPatientId(id);
                    setSelectedRoomId(null);
                    clinicalAudio.click();
                  }}
                  onSelectRoom={(roomId) => {
                    setSelectedRoomId(roomId);
                    if (roomId) clinicalAudio.click();
                  }}
                  focusedDepartment={focusedDepartment}
                  onFocusDepartment={setFocusedDepartment}
                  simSpeed={simSpeed}
                  onChangeSimSpeed={setSimSpeed}
                  installedUpgrades={installedUpgrades}
                  lang={lang}
                />

                {/* Clinical Notification Toast */}
                {toastMessage && (
                  <div className="absolute top-14 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-20 bg-[#0F2537] text-white text-xs font-medium px-3.5 sm:px-4 py-2 rounded-lg shadow-lg sm:max-w-md text-center pointer-events-none">
                    {toastMessage}
                  </div>
                )}

                {/* Mobile Floating Patients & Ward Controls Trigger (Thumb Zone) */}
                {!selectedPatient && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileRosterOpen(true);
                      clinicalAudio.click();
                    }}
                    className="md:hidden absolute bottom-3 right-2.5 z-20 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0F2537] text-white text-xs font-semibold shadow-lg flex items-center gap-2 cursor-pointer"
                  >
                    <Users className="w-4 h-4 text-[#2DD4BF]" />
                    <span>
                      {lang === 'bn' ? 'রোগী ও কন্ট্রোল' : 'Patients'} ({activePatients.length})
                    </span>
                  </button>
                )}
              </div>

              {/* Mobile Ward Roster, Admission & Controls Bottom Sheet */}
              {mobileRosterOpen && (
                <div className="md:hidden fixed inset-0 z-40 flex flex-col justify-end bg-[#0F2537]/45 backdrop-blur-[1px]">
                  <button
                    type="button"
                    aria-label="Close ward roster"
                    onClick={() => setMobileRosterOpen(false)}
                    className="flex-1 w-full"
                  />
                  <div className="bg-white rounded-t-2xl max-h-[84dvh] flex flex-col overflow-hidden shadow-2xl border-t border-[#DCE4EC] pb-safe">
                    <div className="flex justify-center pt-2.5 pb-1 shrink-0">
                      <div className="w-10 h-1 rounded-full bg-[#CBD5E1]" />
                    </div>
                    <div className="px-4 py-2.5 border-b border-[#DCE4EC] flex items-center justify-between gap-2 shrink-0">
                      <div>
                        <div className="text-sm font-bold text-[#0F2537]">
                          {lang === 'bn' ? 'ভর্তি শিশু ও কন্ট্রোল' : 'Ward Roster & Controls'}
                        </div>
                        <div className="text-[11px] font-mono text-[#64748B] tabular-nums">
                          {activePatients.length}/8 · {formatTaka(budget)} · {avgRating}/100 · {completedCaseIds.length}/{allAvailableCases.length} OVER
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMobileRosterOpen(false)}
                        aria-label="Close sheet"
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto divide-y divide-[#E2E8F0]">
                      {/* Mode, Language & Audio Controls */}
                      <div className="p-3.5 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1 bg-white border border-[#DCE4EC] p-0.5 rounded-lg">
                          <button
                            type="button"
                            onClick={() => setGameMode('SHIFT')}
                            className={`min-h-[36px] px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                              gameMode === 'SHIFT' ? 'bg-[#0F2537] text-white' : 'text-[#475569]'
                            }`}
                          >
                            Shift
                          </button>
                          <button
                            type="button"
                            onClick={() => setGameMode('ACADEMIC_OSCE')}
                            className={`min-h-[36px] px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                              gameMode === 'ACADEMIC_OSCE' ? 'bg-[#0D7A6F] text-white' : 'text-[#475569]'
                            }`}
                          >
                            OSCE
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 bg-white border border-[#DCE4EC] p-0.5 rounded-lg">
                            <button
                              type="button"
                              onClick={() => setLang('en')}
                              className={`min-h-[36px] px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                                lang === 'en' ? 'bg-[#0F2537] text-white' : 'text-[#475569]'
                              }`}
                            >
                              EN
                            </button>
                            <button
                              type="button"
                              onClick={() => setLang('bn')}
                              className={`min-h-[36px] px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                                lang === 'bn' ? 'bg-[#0F2537] text-white' : 'text-[#475569]'
                              }`}
                            >
                              বাংলা
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg bg-white border border-[#DCE4EC] text-[#475569] cursor-pointer"
                          >
                            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Mobile Timer Preset Control */}
                        <div className="w-full flex items-center justify-between gap-2 pt-1.5 border-t border-[#E2E8F0]">
                          <span className="text-[11px] font-semibold text-[#475569] flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#0D7A6F]" />
                            <span>{t(lang, 'timerLabel')}</span>
                          </span>
                          <div className="flex items-center gap-1 bg-white border border-[#DCE4EC] p-0.5 rounded-lg">
                            {(
                              [
                                { id: 'STRICT', label: 'Strict' },
                                { id: 'STANDARD', label: 'Standard' },
                                { id: 'EXTENDED', label: 'Extended' },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setTimerPreset(opt.id)}
                                className={`min-h-[34px] px-2 py-1 text-[11px] font-semibold rounded-md cursor-pointer ${
                                  timerPreset === opt.id ? 'bg-[#0F2537] text-white' : 'text-[#475569]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Case Admission Selector */}
                      <div className="p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-bold text-[#0F2537]">Admit Clinical Case</div>
                          <span className="font-mono text-[11px] font-semibold text-[#047857] tabular-nums">
                            {completedCaseIds.length}/{allAvailableCases.length} OVER
                          </span>
                        </div>
                        {uncompletedCases.length === 0 ? (
                          <div className="rounded-lg border border-[#CBE7E3] bg-[#F2FAF9] p-3 space-y-2.5">
                            <div className="text-xs font-bold text-[#047857]">
                              {t(lang, 'allCasesOver')}
                            </div>
                            <p className="text-xs text-[#475569] leading-relaxed">
                              {lang === 'bn'
                                ? 'এই ডিভাইসের সব কেস OVER হয়েছে। যেকোনো কেস Repeat করতে নেলসন লাইব্রেরি খুলুন অথবা প্রগ্রেস রিসেট করুন।'
                                : 'All cases on this device are OVER. Repeat any case from the Nelson Reference Library or reset device progress.'}
                            </p>
                            <div className="grid grid-cols-1 gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setMobileRosterOpen(false);
                                  setActiveNav('reference');
                                }}
                                className="w-full min-h-[42px] py-2 px-3 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                              >
                                <BookOpen className="w-4 h-4" />
                                <span>{t(lang, 'repeatCase')} (Nelson)</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setCompletedRecords([]);
                                  showToast('Completed case progress reset on this device.');
                                }}
                                className="w-full min-h-[42px] py-2 px-3 text-xs font-semibold text-[#0F2537] bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                              >
                                <RotateCcw className="w-4 h-4" />
                                <span>{t(lang, 'resetCompleted')}</span>
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <select
                              aria-label="Choose clinical case to admit"
                              value={selectedCaseToAdmit}
                              onChange={(e) => setSelectedCaseToAdmit(e.target.value)}
                              className="w-full min-h-[42px] text-xs px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
                            >
                              <option value="RANDOM">
                                {t(lang, 'randomUnplayed')} ({uncompletedCases.length})
                              </option>
                              {uncompletedCases.map((c) => (
                                <option key={c.id} value={c.id}>
                                  [{getDepartmentById(c.primaryDepartment).shortCode}] {c.title}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={handleAdmitAction}
                              className="w-full min-h-[44px] py-2 px-3 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                              <span>{t(lang, 'admitPatient')}</span>
                            </button>
                          </>
                        )}
                      </div>

                      {/* Active Patients List */}
                      <div>
                        <div className="px-3.5 py-2 bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                          Active Children ({activePatients.length}/8)
                        </div>
                        {activePatients.length === 0 ? (
                          <div className="p-5 text-xs text-[#64748B] text-center">
                            No active inpatients. Tap <strong>{t(lang, 'admitPatient')}</strong> above.
                          </div>
                        ) : (
                          <div className="divide-y divide-[#E2E8F0]">
                            {activePatients.map((p) => {
                              const dept = getDepartmentById(p.currentDepartment);
                              const timerFrozen = isPatientTimerFrozen(p);
                              const timerColor = timerFrozen
                                ? 'text-[#047857]'
                                : p.timeRemainingSec <= 30
                                  ? 'text-[#C81E1E]'
                                  : p.timeRemainingSec <= 60
                                    ? 'text-[#B45309]'
                                    : 'text-[#475569]';
                              return (
                                <button
                                  key={p.instanceId}
                                  type="button"
                                  onClick={() => {
                                    setSelectedPatientId(p.instanceId);
                                    setSelectedRoomId(null);
                                    setMobileRosterOpen(false);
                                    clinicalAudio.click();
                                  }}
                                  className="w-full text-left p-3.5 active:bg-[#F0FDFA] transition-colors cursor-pointer"
                                >
                                  <div className="flex items-center justify-between gap-2 text-[11px]">
                                    <span
                                      className={`font-semibold ${
                                        p.stability < 40 || p.caseData.acuity === 'CRITICAL'
                                          ? 'text-[#C81E1E]'
                                          : p.caseData.acuity === 'URGENT'
                                            ? 'text-[#B45309]'
                                            : 'text-[#047857]'
                                      }`}
                                    >
                                      {p.caseData.acuity}
                                    </span>
                                    <div className="flex items-center gap-2 font-mono tabular-nums">
                                      <span className={`font-bold ${timerColor}`}>
                                        {timerFrozen ? 'STABILIZED' : formatCountdown(p.timeRemainingSec)}
                                      </span>
                                      <span className="text-[#64748B]">{dept.shortCode}</span>
                                    </div>
                                  </div>
                                  <div className="text-sm font-bold text-[#0F2537] mt-0.5 truncate">
                                    {p.caseData.patientProfile.name}{' '}
                                    <span className="font-normal text-xs text-[#64748B]">
                                      {p.caseData.patientProfile.ageDisplay}, {p.caseData.patientProfile.sex}
                                    </span>
                                  </div>
                                  <div className="text-xs text-[#475569] truncate mt-0.5">
                                    {p.caseData.patientProfile.chiefComplaint}
                                  </div>
                                  <div className="mt-2 flex items-center gap-2">
                                    <div className="flex-1 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                                      <div
                                        className={`h-full ${
                                          p.stability < 40
                                            ? 'bg-[#C81E1E]'
                                            : p.stability < 70
                                              ? 'bg-[#D97706]'
                                              : 'bg-[#059669]'
                                        }`}
                                        style={{ width: `${Math.round(p.stability)}%` }}
                                      />
                                    </div>
                                    <span className="font-mono text-[11px] font-semibold text-[#334155] tabular-nums">
                                      {Math.round(p.stability)}%
                                    </span>
                                    {p.wrongDecisions.length > 0 && (
                                      <span className="font-mono text-[10px] font-semibold text-[#C81E1E] tabular-nums">
                                        ({p.wrongDecisions.length} err)
                                      </span>
                                    )}
                                  </div>
                                  <div className="mt-1 flex items-center justify-between text-[11px] font-mono text-[#64748B] tabular-nums">
                                    <span>{t(lang, 'diagnosticBudget')}</span>
                                    <span className="text-[#0D7A6F] font-semibold">
                                      {formatTaka(Math.max(0, p.diagnosticBudgetBdt - p.diagnosticSpentBdt))}/
                                      {formatTaka(p.diagnosticBudgetBdt)}
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Selected Room Mini Summary on Mobile */}
                      {inspectedRoom && (
                        <div className="p-3.5 bg-[#F8FAFC] space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[#0F2537]">{inspectedRoom.name}</span>
                            <span className="font-mono text-[#0D7A6F] font-semibold">{inspectedRoom.shortCode}</span>
                          </div>
                          <div className="text-xs text-[#475569]">
                            {inspectedRoom.staffName} · {inspectedRoom.staffRole}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setMobileRosterOpen(false);
                              setActiveNav('departments');
                            }}
                            className="text-xs font-semibold text-[#0D7A6F] py-1 cursor-pointer"
                          >
                            Manage &amp; Upgrade Wing →
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Right Clinical Diagnostic Workstation Drawer */}
              {selectedPatient ? (
                <PatientChartDrawer
                  patient={selectedPatient}
                  gameMode={gameMode}
                  budget={budget}
                  lang={lang}
                  onClose={() => setSelectedPatientId(null)}
                  onPerformExam={handlePerformExam}
                  onOrderInvestigation={handleOrderInvestigation}
                  onTransferDepartment={handleTransferDepartment}
                  onConfirmDiagnosis={handleConfirmDiagnosis}
                  onApplyTreatment={handleApplyTreatment}
                  onUpdateNotes={handleUpdateNotes}
                  onCompleteCase={handleCompleteCase}
                />
              ) : (
                <aside className="hidden xl:flex w-[320px] bg-white border-l border-[#DCE4EC] flex-col items-center justify-center p-8 text-center shrink-0">
                  <Stethoscope className="w-8 h-8 text-[#94A3B8] mb-3" />
                  <div className="text-sm font-bold text-[#0F2537]">Clinical Chart Ready</div>
                  <p className="text-xs text-[#64748B] mt-1.5 leading-relaxed">
                    {t(lang, 'noPatientSelected')}
                  </p>
                </aside>
              )}
            </div>
          )}

          {activeNav === 'departments' && (
            <div className="flex-1 overflow-y-auto">
              <DepartmentsPanel
                patients={patients}
                budget={budget}
                installedUpgrades={installedUpgrades}
                lang={lang}
                onPurchaseUpgrade={handlePurchaseUpgrade}
                onJumpToDepartment={(deptId) => {
                  setFocusedDepartment(deptId);
                  setActiveNav('floor');
                }}
              />
            </div>
          )}

          {activeNav === 'reference' && (
            <div className="flex-1 overflow-y-auto">
              <TextbookReferencePanel
                cases={allAvailableCases}
                completedCaseIds={completedCaseIds}
                lang={lang}
                onAdmitCase={(c) => {
                  setScreen('PLAYING');
                  admitCase(c, { isReplay: completedCaseIdSet.has(c.id) });
                }}
              />
            </div>
          )}

          {activeNav === 'academic' && (
            <div className="flex-1 overflow-y-auto">
              <AcademicLogPanel
                records={completedRecords}
                totalCurriculumCases={CLINICAL_CASES.length}
                lang={lang}
                onInspectRecord={(rec) => {
                  setDebriefInitialTab('sba');
                  setActiveDebrief(rec);
                }}
                onRepeatCase={(c) => {
                  setScreen('PLAYING');
                  admitCase(c, { isReplay: true });
                }}
                onClearHistory={() => {
                  setCompletedRecords([]);
                  showToast('Academic clinical log cleared.');
                }}
              />
            </div>
          )}

          {activeNav === 'author' && (
            <div className="flex-1 overflow-y-auto">
              <CaseAuthorPanel
                customCases={customCases}
                lang={lang}
                onSaveCustomCase={handleSaveCustomCase}
                onDeleteCustomCase={handleDeleteCustomCase}
                onAdmitSpecificCase={(c) => {
                  admitCase(c);
                }}
              />
            </div>
          )}

          {/* Mobile 5-Tab Bottom Navigation Bar */}
          <nav
            aria-label="Primary mobile navigation"
            className="md:hidden grid grid-cols-5 h-14 pb-safe bg-white border-t border-[#DCE4EC] shrink-0 z-20"
          >
            {(
              [
                { id: 'floor', label: lang === 'bn' ? 'ফ্লোর' : 'Floor', icon: MapIcon },
                { id: 'departments', label: lang === 'bn' ? 'উইং' : 'Wings', icon: Building2 },
                { id: 'reference', label: lang === 'bn' ? 'নেলসন' : 'Nelson', icon: BookOpen },
                { id: 'academic', label: lang === 'bn' ? 'লগ' : 'Log', icon: ClipboardList },
                { id: 'author', label: lang === 'bn' ? 'তৈরি' : 'Author', icon: FilePlus2 },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    setMobileRosterOpen(false);
                  }}
                  className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors cursor-pointer ${
                    active ? 'text-[#0D7A6F]' : 'text-[#64748B]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate max-w-full px-1">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Post-Case Academic Debrief & 5-Option SBA Quiz Modal */}
      {activeDebrief && (
        <AcademicDebriefModal
          record={activeDebrief}
          initialTab={debriefInitialTab}
          onSaveSbaResult={handleSaveSbaResult}
          onClose={() => setActiveDebrief(null)}
        />
      )}

      {/* Mortality / Game Over Modal */}
      {gameOverRecord && (
        <GameOverModal
          record={gameOverRecord}
          lang={lang}
          casesSolvedInShift={casesSolvedInShift}
          onOpenDebriefAndSba={() => {
            const rec = gameOverRecord;
            setGameOverRecord(null);
            setDebriefInitialTab('sba');
            setActiveDebrief(rec);
          }}
          onRetryCase={handleRetryCase}
          onStartNewShift={handleStartNewShift}
        />
      )}
    </div>
  );
}
