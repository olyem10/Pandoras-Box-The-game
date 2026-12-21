import { ClinicalCase } from '../types/clinical';

export const RHEUM_ARTHRITIS_CTD_CASES: ClinicalCase[] = [
  // 1. Oligoarticular JIA with Asymptomatic Anterior Uveitis (Ch. 196)
  {
    id: 'case_oligo_jia_uveitis',
    title: 'Oligoarticular JIA with Anterior Uveitis',
    icd10: 'M08.40',
    diagnosisName: 'Oligoarticular Juvenile Idiopathic Arthritis with Chronic Anterior Uveitis',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'STABLE',
    difficulty: 'INTERN',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 196 — Juvenile Idiopathic Arthritis',
      pages: 'pp. 1471–1482',
      author: 'Sampath Prahalad & Sheila Angeles-Han',
      sectionId: 'RHEUM_ARTHRITIS_SPA',
    },
    patientProfile: {
      name: 'Nusrat Jahan',
      ageDisplay: '3 yr 4 mo',
      age: 3.3,
      sex: 'F',
      weightKg: 14.2,
      heightCm: 96,
      chiefComplaint: 'Painless left knee swelling and morning limp for 9 weeks',
      arrivalMethod: 'Referral',
      triageNote:
        '3-year-old girl referred for persistent left knee effusion >6 weeks with pronounced morning stiffness ("gelling") that improves after warm bath; afebrile, playful, no eye redness or photophobia.',
    },
    vitals: { hr: 102, sbp: 94, dbp: 58, spo2: 99, rr: 22, temp: 36.8, gcs: 15 },
    deteriorationRate: 0.25,
    exams: {
      history_hpi: {
        finding:
          'Parents noticed morning limping and refusal to walk after naps for 9 weeks. No preceding trauma, fever, rash, diarrhea, or night bone pain. No ocular redness, tearing, or visual complaints.',
        discoveredSymptoms: ['Chronic monoarthritis (>6 wk)', 'Morning stiffness / gelling', 'Afebrile painless limp'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Clear bilateral breath sounds; regular S1/S2 without murmur or pericardial friction rub.',
        discoveredSymptoms: ['No serositis'],
        isAbnormal: false,
      },
      exam_abdomen: {
        finding: 'Soft, nontender abdomen without hepatosplenomegaly or generalized lymphadenopathy.',
        discoveredSymptoms: ['No organomegaly'],
        isAbnormal: false,
      },
      exam_neuro: {
        finding: 'Alert, age-appropriate milestones; normal tone and deep tendon reflexes without focal weakness.',
        discoveredSymptoms: ['Intact neurologic exam'],
        isAbnormal: false,
      },
      exam_msk_vasc: {
        finding:
          'Left knee shows moderate ballotable effusion, warmth, synovial thickening, 10° flexion contracture, and mild quadriceps atrophy. Left leg is 1.2 cm longer than right (epiphyseal overgrowth). All other joints normal (≤4 joints).',
        discoveredSymptoms: ['Left knee effusion & warmth', 'Flexion contracture', 'Leg-length overgrowth (1.2 cm)'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'External eyes appear completely white and quiet without conjunctival injection, yet direct pupillary light reflex on the left shows an irregular, slightly scalloped pupil margin suggesting posterior synechiae.',
        discoveredSymptoms: ['White quiet eyes', 'Irregular left pupil (posterior synechiae)'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'rheum_autoantibodies_hla',
      'rheum_inflammatory_markers',
      'genetics_audiology_eye',
      'cbc_smear_coombs',
    ],
    investigations: {
      rheum_autoantibodies_hla: {
        summary: 'High-titer positive ANA (1:320 homogeneous); Rheumatoid Factor, Anti-CCP, and HLA-B27 all negative.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ANA (HEp-2 IIF)', value: '1:320 (Positive)', unit: 'titer', reference: '<1:80', flag: 'HIGH' },
          { label: 'Rheumatoid Factor (RF)', value: 'Negative (<10)', unit: 'IU/mL', reference: '<14', flag: 'NORMAL' },
          { label: 'Anti-CCP Antibody', value: 'Negative', unit: 'U/mL', reference: '<20', flag: 'NORMAL' },
          { label: 'HLA-B27', value: 'Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Mildly elevated ESR with normal CRP, ferritin, LDH, and uric acid (arguing against occult leukemia or septic arthritis).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ESR', value: '28', unit: 'mm/hr', reference: '<15', flag: 'HIGH' },
          { label: 'CRP', value: '6.2', unit: 'mg/L', reference: '<5.0', flag: 'HIGH' },
          { label: 'Serum Ferritin / LDH', value: '48 / 210', unit: 'ng/mL | U/L', reference: 'Normal', flag: 'NORMAL' },
        ],
      },
      genetics_audiology_eye: {
        summary: 'Urgent slit-lamp biomicroscopy reveals asymptomatic bilateral chronic nongranulomatous anterior uveitis (left > right) with 2+ anterior chamber cells, flare, early band keratopathy, and posterior synechiae.',
        isDiagnosticKey: true,
        imagingModality: 'GENETICS',
        imagingFindings: [
          'Slit-lamp exam (OS): 2+ anterior chamber cells, 1+ flare, posterior synechiae at 4–6 o’clock, early peripheral band keratopathy.',
          'Slit-lamp exam (OD): 1+ anterior chamber cells; intraocular pressure 15 mm Hg OU.',
          'Highest-risk JIA uveitis profile (oligoarticular, onset <6 yr, ANA+, duration <4 yr) requires screening every 3 months.',
        ],
      },
      cbc_smear_coombs: {
        summary: 'Mild normocytic anemia of chronic inflammation; normal WBC, normal platelet count, and no peripheral blasts (excludes acute lymphoblastic leukemia).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Hemoglobin', value: '11.0', unit: 'g/dL', reference: '11.5–13.5', flag: 'LOW' },
          { label: 'WBC / Platelets', value: '8.4k / 365k', unit: '/mm³', reference: 'Normal', flag: 'NORMAL' },
          { label: 'Peripheral Smear', value: 'No blasts; normal morphology', unit: '', reference: 'Normal', flag: 'NORMAL' },
        ],
      },
      echo_angiography_msk: {
        summary: 'Left knee MRI with contrast demonstrates synovial hypertrophy, joint effusion, and accelerated epiphyseal ossification without osteomyelitis or bony erosion.',
        imagingModality: 'MRI',
        imagingFindings: [
          'Synovial enhancement and moderate joint effusion of left knee.',
          'No bone marrow infiltrative lesion, periosteal elevation, or osteomyelitis.',
        ],
      },
    },
    differentials: [
      { icd10: 'M08.40', name: 'Oligoarticular JIA with Chronic Anterior Uveitis', departmentId: 'nephrology' },
      { icd10: 'M00.9', name: 'Subacute Septic Arthritis of the Knee', departmentId: 'ped_ed' },
      { icd10: 'C91.0', name: 'Acute Lymphoblastic Leukemia Presenting with Arthralgia', departmentId: 'nephrology' },
      { icd10: 'M08.1', name: 'Enthesitis-Related Arthritis (ERA)', departmentId: 'nephrology' },
    ],
    treatments: [
      {
        id: 'tx_ojia_iacs',
        name: 'Intraarticular Triamcinolone Hexacetonide + Scheduled NSAID (Naproxen)',
        category: 'PROCEDURE',
        requiredDepartmentId: 'nephrology',
        description: 'First-line joint-directed injection (triamcinolone hexacetonide is superior to acetonide) plus naproxen to rapidly resolve synovitis and prevent leg-length discrepancy.',
        isRequired: true,
        stabilityDelta: 20,
      },
      {
        id: 'tx_ojia_uveitis_mtx',
        name: 'Topical Prednisolone Acetate Drops + Systemic Methotrexate (Weekly) & Folic Acid',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Immediate ophthalmologic topical glucocorticoid + mydriatic plus steroid-sparing weekly methotrexate (escalating to adalimumab if refractory) to prevent synechiae, cataract, and blindness.',
        isRequired: true,
        stabilityDelta: 20,
      },
      {
        id: 'tx_ojia_pt',
        name: 'Pediatric Physical Therapy (ROM & Quadriceps Strengthening) + q3-Month Slit-Lamp Surveillance',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Reverses flexion contracture, preserves gait mechanics, and ensures strict 3-monthly ophthalmology monitoring.',
        isRequired: true,
        stabilityDelta: 10,
      },
      {
        id: 'tx_ojia_contra_oral_steroid',
        name: 'High-Dose Oral Prednisone Monotherapy & Deferring Slit-Lamp Exam Until Red Eye Appears',
        category: 'CONTRAINDICATED',
        description: 'Chronic systemic steroid monotherapy causes severe growth failure without addressing uveitis surveillance; JIA uveitis is typically asymptomatic ("white eye") until irreversible vision loss.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Systemic corticosteroids are NOT first-line for uncomplicated oligoarticular JIA and can mask leukemia if blasts were not ruled out; waiting for ocular symptoms leads to permanent visual loss from silent uveitis.',
        stabilityDelta: -22,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Oligoarticular JIA (≤4 joints in the first 6 months) is an HLA-associated (HLA-DRB1*08, *11, *13) CD4+ T-cell–driven chronic synovitis with hyperemia across the adjacent epiphysis causing localized bony overgrowth and leg-length discrepancy.',
      diagnosticCriteria:
        'ILAR Criteria: Persistent arthritis in 1–4 joints for ≥6 consecutive weeks with onset before age 16 years, excluding psoriasis, HLA-B27+ older males, RF+, and systemic JIA.',
      clinicalPearls: [
        'JIA-associated chronic anterior uveitis is characteristically ASYMPTOMATIC ("white eye") in young ANA+ oligoarticular girls and can only be detected by slit-lamp biomicroscopy.',
        'Highest-risk uveitis group (oligoarticular/polyarticular RF−, ANA+, onset ≤6 yr, disease duration ≤4 yr) requires slit-lamp exams every 3 months.',
        'Triamcinolone hexacetonide provides longer remission than triamcinolone acetonide for intraarticular injection.',
        'Always rule out acute leukemia before giving systemic steroids in any child with unexplained joint complaints.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 196 (pp. 1471–1482); ACR JIA & Uveitis Guidelines',
      scoringSystem: 'ILAR JIA Classification & SUN Uveitis Grading',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'JIA is the most common chronic rheumatic disease of childhood. Oligoarticular JIA accounts for ~50% of cases, peaks at 1–3 years of age, and has a strong female predominance (F:M ≈ 3–5:1).',
      pathogenesisAndPathology:
        'Synovial villous hypertrophy and hyperplasia with infiltration of CD4+ T cells, B cells, plasma cells, and macrophages produce IL-1, IL-6, and TNF-α, driving pannus formation and asymmetric hyperemic epiphyseal overgrowth.',
      clinicalManifestations:
        'Painless or minimally painful swelling of large lower-extremity joints (knee most common, then ankle), morning stiffness ("gelling" after inactivity), flexion contractures, and silent chronic anterior uveitis in 20–30% of ANA+ children.',
      diagnosticWorkup:
        'Clinical diagnosis of exclusion (≥6 weeks arthritis, onset <16 yr). Obtain CBC/smear (exclude leukemia), ESR/CRP, ANA (uveitis risk stratification, NOT diagnostic of JIA), RF, and mandatory immediate slit-lamp exam.',
      managementAndDosing:
        'NSAIDs (naproxen 15–20 mg/kg/day) and intraarticular triamcinolone hexacetonide (1 mg/kg large joint). Methotrexate (10–15 mg/m²/wk PO/SC) + folic acid for persistent arthritis or active uveitis; add TNF inhibitor (adalimumab) for refractory uveitis.',
      complicationsAndPrognosis:
        'Articular prognosis is generally favorable in persistent oligoarticular JIA; visual morbidity (posterior synechiae, band keratopathy, cataract, glaucoma, blindness) is the single greatest long-term threat without routine slit-lamp screening.',
    },
  },

  // 2. Systemic Juvenile Idiopathic Arthritis (sJIA) (Ch. 196)
  {
    id: 'case_systemic_jia',
    title: 'Systemic Juvenile Idiopathic Arthritis (sJIA)',
    icd10: 'M08.20',
    diagnosisName: 'Systemic Juvenile Idiopathic Arthritis (sJIA)',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'URGENT',
    difficulty: 'RESIDENT',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 196 — Juvenile Idiopathic Arthritis (Systemic JIA)',
      pages: 'pp. 1471–1482',
      author: 'Sampath Prahalad & Sheila Angeles-Han',
      sectionId: 'RHEUM_ARTHRITIS_SPA',
    },
    patientProfile: {
      name: 'Arifuzzaman Rafi',
      ageDisplay: '4 yr 6 mo',
      age: 4.5,
      sex: 'M',
      weightKg: 16.5,
      heightCm: 105,
      chiefComplaint: 'Daily high spiking fevers for 3 weeks, evanescent salmon-pink rash, and painful swollen wrists/knees',
      arrivalMethod: 'Referral',
      triageNote:
        '4.5-year-old boy with 21 days of quotidian fever spiking to 40.0°C every evening then dropping to 36.7°C by morning; fleeting nonpruritic salmon rash appears during fever spikes; worsening bilateral wrist and knee swelling.',
    },
    vitals: { hr: 132, sbp: 96, dbp: 58, spo2: 98, rr: 26, temp: 39.6, gcs: 15 },
    deteriorationRate: 0.7,
    exams: {
      history_hpi: {
        finding:
          '3 weeks of single daily evening fever spikes ≥39.5°C returning rapidly to normal/subnormal baseline each morning. Nonpruritic macular rash appears on trunk during fevers and vanishes as temperature falls. Multiple courses of antibiotics produced no response.',
        discoveredSymptoms: ['Quotidian spiking fever (>2 wk)', 'Evanescent salmon-pink rash', 'Antibiotic-refractory FUO'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Tachycardia during fever; faint muffled heart sounds with transient pericardial friction rub best heard leaning forward; lungs clear.',
        discoveredSymptoms: ['Pericardial friction rub (serositis)'],
        isAbnormal: true,
      },
      exam_abdomen: {
        finding: 'Smooth hepatomegaly (3 cm below right costal margin), palpable spleen tip (2 cm), and nontender mobile axillary/inguinal lymphadenopathy.',
        discoveredSymptoms: ['Hepatosplenomegaly', 'Generalized lymphadenopathy'],
        isAbnormal: true,
      },
      exam_neuro: {
        finding: 'Irritable and fatigued during fever spikes, normal mentation between spikes; no meningeal signs.',
        discoveredSymptoms: ['Fever-associated toxicity only'],
        isAbnormal: false,
      },
      exam_msk_vasc: {
        finding: 'Symmetric swelling, warmth, and restricted motion of bilateral wrists, knees, and ankles; cervical spine stiffness noted.',
        discoveredSymptoms: ['Symmetric polyarthritis (wrists, knees, ankles)'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Discrete, salmon-colored erythematous macules (2–5 mm) with central clearing over trunk and proximal extremities during fever; linear rash streaks appear after gentle skin scratching (Koebner phenomenon).',
        discoveredSymptoms: ['Salmon-colored macular rash', 'Positive Koebner phenomenon'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'rheum_inflammatory_markers',
      'cbc_smear_coombs',
      'echo_angiography_msk',
      'urine_culture_stool',
    ],
    investigations: {
      rheum_inflammatory_markers: {
        summary: 'Profound innate-immune inflammation: markedly elevated CRP, ESR, and ferritin (elevated but below MAS threshold; normal fibrinogen & triglycerides, excluding overt MAS at present).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ESR', value: '98', unit: 'mm/hr', reference: '<15', flag: 'CRITICAL' },
          { label: 'CRP', value: '142', unit: 'mg/L', reference: '<5.0', flag: 'CRITICAL' },
          { label: 'Serum Ferritin', value: '520', unit: 'ng/mL', reference: '15–140', flag: 'HIGH' },
          { label: 'Fibrinogen / Triglycerides', value: '510 / 122', unit: 'mg/dL', reference: '200–400 / <150', flag: 'HIGH' },
          { label: 'AST / ALT', value: '32 / 26', unit: 'U/L', reference: '<40', flag: 'NORMAL' },
        ],
      },
      cbc_smear_coombs: {
        summary: 'Marked neutrophilic leukocytosis (leukemoid reaction), reactive thrombocytosis, and microcytic anemia of chronic inflammation; no blasts.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'WBC (84% Neutrophils)', value: '24.8k', unit: '/mm³', reference: '5.5–15.5k', flag: 'CRITICAL' },
          { label: 'Platelets', value: '685k', unit: '/mm³', reference: '150–450k', flag: 'HIGH' },
          { label: 'Hemoglobin', value: '9.4', unit: 'g/dL', reference: '11.5–13.5', flag: 'LOW' },
        ],
      },
      echo_angiography_msk: {
        summary: '2D Echocardiogram confirms a small-to-moderate circumferential pericardial effusion without tamponade physiology; normal coronary artery z-scores (helps distinguish from Kawasaki disease).',
        isDiagnosticKey: true,
        imagingModality: 'ECHO',
        imagingFindings: [
          'Small-to-moderate pericardial effusion (7 mm) without right ventricular diastolic collapse.',
          'Normal coronary artery dimensions (LAD/RCA z-score <+1.0) and preserved LVEF 64%.',
        ],
      },
      urine_culture_stool: {
        summary: 'Serial blood cultures, urine culture, viral respiratory/EBV/CMV PCRs, and TB IGRA are all negative.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Blood / Urine Cultures & TB IGRA', value: 'Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      },
      rheum_autoantibodies_hla: {
        summary: 'ANA and Rheumatoid Factor are negative (classic for autoinflammatory sJIA).',
        metrics: [
          { label: 'ANA / RF', value: 'Negative / Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      },
    },
    differentials: [
      { icd10: 'M08.20', name: 'Systemic Juvenile Idiopathic Arthritis (sJIA)', departmentId: 'nephrology' },
      { icd10: 'D76.1', name: 'Macrophage Activation Syndrome (MAS / Secondary HLH)', departmentId: 'picu' },
      { icd10: 'M30.3', name: 'Incomplete Kawasaki Disease', departmentId: 'nephrology' },
      { icd10: 'C91.0', name: 'Acute Lymphoblastic Leukemia / Neuroblastoma', departmentId: 'nephrology' },
    ],
    treatments: [
      {
        id: 'tx_sjia_il1_il6',
        name: 'Targeted IL-1 or IL-6 Blockade (Anakinra, Canakinumab, or Tocilizumab)',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'First-line cytokine-targeted biologic therapy addressing innate IL-1/IL-6 dysregulation, dramatically reducing steroid exposure and destructive polyarthritis.',
        isRequired: true,
        stabilityDelta: 25,
      },
      {
        id: 'tx_sjia_steroid_nsaid',
        name: 'Short-Course Systemic Glucocorticoids (After Excluding Malignancy) + NSAIDs',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Controls severe pericarditis and high quotidian fevers while transitioning rapidly to IL-1/IL-6 biologic steroid-sparing therapy.',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_sjia_mas_watch',
        name: 'Serial Ferritin, Fibrinogen, Platelet & ESR/CRP Surveillance for Occult MAS',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Monitors for abrupt transition from quotidian to continuous fever, falling ESR with rising CRP/ferritin, or cytopenias signaling Macrophage Activation Syndrome.',
        isRequired: true,
        stabilityDelta: 10,
      },
      {
        id: 'tx_sjia_contra_ssz',
        name: 'Start Sulfasalazine as First-Line DMARD Monotherapy',
        category: 'CONTRAINDICATED',
        description: 'Sulfasalazine is strictly avoided in systemic JIA because it triggers severe serum-sickness–like hypersensitivity reactions and can precipitate life-threatening Macrophage Activation Syndrome (MAS).',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 196 explicitly warns that sulfasalazine causes severe toxicity and triggers MAS in systemic JIA.',
        stabilityDelta: -25,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Unlike other JIA subtypes, sJIA behaves as a polygenic autoinflammatory disorder driven by innate immune overproduction of IL-1β, IL-6, and IL-18, explaining the negative ANA/RF and dramatic response to IL-1/IL-6 inhibitors.',
      diagnosticCriteria:
        'ILAR sJIA Criteria: Arthritis in ≥1 joint with or preceded by quotidian fever of ≥2 weeks duration (documented daily for ≥3 days) PLUS ≥1 of: evanescent erythematous salmon rash, generalized lymphadenopathy, hepatosplenomegaly, or serositis.',
      clinicalPearls: [
        'Quotidian fever spikes once or twice daily to ≥39°C and returns to ≤37°C; a switch to persistent unremitting fever is an early red flag for MAS.',
        'Marked thrombocytosis and hyperfibrinogenemia are expected in active sJIA—so even a "normal" or mildly dropping platelet count or ESR should raise immediate alarm for MAS.',
        'Sulfasalazine is contraindicated in sJIA due to severe hypersensitivity and MAS precipitation.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 196 (pp. 1471–1482); ACR sJIA Recommendations',
      scoringSystem: 'ILAR sJIA Diagnostic Criteria',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Accounts for 10–15% of JIA; affects boys and girls equally (1:1) throughout childhood with no HLA class II predominance.',
      pathogenesisAndPathology:
        'Innate immune activation involving neutrophils, monocytes, and macrophages with excessive IL-1β, IL-6, IL-18, and S100A8/A9/A12 alarmins.',
      clinicalManifestations:
        'Quotidian spiking fever, evanescent salmon-colored macular rash (exhibiting Koebner phenomenon), serositis (pericarditis/pleuritis), hepatosplenomegaly, lymphadenopathy, and symmetric or oligoarticular arthritis.',
      diagnosticWorkup:
        'Diagnosis of exclusion: exclude sepsis, malignancy (bone marrow biopsy if cytopenia/bone pain/high LDH), and Kawasaki disease. Expect leukocytosis, thrombocytosis, anemia, sky-high CRP/ESR, high ferritin, and negative ANA/RF.',
      managementAndDosing:
        'Early biologic therapy with IL-1 inhibitors (anakinra 2–4 mg/kg/day SC, canakinumab) or IL-6 receptor inhibitor (tocilizumab) is first-line alongside NSAIDs and minimized systemic corticosteroids. Avoid sulfasalazine.',
      complicationsAndPrognosis:
        'Approximately 10% develop overt Macrophage Activation Syndrome (MAS) and up to 30–40% have occult MAS; interstitial lung disease/pulmonary alveolar proteinosis is an emerging severe complication in young children.',
    },
  },

  // 3. Enthesitis-Related Arthritis (ERA) / Juvenile Ankylosing Spondylitis (Ch. 197)
  {
    id: 'case_era_jas',
    title: 'Enthesitis-Related Arthritis (ERA / JAS)',
    icd10: 'M08.1',
    diagnosisName: 'Enthesitis-Related Arthritis / Juvenile Ankylosing Spondylitis',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'STABLE',
    difficulty: 'RESIDENT',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 197 — Ankylosing Spondylitis and Other Spondyloarthritides',
      pages: 'pp. 1482–1487',
      author: 'Pamela F. Weiss & Robert A. Colbert',
      sectionId: 'RHEUM_ARTHRITIS_SPA',
    },
    patientProfile: {
      name: 'Mahmudul Hasan',
      ageDisplay: '13 yr',
      age: 13,
      sex: 'M',
      weightKg: 46,
      heightCm: 158,
      chiefComplaint: 'Heel pain, swollen right ankle/midfoot, and early-morning buttock pain for 4 months',
      arrivalMethod: 'Walk-In',
      triageNote:
        '13-year-old boy with 4 months of inflammatory lower back/alternating buttock pain waking him at 4 AM, improving with cricket practice and worsening after sitting; bilateral Achilles heel tenderness and swollen right midfoot.',
    },
    vitals: { hr: 82, sbp: 112, dbp: 68, spo2: 99, rr: 16, temp: 37.0, gcs: 15 },
    deteriorationRate: 0.25,
    exams: {
      history_hpi: {
        finding:
          '4 months of insidious low back and alternating buttock pain lasting >60 minutes every morning, dramatically better with exercise and worse with rest. Paternal uncle has ankylosing spondylitis. Recent single episode of acute painful red right eye treated with steroid drops.',
        discoveredSymptoms: ['Inflammatory back pain (better with exercise)', 'Family history of ankylosing spondylitis', 'Prior acute symptomatic anterior uveitis'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Normal S1/S2 without diastolic murmur; chest wall expansion mildly reduced at 3.5 cm.',
        discoveredSymptoms: ['Mildly reduced chest expansion'],
        isAbnormal: false,
      },
      exam_abdomen: {
        finding: 'Soft, nontender abdomen; no perianal tags or chronic bloody diarrhea.',
        discoveredSymptoms: ['No overt IBD signs'],
        isAbnormal: false,
      },
      exam_neuro: {
        finding: 'Normal motor strength and reflexes; straight-leg raise negative (rules out disc herniation).',
        discoveredSymptoms: ['Negative straight-leg raise'],
        isAbnormal: false,
      },
      exam_msk_vasc: {
        finding:
          'Exquisite tenderness at bilateral Achilles tendon insertions and plantar fascia insertions on calcaneus (enthesitis). Swelling and tenderness of right midfoot (tarsitis) and left knee. Positive FABER test bilaterally; modified Schober test reduced to 3.8 cm (normal ≥5 cm).',
        discoveredSymptoms: ['Achilles & plantar enthesitis', 'Midfoot tarsitis', 'Positive FABER & reduced Schober (<5 cm)'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding: 'No psoriatic nail pitting or plaques; mild residual ciliary flush in right eye from recent acute symptomatic uveitis.',
        discoveredSymptoms: ['No psoriasis; acute uveitis history'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'rheum_autoantibodies_hla',
      'echo_angiography_msk',
      'rheum_inflammatory_markers',
      'genetics_audiology_eye',
    ],
    investigations: {
      rheum_autoantibodies_hla: {
        summary: 'HLA-B27 POSITIVE; ANA and Rheumatoid Factor negative (seronegative spondyloarthropathy).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'HLA-B27', value: 'POSITIVE', unit: '', reference: 'Negative', flag: 'CRITICAL' },
          { label: 'ANA / RF / Anti-CCP', value: 'All Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      },
      echo_angiography_msk: {
        summary: 'Pelvic STIR MRI (without radiation) demonstrates active bilateral sacroiliitis with subchondral bone marrow edema and capsulitis; plain pelvic radiographs appear near-normal (radiographic changes lag years in children).',
        isDiagnosticKey: true,
        imagingModality: 'MRI',
        imagingFindings: [
          'STIR MRI Pelvis: Bright subchondral bone marrow edema along bilateral iliac and sacral margins of the SI joints (active sacroiliitis).',
          'Right foot MRI: Tarsal joint synovitis and retrocalcaneal bursitis with Achilles entheseal edema.',
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Moderately elevated ESR and CRP reflecting active axial and peripheral entheseal inflammation.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ESR', value: '44', unit: 'mm/hr', reference: '<15', flag: 'HIGH' },
          { label: 'CRP', value: '28', unit: 'mg/L', reference: '<5.0', flag: 'HIGH' },
        ],
      },
      genetics_audiology_eye: {
        summary: 'Slit-lamp examination confirms resolving acute symptomatic unilateral anterior uveitis (classic HLA-B27–associated red, painful, photophobic flare, contrasting with silent oligoarticular JIA uveitis).',
        isDiagnosticKey: true,
        imagingModality: 'GENETICS',
        imagingFindings: [
          'Trace anterior chamber cells OD with resolving nongranulomatous acute anterior uveitis; no synechiae.',
        ],
      },
    },
    differentials: [
      { icd10: 'M08.1', name: 'Enthesitis-Related Arthritis (ERA / Juvenile Ankylosing Spondylitis)', departmentId: 'nephrology' },
      { icd10: 'M08.40', name: 'Oligoarticular JIA', departmentId: 'nephrology' },
      { icd10: 'M02.9', name: 'Post-Enteric Reactive Arthritis', departmentId: 'nephrology' },
      { icd10: 'M92.6', name: 'Sever Disease (Calcaneal Apophysitis)', departmentId: 'ped_ed' },
    ],
    treatments: [
      {
        id: 'tx_era_nsaid',
        name: 'Scheduled Full-Dose NSAIDs (Naproxen / Indomethacin) + Spine/Posture Physical Therapy',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'First-line symptomatic therapy for peripheral enthesitis, tarsitis, and spinal mobility preservation.',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_era_tnfi',
        name: 'Initiate Anti-TNF Biologic Therapy (Adalimumab or Etanercept) for Active Sacroiliitis',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'TNF-α inhibitors are the ONLY proven disease-modifying agents effective for axial sacroiliitis and refractory enthesitis; adalimumab also prevents acute uveitis flares.',
        isRequired: true,
        stabilityDelta: 25,
      },
      {
        id: 'tx_era_contra_mtx_axial',
        name: 'Treat Active Axial Sacroiliitis with Methotrexate or Sulfasalazine Monotherapy Alone',
        category: 'CONTRAINDICATED',
        description: 'Conventional DMARDs (methotrexate, sulfasalazine) have NO proven efficacy for axial sacroiliitis or spinal disease in ERA/ankylosing spondylitis.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 197 and ACR ERA guidelines emphasize that MTX and sulfasalazine do NOT treat axial/sacroiliac inflammation; anti-TNF biologics are required after NSAIDs.',
        stabilityDelta: -20,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Strong genetic link to HLA-B27 (class I MHC misfolding/ER stress & IL-23/IL-17 axis activation) targeting fibrocartilaginous entheses (tendon/ligament insertions into bone), tarsal joints, and sacroiliac joints.',
      diagnosticCriteria:
        'ILAR ERA Criteria: Arthritis AND enthesitis, OR arthritis/enthesitis with ≥2 of: SI tenderness/inflammatory lumbosacral pain, HLA-B27+, male onset >6 yr, acute symptomatic anterior uveitis, or 1st-degree relative with HLA-B27–associated disease.',
      clinicalPearls: [
        'Tarsitis (midfoot inflammation) and lower-extremity enthesitis (Achilles/plantar fascia) are signature pediatric clues distinguishing ERA from adult-onset ankylosing spondylitis.',
        'STIR MRI is the gold standard to detect early pediatric sacroiliitis years before plain radiographic sclerosis or ankylosis appears.',
        'HLA-B27 uveitis is ACUTE, unilateral, red, painful, and photophobic—the exact opposite of silent chronic ANA+ oligoarticular JIA uveitis.',
        'Methotrexate and sulfasalazine help peripheral arthritis but are INEFFECTIVE for axial sacroiliitis; TNF inhibitors are required.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 197 (pp. 1482–1487); ACR ERA Guidelines',
      scoringSystem: 'ILAR ERA Criteria & Modified Schober Test',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'ERA accounts for 10–20% of JIA, predominantly affecting boys >6 years of age (M:F ≈ 3:1); 60–90% are HLA-B27 positive.',
      pathogenesisAndPathology:
        'Enthesitis—inflammation at the attachment of tendons, ligaments, and joint capsules to bone—driven by HLA-B27, gut microbiome dysbiosis, and IL-23/Th17/TNF-α cytokines.',
      clinicalManifestations:
        'Asymmetric lower-extremity oligoarthritis (hip, knee, ankle), midfoot tarsitis, Achilles/plantar enthesitis, inflammatory buttock/back pain (improves with activity), and acute symptomatic red/painful anterior uveitis.',
      diagnosticWorkup:
        'HLA-B27 testing, negative ANA/RF, ESR/CRP, and STIR MRI of the sacroiliac joints (avoids false-negative plain X-rays in skeletally immature patients). Screen for subclinical IBD if GI symptoms or poor growth exist.',
      managementAndDosing:
        'NSAIDs + physical therapy first-line. For active sacroiliitis or NSAID-refractory enthesitis, escalate directly to a TNF inhibitor (adalimumab/etanercept); do not delay with MTX/sulfasalazine monotherapy for axial disease.',
      complicationsAndPrognosis:
        'Higher rate of persistent active disease into adulthood than oligoarticular JIA; hip involvement and persistent sacroiliitis predict structural progression without early anti-TNF therapy.',
    },
  },

  // 4. Post-Enteric Reactive Arthritis (Ch. 198)
  {
    id: 'case_reactive_arthritis',
    title: 'Post-Enteric Reactive Arthritis',
    icd10: 'M02.9',
    diagnosisName: 'Post-Enteric Reactive Arthritis (HLA-B27–Associated)',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'STABLE',
    difficulty: 'RESIDENT',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 198 — Reactive Arthritis',
      pages: 'pp. 1487–1489',
      author: 'Pamela F. Weiss & Robert A. Colbert',
      sectionId: 'RHEUM_ARTHRITIS_SPA',
    },
    patientProfile: {
      name: 'Tanvir Ahmed',
      ageDisplay: '11 yr',
      age: 11,
      sex: 'M',
      weightKg: 35,
      heightCm: 144,
      chiefComplaint: 'Sudden right knee and left ankle swelling, sausage toe, and bilateral red eyes 2 weeks after bloody diarrhea',
      arrivalMethod: 'Walk-In',
      triageNote:
        '11-year-old boy with 10 days of acute asymmetric right knee and left ankle arthritis, swollen tender 2nd toe, sterile conjunctivitis, and dysuria starting 2 weeks after an episode of acute febrile gastroenteritis.',
    },
    vitals: { hr: 94, sbp: 108, dbp: 66, spo2: 99, rr: 18, temp: 37.9, gcs: 15 },
    deteriorationRate: 0.3,
    exams: {
      history_hpi: {
        finding:
          '2.5 weeks ago had 5 days of febrile diarrhea after a family picnic (stool culture grew Salmonella enteritidis). Diarrhea resolved, followed 14 days later by acute painful right knee and left ankle swelling, heel pain, bilateral red gritty eyes, and mild dysuria.',
        discoveredSymptoms: ['Antecedent Salmonella enteritis (2 wk prior)', 'Acute asymmetric lower-limb oligoarthritis', 'Conjunctivitis & sterile dysuria'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Mild low-grade fever tachycardia; normal heart sounds without murmur (argues against acute rheumatic fever carditis).',
        discoveredSymptoms: ['No carditis or murmur'],
        isAbnormal: false,
      },
      exam_abdomen: {
        finding: 'Soft, nontender, normal bowel sounds; diarrhea fully resolved.',
        discoveredSymptoms: ['Resolved enteritis'],
        isAbnormal: false,
      },
      exam_neuro: {
        finding: 'Normal neurologic examination.',
        discoveredSymptoms: ['Intact neuro exam'],
        isAbnormal: false,
      },
      exam_msk_vasc: {
        finding:
          'Warm swollen right knee and left ankle with effusion, diffuse swelling of left 2nd toe ("sausage digit" / dactylitis), and tender bilateral Achilles insertions.',
        discoveredSymptoms: ['Asymmetric knee/ankle arthritis', 'Dactylitis ("sausage toe")', 'Achilles enthesitis'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Bilateral mild nonpurulent conjunctivitis; painless shallow ulcers on hard palate and hyperkeratotic waxy psoriasiform papules on the soles (keratoderma blennorrhagica).',
        discoveredSymptoms: ['Bilateral sterile conjunctivitis', 'Keratoderma blennorrhagica on soles', 'Painless oral mucosal lesions'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'urine_culture_stool',
      'rheum_autoantibodies_hla',
      'rheum_inflammatory_markers',
      'ua_microscopy',
    ],
    investigations: {
      urine_culture_stool: {
        summary: 'Synovial fluid arthrocentesis reveals inflammatory WBC 28,000/mm³ (80% PMNs) with NEGATIVE Gram stain and STERILE bacterial culture; prior stool record positive for Salmonella enteritidis; negative gonococcal/Chlamydia NAAT.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Synovial Fluid WBC', value: '28,000', unit: '/mm³', reference: '<2,000', flag: 'HIGH' },
          { label: 'Synovial Gram Stain & Culture', value: 'Sterile (No organisms)', unit: '', reference: 'Negative', flag: 'NORMAL' },
          { label: 'Prior Enteric Trigger', value: 'Salmonella enteritidis', unit: '', reference: 'Negative', flag: 'HIGH' },
        ],
      },
      rheum_autoantibodies_hla: {
        summary: 'HLA-B27 POSITIVE (strongly predisposes to severe/prolonged post-enteric reactive arthritis); ANA and RF negative.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'HLA-B27', value: 'POSITIVE', unit: '', reference: 'Negative', flag: 'HIGH' },
          { label: 'ANA / RF', value: 'Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Elevated ESR and CRP during acute flare; normal ASO/anti-DNase B titers (distinguishes from poststreptococcal reactive arthritis and acute rheumatic fever).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ESR / CRP', value: '62 / 48', unit: 'mm/hr | mg/L', reference: '<15 / <5', flag: 'HIGH' },
          { label: 'ASO / Anti-DNase B', value: 'Normal', unit: '', reference: 'Normal', flag: 'NORMAL' },
        ],
      },
      ua_microscopy: {
        summary: 'Sterile pyuria (12 WBC/hpf, negative leukocyte-associated bacterial culture) consistent with sterile reactive urethritis.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Urine WBC / Culture', value: '12/hpf / Sterile', unit: '', reference: '<5 / Negative', flag: 'HIGH' },
        ],
      },
    },
    differentials: [
      { icd10: 'M02.9', name: 'Post-Enteric Reactive Arthritis', departmentId: 'nephrology' },
      { icd10: 'M00.9', name: 'Acute Bacterial Septic Arthritis', departmentId: 'ped_ed' },
      { icd10: 'I00', name: 'Acute Rheumatic Fever (Post-Streptococcal)', departmentId: 'nephrology' },
      { icd10: 'M08.1', name: 'Enthesitis-Related Arthritis (Chronic >6 wk)', departmentId: 'nephrology' },
    ],
    treatments: [
      {
        id: 'tx_rea_nsaid',
        name: 'Scheduled High-Dose NSAID Therapy (Naproxen / Indomethacin) + Rest/PT',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Cornerstone first-line therapy for acute reactive arthritis and enthesitis; most pediatric episodes resolve within 3–6 months.',
        isRequired: true,
        stabilityDelta: 20,
      },
      {
        id: 'tx_rea_iacs_ophtho',
        name: 'Ophthalmology Slit-Lamp Evaluation (Rule Out Uveitis) + Intraarticular Steroid if Refractory',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Distinguishes benign conjunctivitis from anterior uveitis; local steroid injection is safe once sterile synovial fluid is confirmed.',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_rea_contra_abx',
        name: 'Prolonged 3-Month Empiric Antibiotic Course for Resolved Post-Enteric Salmonella ReA',
        category: 'CONTRAINDICATED',
        description: 'Prolonged antibiotic therapy does NOT shorten or cure post-enteric reactive arthritis (unlike active Chlamydia trachomatis urogenital ReA) and risks resistance/C. difficile.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 198 explicitly states that antimicrobial therapy does NOT alter the course of enteric-triggered reactive arthritis (antibiotics are only indicated for active Chlamydia urogenital infection).',
        stabilityDelta: -18,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Aseptic, immune-mediated synovitis occurring 1–4 weeks after enteric (Salmonella, Shigella, Yersinia, Campylobacter) or urogenital (Chlamydia trachomatis) infection; bacterial cell-wall antigens persist in synovium and trigger T-cell activation, markedly amplified in HLA-B27+ hosts.',
      diagnosticCriteria:
        'Asymmetric sterile oligoarthritis (predominantly lower extremity) ± enthesitis/dactylitis occurring 1–4 weeks after documented GI or GU infection, with sterile synovial fluid.',
      clinicalPearls: [
        'In children, enteric pathogens (Salmonella, Shigella, Yersinia, Campylobacter) are far more common triggers than Chlamydia.',
        'Antibiotics do NOT improve post-enteric reactive arthritis (though active Chlamydia infection in adolescents MUST be treated along with partners).',
        'Mucocutaneous clues include conjunctivitis, sterile urethritis, painless oral ulcers, circinate balanitis, and keratoderma blennorrhagica on the palms/soles.',
        'If arthritis persists >6 months in an HLA-B27+ child, monitor for evolution into chronic ERA/ankylosing spondylitis.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 198 (pp. 1487–1489)',
      scoringSystem: 'Clinical Post-Infectious Spondyloarthritis Criteria',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Uncommon in young children, increasing in older children/adolescents; triggered by enteric gram-negative rods (Salmonella, Shigella, Yersinia, Campylobacter) or C. trachomatis in sexually active teens. HLA-B27 confers higher risk and prolonged course.',
      pathogenesisAndPathology:
        'Sterile joint inflammation triggered by microbial antigens trafficked by macrophages to synovium without viable proliferating bacteria in joint culture.',
      clinicalManifestations:
        'Acute asymmetric lower-extremity oligoarthritis (knees, ankles), dactylitis ("sausage digits"), enthesitis (Achilles/plantar), conjunctivitis/uveitis, sterile urethritis, and keratoderma blennorrhagica.',
      diagnosticWorkup:
        'Arthrocentesis to rule out septic arthritis (inflammatory WBC 10,000–50,000/mm³, sterile culture), stool/GU pathogen testing, ESR/CRP, HLA-B27, and slit-lamp exam if ocular symptoms occur.',
      managementAndDosing:
        'NSAIDs are first-line; intraarticular corticosteroids for persistent mono/oligoarthritis; sulfasalazine or TNF inhibitors only for chronic (>6 mo) refractory disease. Do NOT give prolonged antibiotics for enteric ReA.',
      complicationsAndPrognosis:
        'Self-limited in most children (resolves in 2–6 months), though 15–30% of HLA-B27+ patients may relapse or progress to chronic spondyloarthropathy.',
    },
  },

  // 5. Pediatric SLE with Neuropsychiatric & Multisystem Flare (Ch. 199)
  {
    id: 'case_pediatric_sle_npsle',
    title: 'Pediatric SLE (Multisystem & Neuropsychiatric Flare)',
    icd10: 'M32.19',
    diagnosisName: 'Pediatric Systemic Lupus Erythematosus with Neuropsychiatric Involvement (NPSLE)',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'CRITICAL',
    difficulty: 'ATTENDING',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 199 — Systemic Lupus Erythematosus',
      pages: 'pp. 1490–1498',
      author: 'Hermine I. Brunner & Michael J. Klein-Gitelman',
      sectionId: 'RHEUM_CTD_MYOSITIS',
    },
    patientProfile: {
      name: 'Farzana Yasmin',
      ageDisplay: '14 yr',
      age: 14,
      sex: 'F',
      weightKg: 48,
      heightCm: 157,
      chiefComplaint: 'Photosensitive butterfly facial rash, joint pain, chest pain, and acute confusion with visual hallucinations',
      arrivalMethod: 'Ambulance',
      triageNote:
        '14-year-old girl brought in after acute agitation, visual hallucinations, and a generalized tonic-clonic seizure following 6 weeks of fatigue, malar rash after sun exposure, hair thinning, and swollen fingers.',
    },
    vitals: { hr: 118, sbp: 128, dbp: 82, spo2: 97, rr: 22, temp: 38.6, gcs: 13 },
    deteriorationRate: 1.15,
    exams: {
      history_hpi: {
        finding:
          '6 weeks of fatigue, 4 kg weight loss, diffuse scalp alopecia, photosensitive red cheek rash, symmetric hand/wrist swelling, pleuritic substernal chest pain, and 48 hours of bizarre behavior, paranoia, and a witnessed 2-minute generalized seizure.',
        discoveredSymptoms: ['Photosensitive malar rash', 'Acute psychosis & seizure (NPSLE)', 'Pleuritic chest pain & alopecia'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Tachycardia with audible three-component pericardial friction rub and dullness at left lung base (small pleural effusion).',
        discoveredSymptoms: ['Pericardial friction rub', 'Left pleural effusion'],
        isAbnormal: true,
      },
      exam_abdomen: {
        finding: 'Soft, mild splenomegaly; no peritonitis.',
        discoveredSymptoms: ['Mild splenomegaly'],
        isAbnormal: true,
      },
      exam_neuro: {
        finding: 'GCS 13 (disoriented to time, agitated with visual hallucinations); no papilledema or focal hemiparesis; neck supple.',
        discoveredSymptoms: ['Acute confusional state / lupus psychosis'],
        isAbnormal: true,
      },
      exam_msk_vasc: {
        finding: 'Symmetric nonerosive swelling and tenderness of MCPs, PIPs, and wrists; mild bluish discoloration of fingertips in cool air (Raynaud phenomenon).',
        discoveredSymptoms: ['Nonerosive polyarthritis', 'Raynaud phenomenon'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Raised erythematous butterfly malar rash over nasal bridge and cheeks SPARING the nasolabial folds; two painless erythematous ulcers on the hard palate; nonscarring frontal alopecia ("lupus hair").',
        discoveredSymptoms: ['Malar rash sparing nasolabial folds', 'Painless hard-palate ulcers', 'Nonscarring alopecia'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'autoimmune_panel',
      'complement_serology',
      'cbc_smear_coombs',
      'ct_mri_nuclear',
      'ua_microscopy',
    ],
    investigations: {
      autoimmune_panel: {
        summary: 'High-titer ANA (1:1280 homogeneous), markedly elevated anti-dsDNA, positive anti-Smith (Sm), and positive anti-ribosomal P & antiphospholipid antibodies.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ANA (IIF)', value: '1:1280 (Positive)', unit: 'titer', reference: '<1:80', flag: 'CRITICAL' },
          { label: 'Anti-dsDNA', value: '264', unit: 'IU/mL', reference: '<30', flag: 'CRITICAL' },
          { label: 'Anti-Smith (Anti-Sm)', value: 'Positive (High)', unit: '', reference: 'Negative', flag: 'CRITICAL' },
          { label: 'Antiphospholipid (aCL / LA)', value: 'Low-Positive LA', unit: '', reference: 'Negative', flag: 'HIGH' },
        ],
      },
      complement_serology: {
        summary: 'Profound classic-pathway hypocomplementemia with markedly depressed C3, C4, and CH50 reflecting vigorous immune-complex consumption.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Serum C3', value: '38', unit: 'mg/dL', reference: '90–180', flag: 'CRITICAL' },
          { label: 'Serum C4', value: '6', unit: 'mg/dL', reference: '15–45', flag: 'CRITICAL' },
          { label: 'CH50', value: '<15', unit: 'U/mL', reference: '31–60', flag: 'CRITICAL' },
        ],
      },
      cbc_smear_coombs: {
        summary: 'Autoimmune hemolytic anemia (Direct Coombs+ IgG/C3, ↑reticulocytes, ↓haptoglobin), profound lymphopenia, and moderate thrombocytopenia.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Hemoglobin / Direct Coombs', value: '8.6 / Positive', unit: 'g/dL', reference: '12–15 / Neg', flag: 'CRITICAL' },
          { label: 'WBC / Absolute Lymphocytes', value: '2.9k / 580', unit: '/mm³', reference: '>1,500', flag: 'CRITICAL' },
          { label: 'Platelets', value: '78k', unit: '/mm³', reference: '150–450k', flag: 'LOW' },
        ],
      },
      ct_mri_nuclear: {
        summary: 'Brain MRI/MRA shows multifocal punctate subcortical white-matter T2/FLAIR hyperintensities consistent with CNS lupus microvasculopathy; no abscess, hemorrhage, or venous sinus thrombosis. CSF sterile with elevated IgG index.',
        isDiagnosticKey: true,
        imagingModality: 'MRI',
        imagingFindings: [
          'Multifocal small subcortical T2/FLAIR hyperintensities consistent with inflammatory NPSLE.',
          'No intracranial hemorrhage, mass lesion, or dural sinus thrombosis.',
        ],
      },
      ua_microscopy: {
        summary: 'Trace proteinuria (uPr:uCr 0.25) with 3 RBC/hpf and no casts — baseline renal function preserved (requires serial monitoring given 60–80% pediatric lupus nephritis risk).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Spot uPr:uCr', value: '0.25', unit: 'mg/mg', reference: '<0.2', flag: 'HIGH' },
          { label: 'Serum Creatinine', value: '0.68', unit: 'mg/dL', reference: '0.4–0.9', flag: 'NORMAL' },
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Classic SLE discordance: markedly elevated ESR (92 mm/hr) with disproportionately modest CRP (9 mg/L) — marked CRP spike in SLE should prompt immediate search for bacterial infection or serositis.',
        metrics: [
          { label: 'ESR', value: '92', unit: 'mm/hr', reference: '<20', flag: 'CRITICAL' },
          { label: 'CRP', value: '9.4', unit: 'mg/L', reference: '<5.0', flag: 'HIGH' },
        ],
      },
    },
    differentials: [
      { icd10: 'M32.19', name: 'Pediatric SLE with Neuropsychiatric Flare (NPSLE)', departmentId: 'nephrology' },
      { icd10: 'M33.00', name: 'Juvenile Dermatomyositis (JDM)', departmentId: 'nephrology' },
      { icd10: 'G04.81', name: 'Autoimmune Anti-NMDA Receptor Encephalitis', departmentId: 'picu' },
      { icd10: 'M35.2', name: 'Pediatric Neuro-Behçet Disease', departmentId: 'nephrology' },
    ],
    treatments: [
      {
        id: 'tx_psle_pulse_steroid',
        name: 'Emergent IV Pulse Methylprednisolone (30 mg/kg/day, max 1 g × 3 days) + Seizure Control',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Rapidly suppresses life-threatening CNS lupus inflammation, serositis, and autoimmune hemolysis after excluding CNS infection.',
        isRequired: true,
        stabilityDelta: 25,
      },
      {
        id: 'tx_psle_cyclo_induction',
        name: 'IV Cyclophosphamide (or Rituximab) Induction for Severe Inflammatory NPSLE',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'High-potency immunosuppression required for severe CNS lupus (psychosis, seizures, transverse myelitis) alongside steroid taper.',
        isRequired: true,
        stabilityDelta: 20,
      },
      {
        id: 'tx_psle_hcq_sun',
        name: 'Universal Hydroxychloroquine (≤5 mg/kg/day real body weight) + Strict UV Sun Protection',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Mandatory baseline therapy for ALL children with SLE; prevents flares, thrombosis, organ damage, and improves survival (requires annual retinal screening after 5 yr).',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_psle_contra_ocp_uv',
        name: 'Prescribe High-Estrogen Oral Contraceptives & Withhold Hydroxychloroquine',
        category: 'CONTRAINDICATED',
        description: 'Estrogen-containing OCPs provoke severe lupus flares and catastrophic thrombosis (especially with antiphospholipid antibodies), while omitting hydroxychloroquine increases flare and mortality risk.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 199: Estrogen-containing contraceptives are contraindicated in active SLE or aPL+ patients; hydroxychloroquine is mandatory for every SLE patient.',
        stabilityDelta: -25,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Loss of B- and T-cell self-tolerance with defective clearance of apoptotic nuclear debris, Type I interferon upregulation, pathogenic autoantibodies (anti-dsDNA, anti-Sm, anti-ribosomal P, aPL), and complement-fixing immune-complex vasculopathy.',
      diagnosticCriteria:
        '2019 EULAR/ACR Classification Criteria: Entry criterion ANA ≥1:80 PLUS ≥10 weighted points across clinical & immunologic domains (malar rash 6, acute psychosis 3, seizure 5, pericarditis 6, hemolytic anemia 4, ↓C3+↓C4 4, anti-dsDNA/anti-Sm 6).',
      clinicalPearls: [
        'Malar rash in SLE characteristically SPARES the nasolabial folds (whereas JDM facial erythema crosses the nasolabial folds).',
        'In active SLE without infection, ESR is markedly elevated while CRP often remains normal or minimally raised; a markedly elevated CRP warrants urgent infection evaluation.',
        'EVERY child with SLE should receive hydroxychloroquine (≤5 mg/kg/day) unless contraindicated.',
        'Pediatric SLE has higher rates of lupus nephritis (60–80%) and neuropsychiatric SLE (20–50%) than adult-onset SLE.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 199 (pp. 1490–1498); 2019 EULAR/ACR SLE Criteria',
      scoringSystem: '2019 EULAR/ACR SLE Classification & SLEDAI-2K',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        '15–20% of all SLE begins in childhood, peaking in adolescent girls (F:M ≈ 4.5–5:1 after puberty), with higher incidence and severity in Asian, Black, and Hispanic youth. Monogenic SLE (C1q/C2/C4 deficiency, DNASE1L3) must be suspected in onset <5 years.',
      pathogenesisAndPathology:
        'Impaired clearance of nuclear self-antigens activates TLR7/9 and plasmacytoid dendritic cells (Type I IFN signature), driving autoreactive B cells, immune-complex deposition, and complement consumption.',
      clinicalManifestations:
        'Constitutional symptoms, malar/discoid photosensitive rash, painless palatal ulcers, nonerosive arthritis, serositis, hematologic cytopenias, lupus nephritis, and NPSLE (headache, psychosis, seizures, chorea, transverse myelitis).',
      diagnosticWorkup:
        'ANA ≥1:80, anti-dsDNA (tracks disease activity), anti-Sm (highly specific), C3/C4 (depressed in active flares), CBC/Coombs, urinalysis/uPr:uCr, antiphospholipid profile, and brain MRI/CSF for NPSLE to exclude CNS infection.',
      managementAndDosing:
        'Universal hydroxychloroquine (≤5 mg/kg/day) + sunscreen SPF ≥50. Severe CNS/organ-threatening flares require IV pulse methylprednisolone (30 mg/kg/day × 3d) + IV cyclophosphamide (or MMF/rituximab); belimumab approved for pediatric SLE ≥5 yr.',
      complicationsAndPrognosis:
        '10-year survival exceeds 90%, but children accrue more organ damage (ESKD, premature atherosclerosis, avascular necrosis, infection) than adults, demanding strict steroid-sparing management.',
    },
  },

  // 6. Neonatal Lupus Erythematosus with Congenital Complete Heart Block (Ch. 199.1)
  {
    id: 'case_neonatal_lupus_cchb',
    title: 'Neonatal Lupus with Complete Heart Block',
    icd10: 'P00.89',
    diagnosisName: 'Neonatal Lupus Erythematosus (NLE) with Congenital Complete Heart Block',
    primaryDepartment: 'nicu',
    initialDepartment: 'nicu',
    acuity: 'CRITICAL',
    difficulty: 'ATTENDING',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 199.1 — Neonatal Lupus',
      pages: 'pp. 1498–1500',
      author: 'Hermine I. Brunner & Michael J. Klein-Gitelman',
      sectionId: 'RHEUM_CTD_MYOSITIS',
    },
    patientProfile: {
      name: 'Baby of Taslima Akter',
      ageDisplay: '18 days',
      age: 0.05,
      sex: 'F',
      weightKg: 3.1,
      heightCm: 49,
      chiefComplaint: 'Persistent neonatal bradycardia (HR 50/min), poor feeding, and annular raccoon-eye facial rash',
      arrivalMethod: 'NICU Transfer',
      triageNote:
        '18-day-old term female newborn transferred for persistent fetal/neonatal bradycardia (HR 50–54/min), mild tachypnea during feeds, and newly noted scaly erythematous annular rings around both eyes after sunlight exposure near a window.',
    },
    vitals: { hr: 52, sbp: 64, dbp: 36, spo2: 95, rr: 54, temp: 36.7, gcs: 15 },
    deteriorationRate: 1.25,
    exams: {
      history_hpi: {
        finding:
          'Fetal bradycardia (56 bpm) first detected at 24 weeks gestation without structural heart defect. Mother feels entirely healthy (asymptomatic carrier) with mild dry eyes/mouth never investigated. Over past 4 days, baby developed annular periorbital plaques and fatigue during breastfeeding.',
        discoveredSymptoms: ['Persistent bradycardia since 24 wk gestation', 'Photosensitive periorbital rash', 'Asymptomatic mother (common in NLE)'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Marked bradycardia (HR 52/min) with variable intensity S1 ("cannon" A waves), mild subcostal retractions, and soft grade 2/6 systolic flow murmur; peripheral pulses palpable but slow.',
        discoveredSymptoms: ['Severe neonatal bradycardia (HR 52)', 'Mild congestive heart failure signs'],
        isAbnormal: true,
      },
      exam_abdomen: {
        finding: 'Liver palpable 3 cm below right costal margin (mild hepatomegaly / cholestasis); no splenomegaly.',
        discoveredSymptoms: ['Mild neonatal hepatomegaly'],
        isAbnormal: true,
      },
      exam_neuro: {
        finding: 'Awake, symmetric Moro reflex, mild feeding fatigue; no seizures or hydrocephalus.',
        discoveredSymptoms: ['Feeding fatigue from low cardiac output'],
        isAbnormal: false,
      },
      exam_msk_vasc: {
        finding: 'Cool distal extremities with capillary refill 3 seconds; no joint swelling.',
        discoveredSymptoms: ['Borderline peripheral perfusion (cap refill 3s)'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Classic erythematous, mildly scaling annular plaques encircling both orbits ("raccoon-eye" / "owl-eye" distribution) and scalp, accentuated after UV window exposure.',
        discoveredSymptoms: ['Annular photosensitive periorbital ("raccoon-eye") rash'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'rheum_autoantibodies_hla',
      'echo_angiography_msk',
      'cxr_cardiac',
      'cbc_smear_coombs',
      'rheum_inflammatory_markers',
    ],
    investigations: {
      rheum_autoantibodies_hla: {
        summary: 'Infant AND maternal sera strongly POSITIVE for anti-Ro/SSA (52 kDa & 60 kDa) and anti-La/SSB IgG antibodies (transplacentally transferred maternal IgG).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Infant Anti-Ro/SSA IgG', value: 'Strongly Positive (>240)', unit: 'U/mL', reference: '<10', flag: 'CRITICAL' },
          { label: 'Infant Anti-La/SSB IgG', value: 'Positive (168)', unit: 'U/mL', reference: '<10', flag: 'CRITICAL' },
          { label: 'Maternal Anti-Ro/SSA IgG', value: 'Strongly Positive', unit: '', reference: 'Negative', flag: 'CRITICAL' },
        ],
      },
      echo_angiography_msk: {
        summary: '2D Echocardiogram demonstrates structurally normal intracardiac anatomy with complete atrioventricular dissociation (atrial rate 148/min, ventricular escape rate 52/min) and mild endocardial fibroelastosis.',
        isDiagnosticKey: true,
        imagingModality: 'ECHO',
        imagingFindings: [
          'Structurally normal neonatal heart (excludes congenital structural AV block such as L-TGA or heterotaxy).',
          'Complete 3rd-degree AV dissociation with ventricular escape rate 52 bpm and mild LV dilation/echogenic endocardium.',
        ],
      },
      cxr_cardiac: {
        summary: '12-Lead ECG confirms complete (3rd-degree) congenital AV heart block with ventricular escape rate 52 bpm and wide junctional/ventricular QRS escape; CXR shows mild cardiomegaly.',
        isDiagnosticKey: true,
        ecgPattern: 'NORMAL_SINUS',
        imagingModality: 'CXR',
        imagingFindings: [
          'ECG: Complete 3rd-degree AV block — independent P waves (148/min) and slow ventricular escape (52/min).',
          'CXR: Mild cardiomegaly (CTR 0.62) with early pulmonary venous congestion.',
        ],
      },
      cbc_smear_coombs: {
        summary: 'Transient neonatal neutropenia (ANC 820/mm³) and mild thrombocytopenia (115k/mm³) typical of reversible hematologic NLE.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ANC (Neutrophils)', value: '820', unit: '/mm³', reference: '>1,500', flag: 'LOW' },
          { label: 'Platelets', value: '115k', unit: '/mm³', reference: '150–450k', flag: 'LOW' },
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Mild transient transaminitis and direct hyperbilirubinemia consistent with self-limited NLE hepatobiliary involvement.',
        metrics: [
          { label: 'AST / ALT', value: '112 / 94', unit: 'U/L', reference: '<45', flag: 'HIGH' },
          { label: 'Direct Bilirubin', value: '2.1', unit: 'mg/dL', reference: '<0.4', flag: 'HIGH' },
        ],
      },
    },
    differentials: [
      { icd10: 'P00.89', name: 'Neonatal Lupus Erythematosus (NLE) with Complete Heart Block', departmentId: 'nicu' },
      { icd10: 'Q20.5', name: 'Congenitally Corrected Transposition (L-TGA) with AV Block', departmentId: 'nicu' },
      { icd10: 'B35.9', name: 'Neonatal Tinea Faciei / Seborrheic Dermatitis', departmentId: 'nicu' },
      { icd10: 'P35.1', name: 'Congenital CMV Infection', departmentId: 'nicu' },
    ],
    treatments: [
      {
        id: 'tx_nle_pacing',
        name: 'NICU Continuous Cardiac Telemetry, Isoproterenol Bridge & Permanent Pacemaker Placement',
        category: 'PROCEDURE',
        requiredDepartmentId: 'nicu',
        description: 'Congenital 3rd-degree complete heart block is IRREVERSIBLE; symptomatic neonates or ventricular rate <55 bpm require prompt epicardial pacemaker implantation.',
        isRequired: true,
        stabilityDelta: 30,
      },
      {
        id: 'tx_nle_skin_support',
        name: 'Strict UV Photoprotection, Low-Potency Topical Hydrocortisone & Maternal Rheumatology Counseling',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nicu',
        description: 'Cutaneous, hematologic, and hepatic NLE resolve spontaneously by 6–8 months as maternal IgG clears; mother requires counseling (15–20% recurrence risk in future pregnancies — prophylactic maternal hydroxychloroquine reduces risk by >50%).',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_nle_contra_immunosupp',
        name: 'Start Systemic Cyclophosphamide / High-Dose Oral Prednisone to Reverse Complete Heart Block & Skin Rash',
        category: 'CONTRAINDICATED',
        description: 'Established 3rd-degree congenital heart block represents permanent fibrotic destruction of the AV node and CANNOT be reversed by neonatal steroids/cytotoxics; cutaneous NLE is self-limited.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 199.1: Postnatal systemic immunosuppression does NOT reverse established 3rd-degree AV block and exposes the neonate to lethal infection while delaying essential pacing.',
        stabilityDelta: -25,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Transplacental passage of maternal IgG anti-Ro/SSA and/or anti-La/SSB (rarely anti-U1-RNP) starting at ~16 weeks gestation causes apoptotic cardiac myocyte binding, macrophage-driven inflammation, and irreversible fibrosis of the fetal AV node (18–24 wk window).',
      diagnosticCriteria:
        'Compatible clinical features (congenital heart block, annular photosensitive rash, transient cytopenias, or cholestatic hepatitis) in a newborn PLUS maternal/neonatal anti-Ro/SSA or anti-La/SSB antibodies.',
      clinicalPearls: [
        'Over 50% of mothers of infants with NLE are completely ASYMPTOMATIC at delivery and only later diagnosed with Sjögren syndrome or SLE.',
        'Non-cardiac manifestations (rash, cytopenias, hepatobiliary) resolve completely by 6–8 months as maternal IgG is cleared; ONLY congenital complete heart block is permanent.',
        'Recurrence risk of congenital heart block in a subsequent pregnancy is ~15–20% (vs ~2% in a first anti-Ro+ pregnancy); maternal hydroxychloroquine started early in pregnancy reduces recurrence by >50%.',
        'Neonates with symptomatic CCHB or ventricular rate <55 bpm require permanent pacemaker implantation.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 199.1 (pp. 1498–1500)',
      scoringSystem: 'Neonatal Lupus Clinical & Cardiac Pacing Criteria',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Occurs in ~2% of offspring of anti-Ro/SSA–positive mothers (with ~15–20% recurrence risk after one affected child). Mothers may have SLE, Sjögren syndrome, undifferentiated CTD, or be entirely asymptomatic.',
      pathogenesisAndPathology:
        'Maternal IgG crosses the placenta via FcRn starting in the second trimester; binding to Ro/La antigens on apoptotic fetal cardiomyocytes induces TGF-β–mediated calcification and fibrosis of the AV node and endocardial fibroelastosis.',
      clinicalManifestations:
        'Congenital 1st-, 2nd-, or irreversible 3rd-degree AV block (presents 18–24 wk gestation), photosensitive annular periorbital ("raccoon-eye") rash appearing weeks after birth, transient neutropenia/thrombocytopenia/anemia, and transient cholestatic hepatitis.',
      diagnosticWorkup:
        'Test mother and infant for anti-Ro/SSA and anti-La/SSB (and anti-U1-RNP). Obtain 12-lead ECG, 2D echocardiogram (rule out structural heart disease & EFE), CBC, and liver enzymes.',
      managementAndDosing:
        'Cardiac: pacemaker implantation for symptomatic CCHB, heart failure, wide escape QRS, or ventricular rate <55 bpm. Cutaneous/hematologic/hepatic: photoprotection, mild topical hydrocortisone, and expectant observation (clears by 6–8 mo). Future pregnancies: maternal hydroxychloroquine + weekly fetal echo surveillance weeks 16–26.',
      complicationsAndPrognosis:
        'Mortality in cardiac NLE is ~15–20% (highest in fetal hydrops or late dilated cardiomyopathy/EFE); two-thirds of surviving children with CCHB require permanent pacemakers. Infants with NLE do NOT have chronic SLE, though they carry slightly elevated risk of autoimmune disease later in life.',
    },
  },

  // 7. Juvenile Dermatomyositis (JDM) (Ch. 200)
  {
    id: 'case_juvenile_dermatomyositis',
    title: 'Juvenile Dermatomyositis (JDM)',
    icd10: 'M33.00',
    diagnosisName: 'Juvenile Dermatomyositis (JDM) with Bulbar Involvement',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'URGENT',
    difficulty: 'RESIDENT',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 200 — Juvenile Dermatomyositis',
      pages: 'pp. 1500–1505',
      author: 'Lauren M. Pachman & Lisa G. Rider',
      sectionId: 'RHEUM_CTD_MYOSITIS',
    },
    patientProfile: {
      name: 'Sadia Afrin',
      ageDisplay: '7 yr',
      age: 7,
      sex: 'F',
      weightKg: 21.5,
      heightCm: 120,
      chiefComplaint: 'Progressive difficulty climbing stairs, purple eyelid rash, knuckle bumps, and nasal voice for 8 weeks',
      arrivalMethod: 'Referral',
      triageNote:
        '7-year-old girl unable to climb stairs or brush her hair for 2 months, now coughing on thin liquids with a nasal-sounding voice; violaceous upper eyelids and scaly papules over MCP/PIP knuckles.',
    },
    vitals: { hr: 108, sbp: 102, dbp: 62, spo2: 97, rr: 22, temp: 37.5, gcs: 15 },
    deteriorationRate: 0.75,
    exams: {
      history_hpi: {
        finding:
          '8 weeks of progressive symmetric shoulder and hip weakness (needs to push off thighs to stand up), worsening red cheek rash after sun exposure, and 1 week of nasal regurgitation of liquids and choking during meals.',
        discoveredSymptoms: ['Symmetric proximal muscle weakness', 'Dysphagia & nasal speech (bulbar red flag)', 'Photosensitive rash'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Mildly weak cough effort; lungs clear without crackles; heart regular without murmur.',
        discoveredSymptoms: ['Weak cough (aspiration risk)'],
        isAbnormal: true,
      },
      exam_abdomen: {
        finding: 'Soft, nontender; no occult GI bleeding or vasculitic abdominal tenderness at present.',
        discoveredSymptoms: ['No GI vasculitis tenderness'],
        isAbnormal: false,
      },
      exam_neuro: {
        finding:
          'Symmetric proximal muscle weakness (3/5 hip flexors, deltoids, and neck flexors — severe head lag on pull-to-sit); distal grip 5/5; POSITIVE Gower sign; weak palatal elevation with nasal voice; DTRs preserved and sensation normal.',
        discoveredSymptoms: ['Positive Gower sign & neck-flexor weakness', 'Palatal weakness / dysphonia', 'Preserved distal strength & sensation'],
        isAbnormal: true,
      },
      exam_msk_vasc: {
        finding: 'Mild nonerosive MCP swelling; nailfold capillaroscopy shows dilated, tortuous capillary loops with focal capillary dropout ("bushy" end-row loops). No subcutaneous calcinosis yet.',
        discoveredSymptoms: ['Periungual capillary dilation & dropout'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Violaceous discoloration of upper eyelids with periorbital edema (heliotrope rash), erythematous scaly papules over extensor MCP and PIP joints (Gottron papules), and malar erythema CROSSING the nasolabial folds.',
        discoveredSymptoms: ['Heliotrope eyelid rash', 'Gottron papules over MCP/PIP', 'Facial erythema crossing nasolabial folds'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'rheum_inflammatory_markers',
      'echo_angiography_msk',
      'rheum_autoantibodies_hla',
      'cxr_cardiac',
    ],
    investigations: {
      rheum_inflammatory_markers: {
        summary: 'Markedly elevated muscle-derived enzymes (CK, aldolase, LDH, AST, ALT) confirming active inflammatory myopathy; ESR only mildly elevated.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Creatine Kinase (CK)', value: '2,840', unit: 'U/L', reference: '30–170', flag: 'CRITICAL' },
          { label: 'Aldolase', value: '34.5', unit: 'U/L', reference: '<8.5', flag: 'CRITICAL' },
          { label: 'LDH', value: '790', unit: 'U/L', reference: '120–300', flag: 'HIGH' },
          { label: 'AST / ALT', value: '185 / 128', unit: 'U/L', reference: '<40', flag: 'HIGH' },
          { label: 'ESR', value: '26', unit: 'mm/hr', reference: '<15', flag: 'HIGH' },
        ],
      },
      echo_angiography_msk: {
        summary: 'Bilateral thigh STIR/T2 MRI shows patchy symmetric hyperintense muscle and perifascial edema (classic JDM inflammatory myositis) — replaces painful EMG and invasive muscle biopsy in typical pediatric presentations.',
        isDiagnosticKey: true,
        imagingModality: 'MRI',
        imagingFindings: [
          'STIR MRI Bilateral Thighs: Symmetric patchy hyperintensity throughout quadriceps, adductors, and glutei consistent with active myositis.',
          'No intramuscular calcifications detected.',
        ],
      },
      rheum_autoantibodies_hla: {
        summary: 'Myositis-specific autoantibody (MSA) panel POSITIVE for anti-NXP2 (associated with severe weakness, dysphagia, and higher calcinosis risk); ANA 1:160 speckled.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Anti-NXP2 (MSA)', value: 'Positive', unit: '', reference: 'Negative', flag: 'CRITICAL' },
          { label: 'Anti-TIF1γ / Anti-MDA5', value: 'Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
          { label: 'ANA', value: '1:160 (Speckled)', unit: 'titer', reference: '<1:80', flag: 'HIGH' },
        ],
      },
      cxr_cardiac: {
        summary: 'Chest radiograph clear without interstitial lung disease or aspiration pneumonia; ECG normal sinus rhythm.',
        isDiagnosticKey: true,
        ecgPattern: 'NORMAL_SINUS',
        imagingModality: 'CXR',
        imagingFindings: [
          'No interstitial infiltrates or aspiration consolidation.',
          'Normal sinus rhythm; normal cardiac silhouette.',
        ],
      },
    },
    differentials: [
      { icd10: 'M33.00', name: 'Juvenile Dermatomyositis (JDM)', departmentId: 'nephrology' },
      { icd10: 'M32.19', name: 'Pediatric Systemic Lupus Erythematosus (SLE)', departmentId: 'nephrology' },
      { icd10: 'G71.0', name: 'Duchenne / Becker Muscular Dystrophy', departmentId: 'genetics_subspec' },
      { icd10: 'G70.0', name: 'Juvenile Myasthenia Gravis', departmentId: 'picu' },
    ],
    treatments: [
      {
        id: 'tx_jdm_steroid_ivig',
        name: 'High-Dose IV Pulse Methylprednisolone (30 mg/kg/d × 3d) → Oral Prednisone + IVIG (2 g/kg)',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Aggressive early immunosuppression (IV pulse steroids + IVIG for severe dysphagia/bulbar weakness) rapidly restores swallowing and reduces risk of dystrophic calcinosis.',
        isRequired: true,
        stabilityDelta: 25,
      },
      {
        id: 'tx_jdm_mtx_sun',
        name: 'Early Weekly Subcutaneous Methotrexate (15 mg/m²) + Folic Acid & Strict UV Sunscreen',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Standard steroid-sparing therapy started at diagnosis (per PRINTO/CARRA trials) alongside daily broad-spectrum UV photoprotection.',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_jdm_swallow_pt',
        name: 'Speech/Swallow Safety Precautions (NPO/NG Tube if Aspirating) + Supervised Gentle PT',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Prevents fatal aspiration pneumonia in bulbar JDM while gentle passive/active-assisted PT prevents contractures without causing muscle trauma.',
        isRequired: true,
        stabilityDelta: 10,
      },
      {
        id: 'tx_jdm_contra_oral_feed',
        name: 'Allow Unmonitored Thin-Liquid Oral Feeding & Delay Immunosuppression for Muscle Biopsy',
        category: 'CONTRAINDICATED',
        description: 'Dysphagia/nasal voice indicates pharyngeal/cricopharyngeal weakness with immediate aspiration pneumonia risk; delaying steroids/MTX also markedly increases disabling dystrophic calcinosis.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 200: Aspiration from palatal/pharyngeal myositis is a major cause of JDM mortality, and delayed treatment strongly predicts refractory calcinosis.',
        stabilityDelta: -22,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Systemic complement-mediated small-vessel vasculopathy (C5b-9 membrane attack complex deposition in endomysial capillaries) with Type I interferon upregulation causing perifascicular muscle atrophy, cutaneous rashes, and risk of GI/subcutaneous calcinosis.',
      diagnosticCriteria:
        'Bohan & Peter / 2017 EULAR-ACR Criteria: Pathognomonic rash (heliotrope eyelid rash, Gottron papules) + symmetric proximal muscle weakness + ≥1 elevated muscle enzyme (CK, aldolase, LDH, AST, ALT) + STIR MRI muscle edema (EMG/biopsy rarely needed when MRI and rash are classic).',
      clinicalPearls: [
        'Unlike adult dermatomyositis, JDM is NOT associated with occult internal malignancy (routine cancer screening is not indicated), whereas dystrophic calcinosis (20–40%) and GI vasculitis are uniquely important pediatric complications.',
        'JDM facial rash CROSSES the nasolabial folds (helping distinguish it from the nasolabial-sparing malar rash of SLE).',
        'A normal CK does NOT rule out JDM—always check all 5 muscle enzymes (CK, aldolase, LDH, AST, ALT).',
        'Myositis-specific antibodies stratify phenotype: anti-NXP2 (calcinosis/dysphagia), anti-TIF1γ (photosensitive ulcerating rash/lipodystrophy), anti-MDA5 (rapidly progressive ILD & cutaneous ulcers).',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 200 (pp. 1500–1505); CARRA/PRINTO JDM Guidelines',
      scoringSystem: 'CMAS (Childhood Myositis Assessment Scale) & 2017 EULAR/ACR Myositis Criteria',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Most common pediatric idiopathic inflammatory myopathy (~85% of cases); peak age 7 years (F:M ≈ 2:1). No paraneoplastic association in children.',
      pathogenesisAndPathology:
        'Microvascular endotheliopathy with capillary dropout, tubuloreticular inclusions, Type I IFN signature, and characteristic perifascicular atrophy on muscle biopsy.',
      clinicalManifestations:
        'Heliotrope rash, Gottron papules, shawl/V-sign erythema, periungual telangiectasia/capillary dropout, symmetric proximal muscle weakness (Gower sign, head lag), dysphagia/dysphonia, GI vasculitis/ulceration, lipodystrophy, and calcinosis cutis.',
      diagnosticWorkup:
        'Check all 5 muscle enzymes (CK, aldolase, LDH, AST, ALT), STIR MRI of proximal muscles, nailfold capillaroscopy, myositis-specific autoantibody panel (TIF1γ, NXP2, MDA5), swallow study if bulbar symptoms, and PFT/HRCT if MDA5+ or dyspnea.',
      managementAndDosing:
        'High-dose corticosteroids (prednisone 2 mg/kg/day or IV methylprednisolone 30 mg/kg/d × 3d) PLUS weekly methotrexate (15 mg/m² SC) from diagnosis; add IVIG (2 g/kg) for dysphagia, refractory rash, or severe disease; daily SPF ≥50 sunscreen.',
      complicationsAndPrognosis:
        'Early aggressive steroid + methotrexate therapy has reduced mortality to <2–3% and markedly decreased calcinosis. Major hazards include aspiration pneumonia, GI vasculitic perforation, calcinosis, and MDA5-associated ILD.',
    },
  },

  // 8. Juvenile Systemic Sclerosis (JSSc) with Raynaud & ILD (Ch. 201)
  {
    id: 'case_juvenile_systemic_sclerosis',
    title: 'Juvenile Systemic Sclerosis (JSSc) with ILD',
    icd10: 'M34.0',
    diagnosisName: 'Juvenile Systemic Sclerosis (JSSc) with Raynaud Phenomenon & Interstitial Lung Disease',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'URGENT',
    difficulty: 'ATTENDING',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 201 — Scleroderma and Raynaud Phenomenon',
      pages: 'pp. 1505–1511',
      author: 'Francesco Zulian & Kathryn S. Torok',
      sectionId: 'RHEUM_CTD_MYOSITIS',
    },
    patientProfile: {
      name: 'Tahmina Akhter',
      ageDisplay: '12 yr',
      age: 12,
      sex: 'F',
      weightKg: 36,
      heightCm: 146,
      chiefComplaint: 'White-blue painful fingers in cold air, tight shiny hand/forearm skin, heartburn, and exertional dyspnea',
      arrivalMethod: 'Referral',
      triageNote:
        '12-year-old girl with 10 months of triphasic Raynaud phenomenon, painful digital fingertip pits, progressive skin tightening extending proximal to MCP joints onto forearms/face, dysphagia for solids, and new dry cough with dyspnea on stairs.',
    },
    vitals: { hr: 100, sbp: 112, dbp: 70, spo2: 95, rr: 24, temp: 36.8, gcs: 15 },
    deteriorationRate: 0.65,
    exams: {
      history_hpi: {
        finding:
          'Triphasic color changes of fingers (white → blue → red) on touching cold water for 10 months, progressing to painful fingertip ulcers. Skin of fingers, hands, forearms, and perioral area feels tight/hard; food sticks in mid-chest with severe nocturnal acid reflux and 2 months of dry cough/exertional dyspnea.',
        discoveredSymptoms: ['Triphasic Raynaud with digital ulcers', 'Proximal skin induration', 'Esophageal dysmotility & exertional dyspnea'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Fine dry "Velcro-like" end-inspiratory bibasilar crackles bilaterally; loud P2 mildly accentuated; no pericardial rub.',
        discoveredSymptoms: ['Bibasilar Velcro crackles (ILD)'],
        isAbnormal: true,
      },
      exam_abdomen: {
        finding: 'Soft, mild epigastric tenderness; normal bowel sounds.',
        discoveredSymptoms: ['GERD/epigastric discomfort'],
        isAbnormal: false,
      },
      exam_neuro: {
        finding: 'Intact cranial nerves and strength; mild limitation of mouth opening (microstomia, inter-incisor distance 3.2 cm).',
        discoveredSymptoms: ['Reduced oral aperture (microstomia)'],
        isAbnormal: true,
      },
      exam_msk_vasc: {
        finding:
          'Thickened, waxy, tethered skin over fingers (sclerodactyly) extending proximal to MCP joints onto forearms and anterior chest (modified Rodnan skin score 18). Painful digital tip pitting scars on right 2nd/3rd fingers and flexion contractures of PIPs.',
        discoveredSymptoms: ['Proximal skin sclerosis (sclerodactyly + forearms)', 'Digital tip pitting ulcers', 'PIP flexion contractures'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Nailfold capillaroscopy demonstrates classic "scleroderma pattern" — giant megacapillaries, microhemorrhages, and broad avascular dropout zones (differentiates secondary Raynaud from benign primary Raynaud).',
        discoveredSymptoms: ['Abnormal scleroderma-pattern nailfold capillaries'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'rheum_autoantibodies_hla',
      'ct_mri_nuclear',
      'echo_angiography_msk',
      'renal_panel_electrolytes',
    ],
    investigations: {
      rheum_autoantibodies_hla: {
        summary: 'High-titer ANA (1:640 nucleolar/speckled) and strongly POSITIVE anti-topoisomerase I (anti-Scl-70) — strongly associated with diffuse cutaneous JSSc and interstitial lung disease.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ANA (HEp-2)', value: '1:640 (Nucleolar)', unit: 'titer', reference: '<1:80', flag: 'CRITICAL' },
          { label: 'Anti-Scl-70 (Topoisomerase I)', value: 'Strongly Positive', unit: '', reference: 'Negative', flag: 'CRITICAL' },
          { label: 'Anti-Centromere / Anti-RNA Pol III', value: 'Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      },
      ct_mri_nuclear: {
        summary: 'High-resolution Chest CT (HRCT) reveals bibasilar subpleural ground-glass opacities and fine reticulation (NSIP pattern interstitial lung disease) plus a patulous dilated distal esophagus; PFTs show FVC 68% and DLco 59% predicted.',
        isDiagnosticKey: true,
        imagingModality: 'CTPA',
        imagingFindings: [
          'HRCT Chest: Bilateral lower-lobe subpleural ground-glass opacities and mild traction bronchiectasis (active SSc-ILD).',
          'Dilated air-filled distal esophagus consistent with scleroderma esophageal dysmotility.',
          'PFTs: Restrictive defect (FVC 68% predicted) with impaired gas transfer (DLco 59% predicted).',
        ],
      },
      echo_angiography_msk: {
        summary: '2D Echocardiogram shows preserved LVEF (62%), normal right ventricular systolic pressure (RVSP 26 mm Hg — no pulmonary arterial hypertension yet), and no pericardial effusion.',
        isDiagnosticKey: true,
        imagingModality: 'ECHO',
        imagingFindings: [
          'LVEF 62%, normal RV size/function, estimated RVSP 26 mm Hg (baseline screen for PAH; repeat every 6–12 months).',
        ],
      },
      renal_panel_electrolytes: {
        summary: 'Normal serum creatinine (0.58 mg/dL), electrolytes, and bland urinalysis — crucial baseline to monitor for scleroderma renal crisis.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Serum Creatinine', value: '0.58', unit: 'mg/dL', reference: '0.4–0.9', flag: 'NORMAL' },
          { label: 'Urinalysis', value: 'No protein / No RBCs', unit: '', reference: 'Normal', flag: 'NORMAL' },
        ],
      },
    },
    differentials: [
      { icd10: 'M34.0', name: 'Juvenile Systemic Sclerosis (JSSc) with ILD', departmentId: 'nephrology' },
      { icd10: 'L94.0', name: 'Juvenile Localized Scleroderma (Linear Morphea)', departmentId: 'nephrology' },
      { icd10: 'I73.0', name: 'Primary Benign Raynaud Phenomenon', departmentId: 'nephrology' },
      { icd10: 'M35.1', name: 'Mixed Connective Tissue Disease (Anti-U1-RNP+)', departmentId: 'nephrology' },
    ],
    treatments: [
      {
        id: 'tx_jssc_mmf_ild',
        name: 'Mycophenolate Mofetil (MMF) or IV Cyclophosphamide for Active SSc-ILD & Skin Fibrosis',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Immunosuppressive therapy (MMF preferred first-line for SSc-ILD; cyclophosphamide or tocilizumab/nintedanib in progressive disease) stabilizes lung function and reduces skin score.',
        isRequired: true,
        stabilityDelta: 25,
      },
      {
        id: 'tx_jssc_ccb_vasodilator',
        name: 'Dihydropyridine Calcium Channel Blocker (Nifedipine/Amlodipine) + Cold Avoidance for Raynaud/Digital Ulcers',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'First-line peripheral vasodilator for Raynaud attacks and ischemic digital pitting (escalate to PDE-5 inhibitor sildenafil or endothelin antagonist bosentan if ulcers recur).',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_jssc_ppi_gerd',
        name: 'Daily Proton Pump Inhibitor (Omeprazole) + Esophageal Reflux Precautions & Home BP Monitoring',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Prevents reflux-induced microaspiration worsening ILD and esophageal strictures; regular BP checks detect scleroderma renal crisis early.',
        isRequired: true,
        stabilityDelta: 10,
      },
      {
        id: 'tx_jssc_contra_high_steroid',
        name: 'High-Dose Systemic Prednisone Monotherapy (2 mg/kg/day) for Skin Tightening & ILD',
        category: 'CONTRAINDICATED',
        description: 'High-dose systemic corticosteroids (>15 mg/day) are poorly effective for scleroderma fibrosis and are a classic trigger of catastrophic, life-threatening Scleroderma Renal Crisis (malignant HTN + TMA + AKI).',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 201: High-dose corticosteroids precipitate Scleroderma Renal Crisis (which must be treated immediately with ACE inhibitors such as captopril, never high-dose steroids).',
        stabilityDelta: -25,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Triad of microvascular endothelial injury (Raynaud, capillary dropout), immune dysregulation (anti-Scl-70, anti-centromere), and TGF-β–driven fibroblast activation causing excessive collagen deposition in skin, lungs, GI tract, heart, and kidneys.',
      diagnosticCriteria:
        'PRES/ACR/EULAR Juvenile Systemic Sclerosis Criteria: Mandatory MAJOR criterion (proximal skin sclerosis/induration proximal to MCP/MTP joints) PLUS ≥2 of 20 minor criteria across cutaneous, vascular (Raynaud/nailfold), GI, cardiac, renal, respiratory (ILD/↓DLco), neurologic, MSK, and serologic (ANA/Scl-70) domains.',
      clinicalPearls: [
        'Abnormal nailfold capillaroscopy (giant loops, hemorrhages, dropout) + positive ANA distinguishes SECONDARY Raynaud (CTD) from benign primary Raynaud.',
        'Juvenile Localized Scleroderma (morphea / en coup de sabre) is 10× more common than JSSc in children and does NOT progress to systemic internal organ fibrosis.',
        'Cardiopulmonary disease (ILD, pulmonary arterial hypertension, myocardial fibrosis/arrhythmia) is the leading cause of death in JSSc.',
        'Avoid high-dose systemic corticosteroids in JSSc because they precipitate Scleroderma Renal Crisis; if renal crisis occurs, immediate ACE inhibitor therapy (captopril) is lifesaving.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 201 (pp. 1505–1511); SHARE JSSc Consensus',
      scoringSystem: 'PRES/ACR/EULAR JSSc Classification & Modified Rodnan Skin Score',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Rare in childhood (<10% of all systemic sclerosis begins before age 16); mean onset 8–11 years (F:M ≈ 4:1). Much less common than juvenile localized scleroderma (morphea).',
      pathogenesisAndPathology:
        'Endothelial apoptosis and vasoconstriction (endothelin-1 excess, nitric oxide deficit), perivascular lymphocytic infiltrates, and myofibroblast collagen overproduction causing irreversible fibrosis.',
      clinicalManifestations:
        'Raynaud phenomenon (first symptom in >70%), digital tip ulcers/pitting, sclerodactyly and proximal skin tightening, esophageal dysmotility/GERD, interstitial lung disease (bibasilar crackles, ↓FVC/DLco), pulmonary arterial hypertension, and cardiac arrhythmia/fibrosis.',
      diagnosticWorkup:
        'Nailfold capillaroscopy, ANA + SSc-specific antibodies (anti-Scl-70, anti-centromere, anti-RNA polymerase III), PFTs with DLco, chest HRCT, 2D echocardiogram/ECG, esophageal evaluation, and baseline renal function/BP.',
      managementAndDosing:
        'Mycophenolate mofetil (or methotrexate for early skin disease; cyclophosphamide/rituximab/tocilizumab for severe ILD), dihydropyridine CCBs/sildenafil/bosentan for Raynaud/ulcers, PPIs for GERD, and strict avoidance of high-dose steroids (ACEi immediately if scleroderma renal crisis occurs).',
      complicationsAndPrognosis:
        '5-year survival in JSSc is ~85–90% (better than adults but still the highest mortality among pediatric rheumatic diseases), with cardiac and pulmonary involvement accounting for most deaths.',
    },
  },

  // 9. Pediatric Sjögren Syndrome with Recurrent Parotitis & dRTA (Ch. 203)
  {
    id: 'case_pediatric_sjogren',
    title: 'Pediatric Sjögren Syndrome with Parotitis & dRTA',
    icd10: 'M35.00',
    diagnosisName: 'Pediatric Primary Sjögren Syndrome with Recurrent Parotitis & Distal RTA',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'STABLE',
    difficulty: 'RESIDENT',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 203 — Sjögren Syndrome',
      pages: 'pp. 1513–1515',
      author: 'Scott M. Lieberman',
      sectionId: 'RHEUM_CTD_MYOSITIS',
    },
    patientProfile: {
      name: 'Maliha Rahman',
      ageDisplay: '10 yr',
      age: 10,
      sex: 'F',
      weightKg: 29,
      heightCm: 134,
      chiefComplaint: 'Fifth episode of painful bilateral cheek/parotid swelling, rampant dental caries, and muscle weakness',
      arrivalMethod: 'Referral',
      triageNote:
        '10-year-old girl with 5 recurrent episodes of bilateral parotid enlargement over 18 months (previously labeled "recurrent mumps"), severe dental cavities, gritty eyes, and recent leg fatigue with polyuria.',
    },
    vitals: { hr: 90, sbp: 100, dbp: 62, spo2: 99, rr: 20, temp: 37.3, gcs: 15 },
    deteriorationRate: 0.35,
    exams: {
      history_hpi: {
        finding:
          '5 episodes of tender bilateral parotid swelling lasting 1–2 weeks over 18 months despite full MMR vaccination. Needs sips of water to swallow dry crackers, has 6 new dental caries, sandy eye sensation, and progressive polyuria with leg cramps.',
        discoveredSymptoms: ['Recurrent bilateral parotitis (hallmark pediatric presentation)', 'Xerostomia & rampant dental caries', 'Polyuria & hypokalemic weakness'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Regular heart sounds; clear lungs.',
        discoveredSymptoms: ['Normal cardiopulmonary exam'],
        isAbnormal: false,
      },
      exam_abdomen: {
        finding: 'Soft, nontender; no hepatosplenomegaly.',
        discoveredSymptoms: ['No organomegaly'],
        isAbnormal: false,
      },
      exam_neuro: {
        finding: 'Mild generalized hypokalemic muscle fatigability (4+/5 lower limbs); intact sensation and cranial nerves.',
        discoveredSymptoms: ['Mild hypokalemic muscle weakness'],
        isAbnormal: true,
      },
      exam_msk_vasc: {
        finding: 'Mild intermittent arthralgia of wrists without frank synovitis; no purpura.',
        discoveredSymptoms: ['Intermittent arthralgia'],
        isAbnormal: false,
      },
      exam_special_signs: {
        finding:
          'Firm, mildly tender bilateral parotid gland enlargement; dry erythematous tongue with absent sublingual salivary pool and multiple cervical-margin dental caries; Schirmer tear test wet length 3 mm in 5 minutes OU (abnormal ≤5 mm).',
        discoveredSymptoms: ['Bilateral parotid enlargement', 'Absent salivary pool & dental caries', 'Positive Schirmer test (3 mm / 5 min)'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'rheum_autoantibodies_hla',
      'renal_panel_electrolytes',
      'urine_indices_acidbase',
      'tissue_biopsy_pathology',
    ],
    investigations: {
      rheum_autoantibodies_hla: {
        summary: 'Strongly POSITIVE anti-SSA/Ro, anti-SSB/La, high-titer ANA (1:640 speckled), and positive Rheumatoid Factor with polyclonal hypergammaglobulinemia (IgG 2,480 mg/dL).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Anti-SSA (Ro) / Anti-SSB (La)', value: 'Strongly Pos / Pos', unit: '', reference: 'Negative', flag: 'CRITICAL' },
          { label: 'ANA / Rheumatoid Factor', value: '1:640 / 88 IU/mL', unit: '', reference: 'Neg / <14', flag: 'HIGH' },
          { label: 'Serum IgG (Hypergammaglobulinemia)', value: '2,480', unit: 'mg/dL', reference: '640–1,430', flag: 'HIGH' },
        ],
      },
      renal_panel_electrolytes: {
        summary: 'Hypokalemic, hyperchloremic normal-anion-gap metabolic acidosis confirming extraglandular tubulointerstitial nephritis / distal RTA (secondary to Sjögren syndrome).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Serum Potassium (K+)', value: '2.9', unit: 'mEq/L', reference: '3.5–5.0', flag: 'CRITICAL' },
          { label: 'Serum HCO3- / Cl-', value: '15 / 114', unit: 'mEq/L', reference: '21–27 / 98–106', flag: 'CRITICAL' },
          { label: 'Serum Anion Gap', value: '10', unit: 'mEq/L', reference: '8–12', flag: 'NORMAL' },
        ],
      },
      urine_indices_acidbase: {
        summary: 'Inappropriately alkaline urine pH (6.8) despite systemic acidosis (venous pH 7.28) with positive urine anion gap (+22 mEq/L) and hypercalciuria — diagnostic of classic distal (type I) RTA.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Venous pH / Urine pH', value: '7.28 / 6.8', unit: '', reference: '7.35–7.45 / <5.5', flag: 'CRITICAL' },
          { label: 'Urine Anion Gap', value: '+22 (Positive)', unit: 'mEq/L', reference: 'Negative in acidosis', flag: 'CRITICAL' },
        ],
      },
      tissue_biopsy_pathology: {
        summary: 'Minor labial salivary gland biopsy confirms focal lymphocytic sialadenitis with a focus score of 2.4 foci/4 mm² (≥1 focus of ≥50 lymphocytes per 4 mm² is diagnostic); salivary gland ultrasound shows diffuse hypoechoic parenchymal heterogeneity.',
        isDiagnosticKey: true,
        imagingModality: 'BIOPSY',
        imagingFindings: [
          'Labial Minor Salivary Gland Biopsy: Focal periductal lymphocytic sialadenitis (focus score 2.4/4 mm²); no MALT lymphoma.',
          'Parotid Ultrasound: Bilateral heterogeneous hypoechoic foci ("Swiss-cheese" sialectasis).',
        ],
      },
    },
    differentials: [
      { icd10: 'M35.00', name: 'Pediatric Primary Sjögren Syndrome with dRTA', departmentId: 'nephrology' },
      { icd10: 'B26.9', name: 'Recurrent Viral Mumps Parotitis', departmentId: 'ped_ed' },
      { icd10: 'D86.9', name: 'Pediatric Sarcoidosis (Heerfordt Syndrome)', departmentId: 'nephrology' },
      { icd10: 'M32.19', name: 'Pediatric Systemic Lupus Erythematosus', departmentId: 'nephrology' },
    ],
    treatments: [
      {
        id: 'tx_ss_potassium_citrate',
        name: 'Oral Potassium Citrate Alkali & Potassium Replacement for Distal RTA',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Corrects hypokalemia and metabolic acidosis, prevents medullary nephrocalcinosis, and restores linear growth.',
        isRequired: true,
        stabilityDelta: 20,
      },
      {
        id: 'tx_ss_hcq_gland',
        name: 'Hydroxychloroquine + Preservative-Free Artificial Tears & Aggressive Fluoride Dental Care',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Hydroxychloroquine reduces systemic fatigue, arthralgia, hypergammaglobulinemia, and recurrent parotitis flares; topical ocular/dental hygiene prevents corneal ulceration and caries.',
        isRequired: true,
        stabilityDelta: 20,
      },
      {
        id: 'tx_ss_short_steroid',
        name: 'Short Taper of Oral Prednisone (or NSAID) for Acute Painful Parotitis / Interstitial Nephritis',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Controls acute lymphocytic tubulointerstitial nephritis or severe painful parotid flares (escalate to MMF/azathioprine/rituximab if refractory systemic organ involvement).',
        isRequired: true,
        stabilityDelta: 10,
      },
      {
        id: 'tx_ss_contra_antichol',
        name: 'Prescribe Anticholinergic Antihistamines (Diphenhydramine) & Observe Untreated Hypokalemic dRTA',
        category: 'CONTRAINDICATED',
        description: 'Anticholinergic drugs severely worsen xerostomia/xerophthalmia and dental decay; leaving hypokalemic dRTA untreated risks paralysis, cardiac arrhythmia, and nephrocalcinosis.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 203: Avoid anticholinergic/drying medications in Sjögren syndrome and always screen/treat extraglandular tubulointerstitial nephritis and distal RTA.',
        stabilityDelta: -20,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Chronic T- and B-cell–mediated lymphocytic infiltration and autoimmune destruction of exocrine glands (salivary, lacrimal) and extraglandular epithelia (renal collecting tubule intercalated cells → distal RTA), marked by anti-Ro/SSA, anti-La/SSB, and B-cell hyperactivity.',
      diagnosticCriteria:
        '2016 ACR/EULAR Sjögren Criteria (≥4 points): Anti-SSA/Ro+ (3 pts), labial salivary biopsy focus score ≥1/4 mm² (3 pts), ocular staining score ≥5 (1 pt), Schirmer ≤5 mm/5 min (1 pt), unstimulated saliva ≤0.1 mL/min (1 pt). Note: children frequently present with recurrent parotitis BEFORE overt sicca!',
      clinicalPearls: [
        'Unlike adults (who present primarily with dry eyes/mouth), >70% of children with primary Sjögren syndrome present with RECURRENT PAROTITIS—often misdiagnosed as recurrent mumps.',
        'Extraglandular renal involvement typically manifests as tubulointerstitial nephritis and hypokalemic distal (type I) RTA with hypercalciuria/nephrocalcinosis.',
        'Polyclonal hypergammaglobulinemia, positive RF, anti-Ro/SSA, and anti-La/SSB are hallmark serologies; monitor lifelong for increased risk of B-cell MALT lymphoma (especially if persistent unilateral parotid swelling, cryoglobulinemia, or low C4 develops).',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 203 (pp. 1513–1515); 2016 ACR/EULAR Criteria',
      scoringSystem: '2016 ACR/EULAR Sjögren Classification & Labial Focus Score',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Uncommon in children (mean age at diagnosis ~10 years; strong female predominance 5–7:1). May be primary or secondary to SLE, JIA, or JDM.',
      pathogenesisAndPathology:
        'Periductal CD4+ T-cell and B-cell lymphocytic infiltrates in salivary/lacrimal glands forming ectopic germinal centers, with Type I IFN activation and anti-SSA/Ro & anti-SSB/La autoantibodies.',
      clinicalManifestations:
        'Recurrent bilateral or unilateral parotid swelling (most common pediatric symptom), keratoconjunctivitis sicca, xerostomia, rampant dental caries, arthralgia, fatigue, purpura, distal RTA/TIN, and rare CNS/peripheral neuropathy.',
      diagnosticWorkup:
        'Anti-SSA/Ro, anti-SSB/La, ANA, RF, quantitative IgG (hypergammaglobulinemia), Schirmer tear test, salivary gland ultrasound, minor labial salivary gland biopsy (focus score ≥1/4 mm²), and electrolytes/urinalysis for dRTA.',
      managementAndDosing:
        'Preservative-free artificial tears, meticulous fluoride dental care, avoid anticholinergics, hydroxychloroquine for systemic/parotid flares, potassium citrate for dRTA, and corticosteroids/DMARDs/rituximab for severe extraglandular organ disease.',
      complicationsAndPrognosis:
        'Chronic course requiring lifelong ophthalmology, dental, and rheumatology care; long-term risk of B-cell/MALT lymphoma (~5–10% lifetime in adults) and neonatal lupus/heart block in future offspring of anti-Ro+ females.',
    },
  },
];
