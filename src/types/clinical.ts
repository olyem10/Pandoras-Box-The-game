export type DepartmentId =
  | 'ped_ed'
  | 'nephrology'
  | 'dialysis'
  | 'picu'
  | 'biopsy_path'
  | 'radiology'
  | 'clinical_lab'
  | 'surg_transplant'
  | 'nicu'
  | 'genetics_subspec';

export type LanguageCode = 'en' | 'bn';

export type GameMode = 'SHIFT' | 'ACADEMIC_OSCE';

export type AcuityLevel = 'CRITICAL' | 'URGENT' | 'STABLE';

export type EcgPattern =
  | 'NORMAL_SINUS'
  | 'ANTERIOR_STEMI'
  | 'SINUS_TACHY_S1Q3T3'
  | 'ELECTRICAL_ALTERNANS'
  | 'ATRIAL_FIBRILLATION_RVR'
  | 'PEAKED_T_HYPERKALEMIA'
  | 'SINUS_TACHYCARDIA';

export type TextbookSectionId =
  | 'GLOMERULAR_HEMATURIA'
  | 'MULTISYSTEM_TMA'
  | 'TUBULOINTERSTITIAL_CYSTIC'
  | 'PROTEINURIA_NEPHROTIC'
  | 'TUBULAR_TRANSPORT'
  | 'AKI_CKD_TRANSPLANT'
  | 'RHEUM_ARTHRITIS_SPA'
  | 'RHEUM_CTD_MYOSITIS'
  | 'RHEUM_VASCULITIS_KD'
  | 'RHEUM_HYPERINFLAM_PAIN';

export interface RoomEquipment {
  id: string;
  name: string;
  type:
    | 'bed'
    | 'trauma_bed'
    | 'icu_bed'
    | 'or_table'
    | 'ct_scanner'
    | 'mri_scanner'
    | 'xray_unit'
    | 'ultrasound'
    | 'cath_arm'
    | 'lab_analyzer'
    | 'desk'
    | 'waiting_chairs'
    | 'spirometer'
    | 'eeg_unit'
    | 'cast_table';
  rx: number;
  ry: number;
}

export interface HospitalRoom {
  id: string;
  departmentId: DepartmentId;
  name: string;
  shortCode: string;
  x: number;
  y: number;
  w: number;
  h: number;
  doorX: number;
  doorY: number;
  capacity: number;
  role: 'triage' | 'consult' | 'ward' | 'diagnostic' | 'procedure' | 'surgery' | 'critical' | 'waiting';
  equipment: RoomEquipment[];
  staffName: string;
  staffRole: string;
}

export interface FacilityUpgrade {
  id: string;
  departmentId: DepartmentId;
  name: string;
  cost: number;
  description: string;
  clinicalBenefit: string;
  turnaroundBonusPct: number;
  unlocksTests?: string[];
}

export interface DepartmentDefinition {
  id: DepartmentId;
  name: string;
  nameBn: string;
  shortCode: string;
  chiefTitle: string;
  floorTint: string;
  accentHex: string;
  borderHex: string;
  description: string;
  facilitiesSummary: string[];
  rooms: HospitalRoom[];
  upgrades: FacilityUpgrade[];
}

export interface VitalSigns {
  hr: number;
  sbp: number;
  dbp: number;
  spo2: number;
  rr: number;
  temp: number;
  gcs: number;
}

export type ExamId =
  | 'history_hpi'
  | 'exam_cardiopulm'
  | 'exam_abdomen'
  | 'exam_neuro'
  | 'exam_msk_vasc'
  | 'exam_special_signs';

export type InvestigationCategory = 'LAB' | 'IMAGING' | 'SPECIALIST';

export interface InvestigationDefinition {
  id: string;
  name: string;
  shortName: string;
  category: InvestigationCategory;
  departmentId: DepartmentId;
  targetRoomId: string;
  cost: number;
  durationSec: number;
  requiresUpgradeId?: string;
  description: string;
}

export interface LabMetric {
  label: string;
  value: string;
  unit: string;
  reference: string;
  flag: 'NORMAL' | 'HIGH' | 'LOW' | 'CRITICAL';
}

export interface InvestigationResultData {
  summary: string;
  metrics?: LabMetric[];
  ecgPattern?: EcgPattern;
  imagingModality?: 'CXR' | 'CT_HEAD' | 'CTPA' | 'CT_ABD' | 'ECHO' | 'MRI' | 'ANGIO' | 'USG' | 'BIOPSY' | 'GENETICS';
  imagingFindings?: string[];
  isDiagnosticKey?: boolean;
}

export interface TreatmentOption {
  id: string;
  name: string;
  category: 'STABILIZATION' | 'PHARMACOTHERAPY' | 'PROCEDURE' | 'CONTRAINDICATED';
  requiredDepartmentId?: DepartmentId;
  description: string;
  isRequired: boolean;
  isContraindicated?: boolean;
  contraindicationReason?: string;
  stabilityDelta: number;
}

