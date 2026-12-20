import React, { useState } from 'react';
import { AcuityLevel, ClinicalCase, DepartmentId, LanguageCode } from '../types/clinical';
import { DEPARTMENTS } from '../data/departments';
import { t } from '../utils/i18n';
import { Plus, Play, Trash2 } from 'lucide-react';

interface CaseAuthorPanelProps {
  customCases: ClinicalCase[];
  lang: LanguageCode;
  onSaveCustomCase: (newCase: ClinicalCase) => void;
  onDeleteCustomCase: (caseId: string) => void;
  onAdmitSpecificCase: (caseData: ClinicalCase) => void;
}

export const CaseAuthorPanel: React.FC<CaseAuthorPanelProps> = ({
  customCases,
  lang,
  onSaveCustomCase,
  onDeleteCustomCase,
  onAdmitSpecificCase,
}) => {
  const [patientName, setPatientName] = useState('Nusrat Jahan');
  const [age, setAge] = useState(8);
  const [ageDisplay, setAgeDisplay] = useState('8 yr');
  const [weightKg, setWeightKg] = useState(24);
  const [sex, setSex] = useState<'M' | 'F'>('F');
  const [chiefComplaint, setChiefComplaint] = useState(
    'Cola-colored urine, periorbital puffiness, and persistent fever in a child with a ventriculoatrial (VA) shunt'
  );
  const [department, setDepartment] = useState<DepartmentId>('nephrology');
  const [acuity, setAcuity] = useState<AcuityLevel>('URGENT');
  const [diagnosisName, setDiagnosisName] = useState('Shunt Nephritis (Secondary Immune-Complex MPGN)');
  const [icd10, setIcd10] = useState('N05.5');
  const [nelsonChapter, setNelsonChapter] = useState('Ch. 560.1');
  const [nelsonPages, setNelsonPages] = useState('p. 3196');
  const [diff1, setDiff1] = useState('Acute Poststreptococcal Glomerulonephritis (APSGN)');
  const [diff2, setDiff2] = useState('Lupus Nephritis (WHO Class IV)');
  const [historyFinding, setHistoryFinding] = useState(
    'Ventriculoatrial (VA) shunt placed for congenital hydrocephalus 3 years ago; 10 days of low-grade fevers, malaise, and tea-colored urine.'
  );
  const [examFinding, setExamFinding] = useState(
    'BP 128/84 mmHg (>95th percentile for age/height), periorbital edema, mild hepatosplenomegaly, and palpable VA shunt tract.'
  );
  const [echoFinding, setEchoFinding] = useState(
    'Bilateral mildly enlarged echogenic kidneys (9.6 cm) with preserved cortical Doppler perfusion; no hydronephrosis or calculi.'
  );
  const [requiredTx, setRequiredTx] = useState(
    'Targeted IV Vancomycin + Prompt Neurosurgical VA Shunt Removal / Externalization'
  );
  const [contraindicatedTx, setContraindicatedTx] = useState(
    'High-Dose IV Cyclophosphamide Alone Without Eradicating Infected VA Shunt'
  );
  const [pathophysiology, setPathophysiology] = useState(
    'Chronic low-virulence Staphylococcus epidermidis colonization of a ventriculoatrial shunt generates circulating immune complexes that deposit in the glomerular subendothelial space, activating the classic complement pathway (low C3/C4) and producing secondary MPGN.'
  );
  const [pearl, setPearl] = useState(
    'Shunt nephritis is a classic Nelson Ch. 559.6 / 560.1 cause of hypocomplementemic GN; eradicating the infected shunt usually resolves the glomerulopathy.'
  );
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!diagnosisName.trim() || !icd10.trim() || !chiefComplaint.trim()) return;

    const id = `custom_${Date.now()}`;
    const builtCase: ClinicalCase = {
      id,
      title: chiefComplaint.trim(),
      icd10: icd10.trim().toUpperCase(),
      diagnosisName: diagnosisName.trim(),
      primaryDepartment: department,
      initialDepartment: department === 'picu' ? 'ped_ed' : department,
      acuity,
      difficulty: 'RESIDENT',
      nelsonRef: {
        bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
        part: 'Part XXI: Nephrology',
        chapter: nelsonChapter.trim() || 'Ch. 560.1',
        pages: nelsonPages.trim() || 'p. 3196',
        author: 'Faculty Custom Module',
        sectionId: 'GLOMERULAR_HEMATURIA',
      },
      patientProfile: {
        name: patientName.trim() || 'Academic Pediatric Case',
        age: Number(age) || 8,
        ageDisplay: ageDisplay.trim() || `${Number(age) || 8} yr`,
        weightKg: Number(weightKg) || undefined,
        sex,
        chiefComplaint: chiefComplaint.trim(),
        arrivalMethod: acuity === 'CRITICAL' ? 'Ambulance' : 'Referral',
        triageNote: `Faculty-authored pediatric nephrology teaching case for ${department.replace('_', ' ')} rounds.`,
      },
      vitals:
        acuity === 'CRITICAL'
          ? { hr: 136, sbp: 138, dbp: 90, spo2: 92, rr: 30, temp: 38.8, gcs: 14 }
          : { hr: 112, sbp: 128, dbp: 84, spo2: 97, rr: 22, temp: 38.2, gcs: 15 },
      deteriorationRate: acuity === 'CRITICAL' ? 1.8 : 0.8,
      exams: {
        history_hpi: {
          finding: historyFinding.trim(),
          discoveredSymptoms: ['Key pediatric nephrology HPI clue uncovered'],
          isAbnormal: true,
        },
        exam_cardiopulm: {
          finding: examFinding.trim(),
          discoveredSymptoms: ['Pediatric BP / volume status finding uncovered'],
          isAbnormal: true,
        },
        exam_abdomen: {
          finding: 'Soft abdomen without rebound; mild hepatosplenomegaly without renal mass.',
          discoveredSymptoms: [],
          isAbnormal: false,
        },
        exam_neuro: {
          finding: 'Alert and interactive for age; no focal deficit or encephalopathy.',
          discoveredSymptoms: [],
          isAbnormal: false,
        },
        exam_msk_vasc: {
          finding: 'No palpable purpura, malar rash, or joint swelling; capillary refill <2 sec.',
          discoveredSymptoms: [],
          isAbnormal: false,
        },
        exam_special_signs: {
          finding: examFinding.trim(),
          discoveredSymptoms: ['Confirmatory pediatric exam finding'],
          isAbnormal: true,
        },
      },
      keyInvestigations: ['ua_microscopy', 'complement_serology', 'renal_usg_doppler'],
      investigations: {
        ua_microscopy: {
          summary: 'Active nephritic urinary sediment with dysmorphic RBCs, RBC casts, and 2+ proteinuria.',
          metrics: [
            { label: 'Urine Dipstick Blood / Protein', value: '3+ / 2+', unit: '', reference: 'Negative', flag: 'HIGH' },
            { label: 'Urine Microscopy', value: 'Dysmorphic RBCs + RBC casts', unit: '/hpf', reference: '<5 RBC/hpf', flag: 'CRITICAL' },
          ],
          isDiagnosticKey: true,
        },
        complement_serology: {
          summary: 'Hypocomplementemia with low C3 and C4 (classic pathway activation) plus elevated inflammatory markers.',
          metrics: [
            { label: 'Serum C3', value: '34', unit: 'mg/dL', reference: '85-160', flag: 'LOW' },
            { label: 'Serum C4', value: '8', unit: 'mg/dL', reference: '15-45', flag: 'LOW' },
          ],
          isDiagnosticKey: true,
        },
        renal_usg_doppler: {
          summary: echoFinding.trim(),
          imagingModality: 'USG',
          imagingFindings: [echoFinding.trim()],
          isDiagnosticKey: true,
        },
      },
      differentials: [
        { icd10: icd10.trim().toUpperCase(), name: diagnosisName.trim(), departmentId: department },
        { icd10: 'N00.9', name: diff1.trim() || 'Acute Poststreptococcal GN', departmentId: 'nephrology' },
        { icd10: 'M32.14', name: diff2.trim() || 'Lupus Nephritis (WHO Class IV)', departmentId: 'ped_ed' },
      ],
      treatments: [
        {
          id: `${id}_tx1`,
          name: requiredTx.trim(),
          category: 'PHARMACOTHERAPY',
          description: 'Primary faculty-defined Nelson-aligned pediatric therapy.',
          isRequired: true,
          stabilityDelta: 36,
        },
        {
          id: `${id}_tx2`,
          name: 'Pediatric BP Control, Strict Intake/Output & Nephrology Follow-Up',
          category: 'STABILIZATION',
          description: 'Serial pediatric blood pressure, creatinine, complement, and fluid monitoring.',
          isRequired: true,
          stabilityDelta: 16,
        },
        {
          id: `${id}_tx3`,
          name: contraindicatedTx.trim(),
          category: 'CONTRAINDICATED',
          description: 'Suboptimal / unsafe pediatric management choice.',
          isRequired: false,
          isContraindicated: true,
          contraindicationReason: 'Faculty-marked unsafe management choice for this pediatric clinical scenario.',
          stabilityDelta: -24,
        },
      ],
      academicDebrief: {
        pathophysiology: pathophysiology.trim(),
        diagnosticCriteria: `Faculty Case Criteria for ${diagnosisName.trim()} (${icd10.trim().toUpperCase()}).`,
        clinicalPearls: [pearl.trim()],
        guidelineReference: `Nelson Textbook of Pediatrics (22nd Ed.) · ${nelsonChapter.trim() || 'Ch. 560.1'} (${nelsonPages.trim() || 'p. 3196'}) — Victoria Pediatric Hospital`,
      },
      textbookMonograph: {
        epidemiologyAndEtiology: `Faculty-authored pediatric nephrology teaching case (${diagnosisName.trim()}). ${historyFinding.trim()}`,
        pathogenesisAndPathology: pathophysiology.trim(),
        clinicalManifestations: `${chiefComplaint.trim()}. Key exam: ${examFinding.trim()}`,
        diagnosticWorkup: `Urinalysis microscopy, complement C3/C4 serology, and renal ultrasound/Doppler: ${echoFinding.trim()}`,
        managementAndDosing: `Core therapy: ${requiredTx.trim()}. Avoid: ${contraindicatedTx.trim()}.`,
        complicationsAndPrognosis: pearl.trim(),
      },
      isCustom: true,
    };

    onSaveCustomCase(builtCase);
    setSavedNotice(`Saved "${builtCase.diagnosisName}" to Victoria Pediatric Hospital custom bank.`);
    setTimeout(() => setSavedNotice(null), 4000);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 sm:space-y-8">
      <div className="border-b border-[#DCE4EC] pb-4 sm:pb-5">
        <div className="text-xs font-medium text-[#64748B] mb-1">
          Pandoras Box The Game · Victoria Pediatric Hospital · Curriculum Authoring
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#0F2537] tracking-tight">
          {t(lang, 'customCaseTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-[#475569] mt-1 max-w-2xl">
          Design custom pediatric nephrology OSCE or ward-round cases with ICD-10 codes, Nelson chapter citations, diagnostic findings, contraindication traps, and complete disease monographs—then admit them directly onto the hospital floor.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Form Column */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-[#DCE4EC] rounded-xl p-4 sm:p-6 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Pediatric Patient Name</label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                required
                className="w-full text-sm px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537] focus:outline-none focus:ring-2 focus:ring-[#0D7A6F]/30"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Age Display</label>
              <input
                type="text"
                value={ageDisplay}
                onChange={(e) => {
                  setAgeDisplay(e.target.value);
                  const parsed = parseFloat(e.target.value);
                  if (!Number.isNaN(parsed)) setAge(parsed);
                }}
                placeholder="e.g. 8 yr, 4 mo"
                required
                className="w-full text-sm font-mono px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Weight (kg) / Sex</label>
              <div className="flex gap-1.5">
                <input
                  type="number"
                  step="0.5"
                  min={1}
                  max={100}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-1/2 text-sm font-mono px-2 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
                />
                <select
                  value={sex}
                  onChange={(e) => setSex(e.target.value as 'M' | 'F')}
                  className="w-1/2 text-sm px-2 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
                >
                  <option value="M">M</option>
                  <option value="F">F</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Target Pediatric Wing</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value as DepartmentId)}
                className="w-full text-sm px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
              >
                {DEPARTMENTS.filter(
                  (d) => !['radiology', 'clinical_lab', 'biopsy_path', 'genetics_subspec'].includes(d.id)
                ).map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Clinical Acuity</label>
              <select
                value={acuity}
                onChange={(e) => setAcuity(e.target.value as AcuityLevel)}
                className="w-full text-sm px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
              >
                <option value="CRITICAL">CRITICAL (Immediate Pediatric Resuscitation)</option>
                <option value="URGENT">URGENT (Acute Pediatric Inpatient)</option>
                <option value="STABLE">STABLE (Subspecialty Consultation / Workup)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F2537] mb-1">Chief Complaint</label>
            <input
              type="text"
              value={chiefComplaint}
              onChange={(e) => setChiefComplaint(e.target.value)}
              required
              className="w-full text-sm px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">True Final Diagnosis</label>
              <input
                type="text"
                value={diagnosisName}
                onChange={(e) => setDiagnosisName(e.target.value)}
                required
                className="w-full text-sm px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">ICD-10 Code</label>
              <input
                type="text"
                value={icd10}
                onChange={(e) => setIcd10(e.target.value)}
                required
                className="w-full text-sm font-mono px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Nelson Ch. / Page</label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={nelsonChapter}
                  onChange={(e) => setNelsonChapter(e.target.value)}
                  placeholder="Ch. 560.1"
                  className="w-1/2 text-xs font-mono px-2 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
                />
                <input
                  type="text"
                  value={nelsonPages}
                  onChange={(e) => setNelsonPages(e.target.value)}
                  placeholder="p. 3196"
                  className="w-1/2 text-xs font-mono px-2 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Distractor Differential 1</label>
              <input
                type="text"
                value={diff1}
                onChange={(e) => setDiff1(e.target.value)}
                className="w-full text-sm px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Distractor Differential 2</label>
              <input
                type="text"
                value={diff2}
                onChange={(e) => setDiff2(e.target.value)}
                className="w-full text-sm px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Pediatric History Finding (HPI)</label>
              <textarea
                rows={2}
                value={historyFinding}
                onChange={(e) => setHistoryFinding(e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Key Pediatric Exam / BP Sign</label>
              <textarea
                rows={2}
                value={examFinding}
                onChange={(e) => setExamFinding(e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F2537] mb-1">Key Renal Ultrasound / Imaging Finding</label>
            <input
              type="text"
              value={echoFinding}
              onChange={(e) => setEchoFinding(e.target.value)}
              className="w-full text-sm px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Required Pediatric Treatment</label>
              <input
                type="text"
                value={requiredTx}
                onChange={(e) => setRequiredTx(e.target.value)}
                required
                className="w-full text-sm px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0F2537] mb-1">Contraindicated Distractor Order</label>
              <input
                type="text"
                value={contraindicatedTx}
                onChange={(e) => setContraindicatedTx(e.target.value)}
                className="w-full text-sm px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F2537] mb-1">Academic Pathophysiology & Nelson Clinical Pearl</label>
            <textarea
              rows={2}
              value={pathophysiology}
              onChange={(e) => setPathophysiology(e.target.value)}
              className="w-full text-xs px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537] mb-2"
            />
            <input
              type="text"
              value={pearl}
              onChange={(e) => setPearl(e.target.value)}
              placeholder="High-yield Nelson exam pearl"
              className="w-full text-xs px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2537]"
            />
          </div>

          {savedNotice && (
            <div className="text-xs font-semibold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg px-3.5 py-2.5">
              {savedNotice}
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[44px] py-2.5 px-4 text-sm font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Save Teaching Case to Hospital Bank</span>
          </button>
        </form>

        {/* Saved Custom Cases Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0F2537]">
              Faculty Custom Case Bank ({customCases.length})
            </h2>
          </div>

          {customCases.length === 0 ? (
            <div className="bg-white border border-[#DCE4EC] rounded-xl p-5 sm:p-6 text-xs text-[#64748B] leading-relaxed">
              No custom faculty cases saved yet. Use the form on the left to author a teaching case—for example, from your own ward rounds or postgraduate OSCE curriculum—and launch it live onto the hospital floorplan.
            </div>
          ) : (
            <div className="space-y-3">
              {customCases.map((c) => (
                <div key={c.id} className="bg-white border border-[#DCE4EC] rounded-xl p-4 space-y-3">
                  <div>
                    <div className="text-xs font-mono text-[#64748B]">
                      {c.icd10} · {c.acuity} · {c.primaryDepartment.replace('_', ' ')}
                    </div>
                    <div className="text-sm font-bold text-[#0F2537] mt-0.5">{c.diagnosisName}</div>
                    <p className="text-xs text-[#475569] mt-1">{c.patientProfile.chiefComplaint}</p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F1F5F9]">
                    <button
                      type="button"
                      onClick={() => onAdmitSpecificCase(c)}
                      className="min-h-[40px] px-3.5 py-2 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Admit to Floor</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCustomCase(c.id)}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#64748B] hover:text-[#C81E1E] rounded-lg transition-colors cursor-pointer"
                      aria-label="Delete custom case"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
