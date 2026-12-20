import { ExamId, InvestigationDefinition } from '../types/clinical';

export interface PhysicalExamOption {
  id: ExamId;
  name: string;
  shortName: string;
  description: string;
}

export const PHYSICAL_EXAMS: PhysicalExamOption[] = [
  {
    id: 'history_hpi',
    name: 'Pediatric History, Antecedent Infections & Family/Prenatal Hx',
    shortName: 'Pediatric HPI & FHx',
    description: 'Infection latency (1-2d vs 1-3wk), bloody diarrhea, drugs/NSAIDs, polyhydramnios/oligohydramnios, family deafness/ESKD/cysts.',
  },
  {
    id: 'exam_cardiopulm',
    name: 'Volume Status, BP Percentile & Cardiopulmonary Exam',
    shortName: 'Volume & Cardiopulm',
    description: 'Age/height BP percentile, periorbital/generalized edema, rales/gallop, pulmonary hypoplasia, hemoptysis, perfusion.',
  },
  {
    id: 'exam_abdomen',
    name: 'Abdominal, Flank Mass & Genitourinary Exam',
    shortName: 'Abdomen & GU',
    description: 'Ascites, scrotal edema, bilateral flank masses, hepatosplenomegaly/portal HTN, distended bladder, CVA tenderness.',
  },
  {
    id: 'exam_neuro',
    name: 'Growth Parameters, Rickets & Neurologic Exam',
    shortName: 'Growth & Neuro',
    description: 'Linear growth failure, rachitic bone changes, hypertensive encephalopathy/PRES, seizures, irritability, hypotonia.',
  },
  {
    id: 'exam_msk_vasc',
    name: 'Cutaneous, Joint & Extrarenal Syndromic Exam',
    shortName: 'Skin, Joints & Syndromes',
    description: 'Palpable purpura, malar rash, arthritis, Potter/Bartter facies, partial lipodystrophy, fair skin/photophobia.',
  },
  {
    id: 'exam_special_signs',
    name: 'Bedside Slit-Lamp, Audiometry & Schwartz eGFR Assessment',
    shortName: 'Eye / Audio / eGFR',
    description: 'Anterior lenticonus, corneal cystine crystals, cataracts, uveitis, sensorineural hearing screening, bedside Schwartz eGFR.',
  },
];

