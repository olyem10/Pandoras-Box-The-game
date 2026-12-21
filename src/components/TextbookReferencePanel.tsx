import React, { useMemo, useRef, useState } from 'react';
import { ClinicalCase, LanguageCode, TextbookSectionId } from '../types/clinical';
import { getDepartmentById } from '../data/departments';
import { getInvestigationById } from '../data/investigations';
import { calculateCaseDiagnosticBudget, formatTaka } from '../utils/currency';
import { t } from '../utils/i18n';
import {
  BookOpen,
  CheckCircle2,
  Play,
  RotateCcw,
  Search,
  Stethoscope,
  FlaskConical,
  AlertCircle,
  Calculator,
} from 'lucide-react';

interface TextbookReferencePanelProps {
  cases: ClinicalCase[];
  completedCaseIds: string[];
  lang: LanguageCode;
  onAdmitCase: (caseData: ClinicalCase) => void;
}

const SECTION_FILTERS: { id: 'ALL' | TextbookSectionId; label: string; chapters: string }[] = [
  { id: 'ALL', label: 'All Chapters', chapters: 'Part XIV & XXI' },
  { id: 'RHEUM_ARTHRITIS_SPA', label: 'JIA, sJIA & SpA', chapters: 'Ch. 194–198' },
  { id: 'RHEUM_CTD_MYOSITIS', label: 'SLE, JDM, JSSc & Sjögren', chapters: 'Ch. 199–203' },
  { id: 'RHEUM_VASCULITIS_KD', label: 'KD, Behçet & Vasculitis', chapters: 'Ch. 202, 208, 210' },
  { id: 'RHEUM_HYPERINFLAM_PAIN', label: 'MAS, SAVI, Sarcoid & Pain', chapters: 'Ch. 205–213' },
  { id: 'GLOMERULAR_HEMATURIA', label: 'Glomerular & Hematuria', chapters: 'Ch. 558–559' },
  { id: 'MULTISYSTEM_TMA', label: 'Multisystem & TMA', chapters: 'Ch. 560' },
  { id: 'TUBULOINTERSTITIAL_CYSTIC', label: 'Tubulointerstitial & Cystic', chapters: 'Ch. 561–564' },
  { id: 'PROTEINURIA_NEPHROTIC', label: 'Proteinuria & Nephrotic', chapters: 'Ch. 565–567' },
  { id: 'TUBULAR_TRANSPORT', label: 'Tubular & RTA', chapters: 'Ch. 568–571' },
  { id: 'AKI_CKD_TRANSPLANT', label: 'AKI, CKD & Transplant', chapters: 'Ch. 572–573' },
];