export interface DifferentialOption {
  icd10: string;
  name: string;
  departmentId: DepartmentId;
}

export interface NelsonReference {
  bookTitle: string;
  part: string;
  chapter: string;
  pages: string;
  author: string;
  sectionId: TextbookSectionId;
}

export interface TextbookMonograph {
  epidemiologyAndEtiology: string;
  pathogenesisAndPathology: string;
  clinicalManifestations: string;
  diagnosticWorkup: string;
  managementAndDosing: string;
  complicationsAndPrognosis: string;
}

export interface ClinicalCase {
  id: string;
  title: string;
  icd10: string;
  diagnosisName: string;
  primaryDepartment: DepartmentId;
  initialDepartment: DepartmentId;
  acuity: AcuityLevel;
  difficulty: 'INTERN' | 'RESIDENT' | 'ATTENDING';
  nelsonRef: NelsonReference;
  patientProfile: {
    name: string;
    ageDisplay: string; // e.g. "7 yr", "4 mo", "5 days"
    age: number; // years (fractional for infants/neonates)
    sex: 'M' | 'F';
    weightKg?: number;
    heightCm?: number;
    chiefComplaint: string;
    arrivalMethod: 'Ambulance' | 'Walk-In' | 'Referral' | 'NICU Transfer';
    triageNote: string;
  };
  vitals: VitalSigns;
  deteriorationRate: number;
  exams: Record<
    ExamId,
    {
      finding: string;
      discoveredSymptoms: string[];
      isAbnormal: boolean;
    }
  >;
  keyInvestigations: string[];
  investigations: Record<string, InvestigationResultData>;
  differentials: DifferentialOption[];
  treatments: TreatmentOption[];
  academicDebrief: {
    pathophysiology: string;
    diagnosticCriteria: string;
    clinicalPearls: string[];
    guidelineReference: string;
    scoringSystem?: string;
  };
  textbookMonograph: TextbookMonograph;
  isCustom?: boolean;
}

export interface OrderedInvestigationState {
  id: string;
  status: 'PENDING' | 'COMPLETE';
  progress: number;
  orderedAt: number;
}

export type TimerPreset = 'STRICT' | 'STANDARD' | 'EXTENDED';

export type DeathCause = 'TIMEOUT' | 'INSTABILITY';

export interface WrongDecisionEvent {
  id: string;
  category: 'DIAGNOSIS' | 'TREATMENT' | 'INVESTIGATION' | 'TRANSFER';
  action: string;
  reason: string;
  stabilityPenalty: number;
  timestamp: number;
}

export interface SbaQuestion {
  id: string;
  caseId: string;
  topicTag: string;
  difficulty: 'BOARD_HARD' | 'FELLOWSHIP';
  stem: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  explanation: string;
  nelsonCitation: string;
}

export interface SbaQuizResult {
  correct: number;
  total: number;
  answeredIndices: Record<string, number>;
  completedAt: string;
}

export interface ActivePatient {
  instanceId: string;
  caseData: ClinicalCase;
  currentDepartment: DepartmentId;
  currentRoomId: string;
  targetRoomId: string;
  x: number;
  y: number;
  status: 'WALKING' | 'WAITING' | 'IN_EXAM' | 'IN_DIAGNOSTICS' | 'TREATING' | 'DISCHARGED' | 'DECEASED';
  stability: number;
  timeLimitSec: number;
  timeRemainingSec: number;
  lowTimeWarned?: boolean;
  admittedAt: number;
  completedExams: ExamId[];
  discoveredSymptoms: string[];
  orderedInvestigations: Record<string, OrderedInvestigationState>;
  diagnosticBudgetBdt: number;
  diagnosticSpentBdt: number;
  selectedDiagnosisIcd10: string | null;
  diagnosisLocked: boolean;
  diagnosisCorrect: boolean | null;
  appliedTreatments: string[];
  harmEvents: { treatmentName: string; reason: string }[];
  wrongDecisions: WrongDecisionEvent[];
  clinicalNotes: string;
  vitalsLive: VitalSigns;
}

export interface CompletedCaseRecord {
  id: string;
  caseId: string;
  patientName: string;
  diagnosisName: string;
  icd10: string;
  departmentId: DepartmentId;
  mode: GameMode;
  completedAt: string;
  outcome: 'CURED' | 'STABILIZED' | 'DECEASED';
  deathCause?: DeathCause;
  scores: {
    total: number;
    historyAndExam: number;
    diagnosticStewardship: number;
    diagnosisAccuracy: number;
    treatmentSafety: number;
  };
  correctDiagnosis: boolean;
  testsOrderedCount: number;
  necessaryTestsOrdered: number;
  totalKeyTests: number;
  diagnosticBudgetBdt?: number;
  diagnosticSpentBdt?: number;
  isReplay?: boolean;
  harmEventsCount: number;
  wrongDecisionsCount?: number;
  wrongDecisions?: WrongDecisionEvent[];
  sbaResult?: SbaQuizResult;
  timeSeconds: number;
  caseData: ClinicalCase;
}