export const INVESTIGATIONS: InvestigationDefinition[] = [
  // CLINICAL LABORATORY
  {
    id: 'ua_microscopy',
    name: 'Urinalysis, Microscopy & Spot uPr:uCr / uCa:uCr',
    shortName: 'UA + Microscopy',
    category: 'LAB',
    departmentId: 'clinical_lab',
    targetRoomId: 'lab_chem',
    cost: 90,
    durationSec: 3,
    description: 'Dipstick, urine pH, specific gravity, RBC/WBC/muddy-brown casts, dysmorphic RBCs, first-morning uPr:uCr, spot uCa:uCr.',
  },
  {
    id: 'renal_panel_electrolytes',
    name: 'Renal Function (SCr/BUN/eGFR), Electrolytes, Albumin, Lipids & Bone Panel',
    shortName: 'Renal + BMP + Lipids',
    category: 'LAB',
    departmentId: 'clinical_lab',
    targetRoomId: 'lab_chem',
    cost: 140,
    durationSec: 4,
    description: 'Serum Creatinine (Bedside Schwartz eGFR), BUN, Na+, K+, Cl-, HCO3-, Blood AG, Ca2+, PO4, Mg2+, Albumin, Cholesterol, PTH.',
  },
  {
    id: 'cbc_smear_coombs',
    name: 'CBC, Peripheral Blood Smear, Reticulocytes, LDH & Direct Coombs',
    shortName: 'CBC + Smear + Coombs',
    category: 'LAB',
    departmentId: 'clinical_lab',
    targetRoomId: 'lab_micro',
    cost: 130,
    durationSec: 4,
    description: 'Evaluates microangiopathic hemolytic anemia (schistocytes), thrombocytopenia, peripheral eosinophilia, and Coombs status.',
  },
  {
    id: 'complement_serology',
    name: 'Serum Complement (C3, C4, CH50) & Strep Serology (ASO / Anti-DNase B)',
    shortName: 'C3 / C4 + Strep Titer',
    category: 'LAB',
    departmentId: 'clinical_lab',
    targetRoomId: 'lab_chem',
    cost: 180,
    durationSec: 4,
    description: 'Key nephritis discriminator: Low C3/Normal C4 (APSGN, C3GN) vs Low C3/C4 (SLE, MPGN I) vs Normal C3 (IgAN, IgAV, Alport, Goodpasture).',
  },
  {
    id: 'autoimmune_panel',
    name: 'Autoimmune Panel (ANA, anti-dsDNA, ANCA, anti-GBM, anti-PLA2R)',
    shortName: 'Autoimmune Panel',
    category: 'LAB',
    departmentId: 'clinical_lab',
    targetRoomId: 'lab_chem',
    cost: 240,
    durationSec: 5,
    description: 'Serologic profiling for SLE nephritis, ANCA-associated RPGN, Goodpasture anti-GBM disease, and primary Membranous Nephropathy.',
  },
  {
    id: 'urine_indices_acidbase',
    name: 'VBG/ABG, Urine Indices (UNa, FENa, UAG, UCl), Osmolality & Renin/Aldo',
    shortName: 'Acid-Base & Urine Indices',
    category: 'LAB',
    departmentId: 'clinical_lab',
    targetRoomId: 'lab_micro',
    cost: 190,
    durationSec: 4,
    description: 'Differentiates prerenal vs ATN (FENa), pRTA vs dRTA (Urine AG & pH), NDI (serum/urine osmolality + vasopressin test), and Bartter/Gitelman.',
  },
  {
    id: 'urine_culture_stool',
    name: 'Urine/Blood Culture, Stool STEC / Peritoneal Fluid / Viral PCR (BK/CMV/TB)',
    shortName: 'Cultures + Viral PCR',
    category: 'LAB',
    departmentId: 'clinical_lab',
    targetRoomId: 'lab_micro',
    cost: 170,
    durationSec: 5,
    description: 'Microbiology for UTI, spontaneous bacterial peritonitis, STEC, TB screening (PPD/IGRA), Hepatitis B/C, and transplant BK/CMV PCR.',
  },

  // PEDIATRIC RADIOLOGY
  {
    id: 'renal_usg_doppler',
    name: 'Renal & Bladder Ultrasound with Renal Vein Doppler',
    shortName: 'Renal Doppler USG',
    category: 'IMAGING',
    departmentId: 'radiology',
    targetRoomId: 'rad_usg',
    cost: 240,
    durationSec: 4,
    description: 'Evaluates kidney size, echogenicity, cysts (ARPKD/ADPKD), medullary nephrocalcinosis, hydronephrosis/PUV, and renal venous flow.',
  },
  {
    id: 'ct_mri_nuclear',
    name: 'Contrast/Non-Contrast CT, Brain MRI (PRES) or 99mTc-DTPA / VCUG',
    shortName: 'CT / MRI / Nuclear',
    category: 'IMAGING',
    departmentId: 'radiology',
    targetRoomId: 'rad_ct',
    cost: 460,
    durationSec: 6,
    description: 'Advanced cross-sectional or functional imaging: Brain MRI for PRES, CT for papillary/cortical necrosis, VCUG for reflux/PUV.',
  },
  {
    id: 'cxr_cardiac',
    name: 'Pediatric Chest X-Ray & 12-Lead ECG',
    shortName: 'CXR + 12-Lead ECG',
    category: 'IMAGING',
    departmentId: 'radiology',
    targetRoomId: 'rad_usg',
    cost: 150,
    durationSec: 3,
    description: 'Evaluates pulmonary edema/cardiomegaly, diffuse alveolar hemorrhage (Goodpasture), pulmonary hypoplasia, and hyperkalemic ECG changes.',
  },

  // SPECIALIST & NEPHRO-PATHOLOGY
  {
    id: 'renal_biopsy',
    name: 'Percutaneous Renal Biopsy (LM, Immunofluorescence & Electron Microscopy)',
    shortName: 'Renal Biopsy (LM/IF/EM)',
    category: 'SPECIALIST',
    departmentId: 'biopsy_path',
    targetRoomId: 'biopsy_suite',
    cost: 680,
    durationSec: 7,
    description: 'Gold-standard histologic diagnosis (WHO Lupus Class, IgA, Linear anti-GBM, Crescents, FSGS, MPGN, Alport GBM splitting, Transplant TCMR).',
  },
  {
    id: 'genetics_audiology_eye',
    name: 'Molecular Renal Genetics, Audiogram, Slit-Lamp & Leukocyte Cystine',
    shortName: 'Genetics + Eye + Audio',
    category: 'SPECIALIST',
    departmentId: 'genetics_subspec',
    targetRoomId: 'gen_suite',
    cost: 520,
    durationSec: 6,
    description: 'COL4A5/3/4, PKHD1, PKD1/2, NPHS1/2, WT1, AVPR2, SLC12A1/A3, CTNS leukocyte cystine, slit-lamp eye exam, and formal audiogram.',
  },
];

export function getInvestigationById(id: string): InvestigationDefinition | undefined {
  return INVESTIGATIONS.find((i) => i.id === id);
}