export const TextbookReferencePanel: React.FC<TextbookReferencePanelProps> = ({
  cases,
  completedCaseIds,
  lang,
  onAdmitCase,
}) => {
  const [selectedSection, setSelectedSection] = useState<'ALL' | TextbookSectionId>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(cases[0]?.id || '');
  const monographRef = useRef<HTMLDivElement>(null);

  const completedSet = useMemo(() => new Set(completedCaseIds), [completedCaseIds]);

  const filteredCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cases.filter((c) => {
      if (selectedSection !== 'ALL' && c.nelsonRef.sectionId !== selectedSection) {
        return false;
      }
      if (!q) return true;
      return (
        c.diagnosisName.toLowerCase().includes(q) ||
        c.icd10.toLowerCase().includes(q) ||
        c.nelsonRef.chapter.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.textbookMonograph.pathogenesisAndPathology.toLowerCase().includes(q) ||
        c.textbookMonograph.managementAndDosing.toLowerCase().includes(q) ||
        c.textbookMonograph.diagnosticWorkup.toLowerCase().includes(q)
      );
    });
  }, [cases, selectedSection, searchQuery]);

  const activeCase =
    filteredCases.find((c) => c.id === selectedCaseId) || filteredCases[0] || cases[0] || null;

  const uniqueMasteredCount = useMemo(() => {
    const builtInIds = new Set(cases.map((c) => c.id));
    let count = 0;
    completedSet.forEach((id) => {
      if (builtInIds.has(id)) count += 1;
    });
    return count;
  }, [cases, completedSet]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5 sm:py-7 space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#DCE4EC] pb-4 sm:pb-5">
        <div>
          <div className="text-xs font-medium text-[#64748B] flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
            <span>Pandoras Box The Game</span>
            <span aria-hidden="true">·</span>
            <span>Nelson Textbook of Pediatrics (22nd Ed.)</span>
            <span aria-hidden="true">·</span>
            <span>Part XIV: Rheumatic Diseases (Ch. 194–213)</span>
            <span aria-hidden="true">·</span>
            <span>Part XXI: Nephrology (Ch. 557–573)</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F2537] tracking-tight">
            {lang === 'bn'
              ? 'নেলসন পেডিয়াট্রিক নেফ্রোলজি ও রিউমাটোলজি রেফারেন্স লাইব্রেরি'
              : 'Pediatric Nephrology & Rheumatology Monograph Library'}
          </h1>
          <p className="text-xs sm:text-sm text-[#475569] mt-1 max-w-3xl">
            Study complete Nelson textbook monographs across Part XIV (Rheumatic Diseases) and Part XXI (Nephrology)—etiology, pathogenesis, pathology, diagnostic criteria, pediatric dosing, and prognosis—or admit any case directly onto the hospital floor.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-[#475569] bg-white border border-[#DCE4EC] rounded-xl px-4 py-3 shrink-0">
          <div>
            <div className="text-[#64748B]">Curriculum Mastery</div>
            <div className="font-mono text-lg font-bold text-[#0D7A6F] tabular-nums">
              {uniqueMasteredCount}/{cases.length}
              <span className="text-xs font-normal text-[#64748B] ml-1">Diseases</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pediatric Bedside Reference Formulas & Clinical Criteria Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F2537]">
            <Calculator className="w-3.5 h-3.5 text-[#0D7A6F]" />
            <span>Bedside Schwartz eGFR (Ch. 557.2)</span>
          </div>
          <div className="font-mono text-xs text-[#0D7A6F] font-semibold">
            eGFR = 0.413 × Height (cm) / SCr (mg/dL)
          </div>
          <p className="text-[11px] text-[#475569] leading-relaxed">
            Validated ages 1–16 yr (GFR 15–90). Standardized to 1.73 m². Adult-corrected GFR reached by 2–3 yr of age.
          </p>
        </div>

        <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F2537]">
            <FlaskConical className="w-3.5 h-3.5 text-[#0D7A6F]" />
            <span>RTA Blood & Urine Anion Gap (Ch. 569)</span>
          </div>
          <div className="font-mono text-xs text-[#0D7A6F] font-semibold">
            UAG = (UNa + UK) − UCl
          </div>
          <p className="text-[11px] text-[#475569] leading-relaxed">
            Blood AG &lt;12 = NAGMA. Urine pH &gt;6.0 &amp; (+) UAG = Distal RTA (Type I). Urine pH &lt;5.5 &amp; (−) UAG = Proximal RTA / GI loss.
          </p>
        </div>

        <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F2537]">
            <Stethoscope className="w-3.5 h-3.5 text-[#0D7A6F]" />
            <span>Hypocomplementemic GN (Fig. 559.6)</span>
          </div>
          <div className="font-mono text-xs text-[#0D7A6F] font-semibold">
            Low C3: APSGN · SLE · MPGN/C3GN · Shunt
          </div>
          <p className="text-[11px] text-[#475569] leading-relaxed">
            APSGN C3 normalizes in 8–10 wk (normal C4). SLE lowers both C3 &amp; C4. Normal C3: IgAN, IgAV, Alport, Goodpasture, ANCA.
          </p>
        </div>

        <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F2537]">
            <AlertCircle className="w-3.5 h-3.5 text-[#0D7A6F]" />
            <span>KDIGO AKI &amp; Nephrotic Thresholds</span>
          </div>
          <div className="font-mono text-xs text-[#0D7A6F] font-semibold">
            NS: UPCR &gt;2.0 · Alb ≤2.5 · Chol &gt;200
          </div>
          <p className="text-[11px] text-[#475569] leading-relaxed">
            AKI Stage 1: SCr ↑≥0.3 or 1.5–1.9×; Stage 2: 2.0–2.9×; Stage 3: ≥3×, SCr ≥4.0, eGFR &lt;35, or anuria ≥12h.
          </p>
        </div>
      </div>

      {/* Search & Section Filter Bar */}
      <div className="bg-white border border-[#DCE4EC] rounded-xl p-4 space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Nelson Part XIV & XXI diseases, chapters, pathology (e.g. Kawasaki, MAS ferritin, Gottron, JIA uveitis, Takayasu, SAVI, subepithelial humps, Bartter)..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0F2537] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D7A6F]/30"
          />
        </div>

        <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
          {SECTION_FILTERS.map((sec) => {
            const count =
              sec.id === 'ALL'
                ? cases.length
                : cases.filter((c) => c.nelsonRef.sectionId === sec.id).length;
            const active = selectedSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedSection(sec.id)}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F2537] text-white border-[#0F2537]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#DCE4EC] hover:border-[#94A3B8] hover:text-[#0F2537]'
                }`}
              >
                {sec.label}{' '}
                <span className={`font-mono text-[11px] ${active ? 'text-[#94A3B8]' : 'text-[#64748B]'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Disease Index + Complete Nelson Monograph Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        {/* Left Disease Directory */}
        <div className="lg:col-span-4 bg-white border border-[#DCE4EC] rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#DCE4EC] flex items-center justify-between">
            <span className="text-xs font-bold text-[#0F2537]">
              Nelson Disease Index ({filteredCases.length})
            </span>
            <span className="text-[11px] text-[#64748B]">Tap to study</span>
          </div>

          <div className="max-h-[260px] lg:max-h-[720px] overflow-y-auto divide-y divide-[#E2E8F0]">
            {filteredCases.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#64748B]">
                No pediatric monographs match your search query.
              </div>
            ) : (
              filteredCases.map((c) => {
                const isSelected = activeCase?.id === c.id;
                const isMastered = completedSet.has(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedCaseId(c.id);
                      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                        setTimeout(() => {
                          monographRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 50);
                      }
                    }}
                    className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#F0FDFA]' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-semibold text-[#0F2537] leading-snug">
                        {c.diagnosisName}
                      </div>
                      {isMastered && (
                        <span
                          className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#047857] shrink-0 mt-0.5"
                          aria-label="Case completed OVER"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>OVER</span>
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#64748B] font-mono mt-1">
                      <span className="text-[#0D7A6F] font-semibold">{c.nelsonRef.chapter}</span>
                      <span aria-hidden="true">·</span>
                      <span>{c.icd10}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          c.acuity === 'CRITICAL'
                            ? 'text-[#C81E1E] font-semibold'
                            : c.acuity === 'URGENT'
                              ? 'text-[#B45309] font-semibold'
                              : 'text-[#047857]'
                        }
                      >
                        {c.acuity}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Complete Nelson Monograph Reader */}
        <div
          ref={monographRef}
          className="lg:col-span-8 bg-white border border-[#DCE4EC] rounded-xl overflow-hidden scroll-mt-4"
        >
          {activeCase ? (
            <div className="divide-y divide-[#E2E8F0]">
              {/* Monograph Header */}
              <div className="p-4 sm:p-6 bg-[#F8FAFC] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3.5 sm:gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#0D7A6F]">{activeCase.nelsonRef.chapter}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{activeCase.nelsonRef.pages}</span>
                      <span aria-hidden="true">·</span>
                      <span>Author: {activeCase.nelsonRef.author}</span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-[#0F2537] tracking-tight">
                      {activeCase.diagnosisName}
                    </h2>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#475569]">
                      <span className="font-mono font-semibold text-[#0F2537]">{activeCase.icd10}</span>
                      <span aria-hidden="true">·</span>
                      <span>{getDepartmentById(activeCase.primaryDepartment).name}</span>
                      <span aria-hidden="true">·</span>
                      <span>Difficulty: {activeCase.difficulty}</span>
                      {completedSet.has(activeCase.id) && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#047857] font-semibold font-mono">{t(lang, 'completedOver')}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAdmitCase(activeCase)}
                    className={`w-full sm:w-auto min-h-[44px] px-4 py-2.5 text-xs font-semibold text-white rounded-lg transition-colors flex items-center justify-center gap-2 shrink-0 sm:self-start cursor-pointer ${
                      completedSet.has(activeCase.id)
                        ? 'bg-[#0F2537] hover:bg-[#1E293B]'
                        : 'bg-[#0D7A6F] hover:bg-[#0B665D]'
                    }`}
                  >
                    {completedSet.has(activeCase.id) ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{t(lang, 'repeatCase')}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Admit This Case to Floor</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Case Vignette & Key Investigations Overview */}
                <div className="bg-white border border-[#DCE4EC] rounded-lg p-3.5 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="font-semibold text-[#0F2537] mb-1">
                      Simulated Pediatric Case ({activeCase.patientProfile.ageDisplay}, {activeCase.patientProfile.sex})
                    </div>
                    <p className="text-[#475569] leading-relaxed">
                      {activeCase.patientProfile.chiefComplaint}
                    </p>
                  </div>
                  <div>
                    <div className="font-semibold text-[#0F2537] mb-1">Key Diagnostic Workup</div>
                    <p className="text-[#475569] leading-relaxed">
                      {activeCase.keyInvestigations
                        .map((id) => getInvestigationById(id)?.shortName || id)
                        .join(' · ')}
                    </p>
                    <div className="mt-1.5 text-[11px] text-[#475569]">
                      {t(lang, 'diagnosticBudget')}:{' '}
                      <strong className="font-mono text-[#0D7A6F] tabular-nums">
                        {formatTaka(calculateCaseDiagnosticBudget(activeCase))}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* 6-Section Complete Textbook Monograph */}
              <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0D7A6F] mb-1.5">
                    01. Epidemiology &amp; Etiology
                  </h3>
                  <p className="text-sm text-[#1E293B] leading-relaxed">
                    {activeCase.textbookMonograph.epidemiologyAndEtiology}
                  </p>
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0D7A6F] mb-1.5">
                    02. Pathogenesis &amp; Pathology
                  </h3>
                  <p className="text-sm text-[#1E293B] leading-relaxed">
                    {activeCase.textbookMonograph.pathogenesisAndPathology}
                  </p>
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0D7A6F] mb-1.5">
                    03. Clinical Manifestations
                  </h3>
                  <p className="text-sm text-[#1E293B] leading-relaxed">
                    {activeCase.textbookMonograph.clinicalManifestations}
                  </p>
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0D7A6F] mb-1.5">
                    04. Diagnostic Workup &amp; Differential Criteria
                  </h3>
                  <p className="text-sm text-[#1E293B] leading-relaxed">
                    {activeCase.textbookMonograph.diagnosticWorkup}
                  </p>
                  {activeCase.academicDebrief.scoringSystem && (
                    <div className="mt-2 text-xs font-mono text-[#0F2537] bg-[#F8FAFC] border border-[#E2E8F0] rounded-md px-3 py-2">
                      Classification / Score: {activeCase.academicDebrief.scoringSystem}
                    </div>
                  )}
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0D7A6F] mb-1.5">
                    05. Management &amp; Pediatric Dosing
                  </h3>
                  <p className="text-sm text-[#1E293B] leading-relaxed">
                    {activeCase.textbookMonograph.managementAndDosing}
                  </p>
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0D7A6F] mb-1.5">
                    06. Complications &amp; Long-Term Prognosis
                  </h3>
                  <p className="text-sm text-[#1E293B] leading-relaxed">
                    {activeCase.textbookMonograph.complicationsAndPrognosis}
                  </p>
                </section>

                {/* High-Yield Clinical Pearls */}
                <section className="pt-4 border-t border-[#E2E8F0]">
                  <h3 className="text-sm font-bold text-[#0F2537] mb-2.5">
                    High-Yield Board &amp; Ward Round Pearls
                  </h3>
                  <ul className="space-y-2 text-sm text-[#1E293B]">
                    {activeCase.academicDebrief.clinicalPearls.map((pearl, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-mono text-xs font-bold text-[#0D7A6F] mt-0.5">
                          0{idx + 1}.
                        </span>
                        <span>{pearl}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Exact Textbook Citation Footer */}
                <div className="pt-4 border-t border-[#E2E8F0] flex items-center gap-2 text-xs text-[#64748B]">
                  <BookOpen className="w-4 h-4 text-[#0D7A6F] shrink-0" />
                  <span>
                    Source Citation: {activeCase.nelsonRef.bookTitle} · {activeCase.nelsonRef.part} ·{' '}
                    {activeCase.nelsonRef.chapter} ({activeCase.nelsonRef.pages}) ·{' '}
                    {activeCase.academicDebrief.guidelineReference}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-10 text-center text-sm text-[#64748B]">
              Select a pediatric disease from the index to open its complete Nelson textbook monograph.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
