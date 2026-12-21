import { ClinicalCase, SbaQuestion } from '../types/clinical';
import { SBA_QUESTIONS_GLOMERULAR } from './sbaQuestionsGlomerular';
import { SBA_QUESTIONS_TUBULAR } from './sbaQuestionsTubular';
import { SBA_QUESTIONS_RHEUM_1 } from './sbaQuestionsRheum1';
import { SBA_QUESTIONS_RHEUM_2 } from './sbaQuestionsRheum2';

export const ALL_SBA_QUESTIONS: SbaQuestion[] = [
  ...SBA_QUESTIONS_GLOMERULAR,
  ...SBA_QUESTIONS_TUBULAR,
  ...SBA_QUESTIONS_RHEUM_1,
  ...SBA_QUESTIONS_RHEUM_2,
];

const QUESTIONS_BY_CASE_ID: Record<string, SbaQuestion[]> = ALL_SBA_QUESTIONS.reduce(
  (acc, q) => {
    if (!acc[q.caseId]) acc[q.caseId] = [];
    acc[q.caseId].push(q);
    return acc;
  },
  {} as Record<string, SbaQuestion[]>,
);

/**
 * Returns the challenging 5-option SBA questions for a specific clinical case/topic.
 * All 50 built-in Nelson Part XIV & XXI cases have dedicated authored questions; custom
 * user-authored cases dynamically synthesize two 5-option SBAs from case differentials & treatments.
 */
export function getSbaQuestionsForCase(caseData: ClinicalCase): SbaQuestion[] {
  const authored = QUESTIONS_BY_CASE_ID[caseData.id];
  if (authored && authored.length > 0) {
    return authored;
  }

  // Fallback for custom authored cases — guarantees strictly 5 options & 1 true answer with explanation
  const wrongDiffs = caseData.differentials
    .filter((d) => d.icd10 !== caseData.icd10)
    .map((d) => `${d.name} (${d.icd10})`);
  const fallbackPool = [
    'Acute Poststreptococcal Glomerulonephritis (N00.9)',
    'Minimal Change Nephrotic Syndrome (N04.0)',
    'IgA Vasculitis Nephritis (D69.0)',
    'Classic Distal Renal Tubular Acidosis (N25.89)',
    'Autosomal Recessive Polycystic Kidney Disease (Q61.19)',
  ].filter((item) => !item.includes(caseData.icd10));

  const distractors: string[] = [...wrongDiffs, ...fallbackPool].slice(0, 4);
  const dxOptions: [string, string, string, string, string] = [
    distractors[0],
    `${caseData.diagnosisName} (${caseData.icd10})`,
    distractors[1],
    distractors[2],
    distractors[3],
  ];

  const requiredTx = caseData.treatments.find((tx) => tx.isRequired);
  const contraTx = caseData.treatments.find((tx) => tx.isContraindicated);
  const otherTxNames = caseData.treatments
    .filter((tx) => tx.id !== requiredTx?.id)
    .map((tx) => tx.name);

  const txDistractors = [
    ...otherTxNames,
    'Routine empiric broad-spectrum fluoroquinolone monotherapy without renal adjustment',
    'Immediate prophylactic platelet transfusion regardless of bleeding status',
    'High-dose NSAID analgesia to decrease glomerular hyperfiltration',
    'Observation alone without blood pressure or electrolyte monitoring',
  ].slice(0, 4);

  const txOptions: [string, string, string, string, string] = [
    txDistractors[0],
    txDistractors[1],
    requiredTx ? requiredTx.name : 'Targeted guideline-directed stabilization and nephrology consultation',
    txDistractors[2],
    txDistractors[3],
  ];

  return [
    {
      id: `sba_custom_${caseData.id}_1`,
      caseId: caseData.id,
      topicTag: `${caseData.title} · Diagnostic Reasoning`,
      difficulty: 'BOARD_HARD',
      stem: `A ${caseData.patientProfile.ageDisplay} ${caseData.patientProfile.sex === 'M' ? 'boy' : 'girl'} presents with "${caseData.patientProfile.chiefComplaint}". ${caseData.patientProfile.triageNote} Which diagnosis BEST accounts for the complete clinicopathologic picture?`,
      options: dxOptions,
      correctIndex: 1,
      explanation: `Option B (${caseData.diagnosisName}, ${caseData.icd10}) is the single best diagnosis. ${caseData.academicDebrief.diagnosticCriteria} Pathophysiology: ${caseData.academicDebrief.pathophysiology}`,
      nelsonCitation: `${caseData.nelsonRef.bookTitle}, ${caseData.nelsonRef.chapter} (${caseData.nelsonRef.pages})`,
    },
    {
      id: `sba_custom_${caseData.id}_2`,
      caseId: caseData.id,
      topicTag: `${caseData.title} · Management & Safety`,
      difficulty: 'FELLOWSHIP',
      stem: `In managing confirmed ${caseData.diagnosisName} (${caseData.icd10}), which of the following therapeutic interventions represents the MOST appropriate essential step?`,
      options: txOptions,
      correctIndex: 2,
      explanation: `Option C is correct: ${requiredTx ? `${requiredTx.name} — ${requiredTx.description}` : caseData.textbookMonograph.managementAndDosing}${contraTx ? ` Note safety hazard: ${contraTx.name} is contraindicated (${contraTx.contraindicationReason || 'increases clinical morbidity'}).` : ''}`,
      nelsonCitation: `${caseData.nelsonRef.bookTitle}, ${caseData.nelsonRef.chapter} (${caseData.nelsonRef.pages})`,
    },
  ];
}
