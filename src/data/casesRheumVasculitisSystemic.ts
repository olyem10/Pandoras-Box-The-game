import { ClinicalCase } from '../types/clinical';

export const RHEUM_VASCULITIS_SYSTEMIC_CASES: ClinicalCase[] = [
  // 10. Macrophage Activation Syndrome (MAS / Secondary HLH) Complicating sJIA (Ch. 207)
  {
    id: 'case_mas_sjia',
    title: 'Macrophage Activation Syndrome (MAS in sJIA)',
    icd10: 'D76.1',
    diagnosisName: 'Macrophage Activation Syndrome (MAS / Secondary HLH) Complicating sJIA',
    primaryDepartment: 'picu',
    initialDepartment: 'ped_ed',
    acuity: 'CRITICAL',
    difficulty: 'ATTENDING',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 207 — Macrophage Activation Syndrome',
      pages: 'pp. 1529–1532',
      author: 'Alexei A. Grom & Randy Q. Cron',
      sectionId: 'RHEUM_HYPERINFLAM_PAIN',
    },
    patientProfile: {
      name: 'Samiul Islam',
      ageDisplay: '5 yr',
      age: 5,
      sex: 'M',
      weightKg: 18,
      heightCm: 109,
      chiefComplaint: 'Unremitting high fever, sudden lethargy, bruising, and rapidly enlarging liver/spleen in known sJIA',
      arrivalMethod: 'Ambulance',
      triageNote:
        '5-year-old boy with systemic JIA whose evening quotidian fevers abruptly turned into continuous high fever (39.8°C) with new drowsiness, oozing from IV site, petechiae, and paradoxical drop in ESR from 95 to 12 mm/hr.',
    },
    vitals: { hr: 152, sbp: 82, dbp: 48, spo2: 94, rr: 34, temp: 39.8, gcs: 12 },
    deteriorationRate: 1.55,
    exams: {
      history_hpi: {
        finding:
          'Diagnosed with systemic JIA 4 months ago. Over the past 72 hours, his once-daily spiking fever became relentless high fever ≥39.5°C, with progressive somnolence, epistaxis, ecchymoses, and abdominal distention following a mild viral URI.',
        discoveredSymptoms: ['Quotidian → unremitting fever switch', 'Acute encephalopathy (GCS 12)', 'Mucocutaneous bleeding / DIC'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Severe tachycardia (HR 152), tachypnea, soft S3 gallop, cool mottled extremities, capillary refill 4 seconds (early cytokine-storm shock).',
        discoveredSymptoms: ['Early vasodilatory/cytokine-storm shock'],
        isAbnormal: true,
      },
      exam_abdomen: {
        finding: 'Markedly enlarged tender liver (6 cm below RCM), massive splenomegaly (5 cm below LCM), and diffuse cervical/axillary lymphadenopathy.',
        discoveredSymptoms: ['Massive progressive hepatosplenomegaly'],
        isAbnormal: true,
      },
      exam_neuro: {
        finding: 'GCS 12 (somnolent, irritable when roused, confused); no focal paralysis; urgent PICU monitoring warranted.',
        discoveredSymptoms: ['CNS dysfunction / encephalopathy'],
        isAbnormal: true,
      },
      exam_msk_vasc: {
        finding: 'Surprisingly, his previously swollen wrists and knees appear LESS inflamed — a classic paradoxical clue as T-cells/macrophages shift into systemic cytokine storm.',
        discoveredSymptoms: ['Paradoxical improvement in arthritis during MAS'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Widespread petechiae, gingival oozing, and persistent bleeding from venipuncture sites indicating consumptive coagulopathy (DIC / hypofibrinogenemia).',
        discoveredSymptoms: ['Petechiae & venipuncture oozing (DIC)'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'rheum_inflammatory_markers',
      'cbc_smear_coombs',
      'tissue_biopsy_pathology',
      'urine_culture_stool',
    ],
    investigations: {
      rheum_inflammatory_markers: {
        summary: 'PATHOGNOMONIC MAS SIGNATURE: Extreme hyperferritinemia (14,800 ng/mL), PARADOXICALLY FALLING ESR (12 mm/hr) despite surging CRP (185 mg/L), hypofibrinogenemia (145 mg/dL), hypertriglyceridemia (340 mg/dL), and marked transaminitis (AST 210 U/L) — fulfills all 2016 Ravelli/EULAR/ACR MAS criteria!',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Serum Ferritin', value: '14,800', unit: 'ng/mL', reference: '>684 (MAS cutoff)', flag: 'CRITICAL' },
          { label: 'ESR (Paradoxically Falling)', value: '12', unit: 'mm/hr', reference: 'Was 95 in sJIA', flag: 'CRITICAL' },
          { label: 'CRP', value: '185', unit: 'mg/L', reference: '<5.0', flag: 'CRITICAL' },
          { label: 'Fibrinogen', value: '145', unit: 'mg/dL', reference: '≤360 (MAS cutoff)', flag: 'CRITICAL' },
          { label: 'Triglycerides / AST', value: '340 / 210', unit: 'mg/dL | U/L', reference: '>156 / >48 (MAS)', flag: 'CRITICAL' },
        ],
      },
      cbc_smear_coombs: {
        summary: 'Abrupt drop across all cell lines from previous sJIA leukocytosis/thrombocytosis: Platelets 92k (≤181k MAS threshold), Hb 8.1 g/dL, WBC 3.4k; elevated D-dimer and prolonged PT/aPTT.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Platelets (Drop from 680k)', value: '92k', unit: '/mm³', reference: '≤181k (MAS cutoff)', flag: 'CRITICAL' },
          { label: 'Hemoglobin / WBC', value: '8.1 / 3.4k', unit: 'g/dL | /mm³', reference: 'Falling cytopenias', flag: 'CRITICAL' },
          { label: 'D-Dimer', value: '6.8', unit: 'μg/mL', reference: '<0.5', flag: 'CRITICAL' },
        ],
      },
      tissue_biopsy_pathology: {
        summary: 'Bone marrow aspirate demonstrates well-differentiated benign macrophages actively phagocytosing erythrocytes, platelets, and nucleated erythroid precursors (hemophagocytosis) with no leukemic blasts. (Note: Absence on early aspirate NEVER excludes MAS!)',
        isDiagnosticKey: true,
        imagingModality: 'BIOPSY',
        imagingFindings: [
          'Bone Marrow Aspirate: Prominent benign histiocytes exhibiting hemophagocytosis (erythrophagocytosis & leukophagocytosis); CD163+ macrophage expansion; no malignancy.',
        ],
      },
      urine_culture_stool: {
        summary: 'Blood cultures negative; respiratory viral panel positive for adenovirus (triggering MAS in underlying sJIA).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Blood Cultures', value: 'No growth', unit: '', reference: 'Negative', flag: 'NORMAL' },
          { label: 'Viral PCR Trigger', value: 'Adenovirus detected', unit: '', reference: 'Negative', flag: 'HIGH' },
        ],
      },
    },
    differentials: [
      { icd10: 'D76.1', name: 'Macrophage Activation Syndrome (MAS / Secondary HLH)', departmentId: 'picu' },
      { icd10: 'M08.20', name: 'Uncomplicated Systemic JIA Flare', departmentId: 'nephrology' },
      { icd10: 'A41.9', name: 'Bacterial Septic Shock with DIC', departmentId: 'picu' },
      { icd10: 'C91.0', name: 'Acute Leukemia with Tumor Lysis / DIC', departmentId: 'picu' },
    ],
    treatments: [
      {
        id: 'tx_mas_pulse_mp',
        name: 'Emergent IV Pulse Methylprednisolone (30 mg/kg/day, max 1 g × 3–5 days) + PICU Stabilization',
        category: 'STABILIZATION',
        requiredDepartmentId: 'picu',
        description: 'Immediate life-saving first-line therapy to halt the IFN-γ/IL-1/IL-18 cytokine storm alongside hemodynamic and DIC cryoprecipitate/blood product support.',
        isRequired: true,
        stabilityDelta: 30,
      },
      {
        id: 'tx_mas_csa_anakinra',
        name: 'Add Cyclosporine A + High-Dose IL-1 Receptor Antagonist (Anakinra, IV/SC)',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'picu',
        description: 'Rapidly effective steroid-adjunctive combination targeting T-cell activation (cyclosporine A) and IL-1β hyperinflammation (anakinra); emapalumab (anti-IFN-γ) or etoposide for refractory MAS.',
        isRequired: true,
        stabilityDelta: 25,
      },
      {
        id: 'tx_mas_contra_wait_bm',
        name: 'Withhold Pulse Steroids Until Bone Marrow Biopsy Confirms Hemophagocytosis & Give Sulfasalazine',
        category: 'CONTRAINDICATED',
        description: 'Bone marrow hemophagocytosis is absent in up to 40% of early MAS cases; delaying pulse methylprednisolone causes fatal multiorgan failure (mortality 8–20%), and sulfasalazine worsens MAS.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 207: NEVER wait for bone marrow hemophagocytosis to start emergent IV pulse methylprednisolone in suspected MAS, and never give sulfasalazine.',
        stabilityDelta: -30,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Uncontrolled activation and expansion of cytotoxic CD8+ T cells and CD163+ macrophages due to defective perforin/granzyme NK-cell cytolysis, unleashing an explosive cytokine storm (IFN-γ, IL-18, IL-1β, IL-6, TNF-α) with consumptive coagulopathy.',
      diagnosticCriteria:
        '2016 EULAR/ACR/PRINTO MAS Classification Criteria in Febrile sJIA: Ferritin >684 ng/mL PLUS ≥2 of: (1) Platelets ≤181k/mm³, (2) AST >48 U/L, (3) Triglycerides >156 mg/dL, (4) Fibrinogen ≤360 mg/dL.',
      clinicalPearls: [
        'A PARADOXICALLY FALLING ESR in the face of surging CRP and persistent fever is the single most famous bedside clue to MAS—caused by fibrinogen consumption (DIC) preventing rouleaux formation.',
        'Because untreated sJIA has high platelets and high fibrinogen, "normal-looking" platelets (150k) or fibrinogen (250 mg/dL) actually represent a dangerous plunge into MAS.',
        'Bone marrow hemophagocytosis is supportive but NOT required (often absent early); never delay IV pulse methylprednisolone awaiting biopsy.',
        'Ferritin:ESR ratio >21.5 is highly sensitive and specific for distinguishing MAS from an uncomplicated sJIA flare.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 207 (pp. 1529–1532); 2016 Ravelli/EULAR/ACR MAS Criteria',
      scoringSystem: '2016 EULAR/ACR/PRINTO MAS Criteria & Ferritin:ESR Ratio',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Occurs overtly in ~10% of children with sJIA (and subclinically in 30–40%), also complicating pediatric SLE, Kawasaki disease, and periodic fever syndromes; often triggered by viral infections (EBV, adenovirus) or medication changes.',
      pathogenesisAndPathology:
        'Impaired NK/CD8+ cytotoxic granule-mediated apoptosis of antigen-presenting cells perpetuates continuous IFN-γ–driven macrophage activation (hemophagocytic lymphohistiocytosis spectrum).',
      clinicalManifestations:
        'Transition from quotidian to continuous unremitting fever, hepatosplenomegaly, lymphadenopathy, encephalopathy/seizures, hemorrhage/DIC, shock, and paradoxical quietening of arthritis.',
      diagnosticWorkup:
        'Serial CBC, ESR + CRP (watch for falling ESR with rising CRP), ferritin (>684 ng/mL, often >5,000–10,000), fibrinogen, triglycerides, AST/ALT, LDH, D-dimer, sIL-2R (sCD25), and bone marrow aspirate (if safe, without delaying therapy).',
      managementAndDosing:
        'Emergent IV pulse methylprednisolone (30 mg/kg/d × 3–5d) + cyclosporine A (2–7 mg/kg/d) + high-dose anakinra (up to 8–10 mg/kg/d IV/SC); refractory disease may require emapalumab (anti-IFN-γ) or HLH-2004 etoposide protocol.',
      complicationsAndPrognosis:
        'Potentially fatal medical emergency (historical mortality 8–22%); early recognition via falling ESR/platelets and immediate pulse steroids + anakinra/cyclosporine dramatically improves survival.',
    },
  },

  // 11. Classic & High-Risk Kawasaki Disease (Ch. 208)
  {
    id: 'case_kawasaki_disease',
    title: 'Classic & High-Risk Kawasaki Disease',
    icd10: 'M30.3',
    diagnosisName: 'Kawasaki Disease with Early Coronary Artery Dilatation',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'CRITICAL',
    difficulty: 'RESIDENT',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 208 — Kawasaki Disease',
      pages: 'pp. 1532–1539',
      author: 'Mary Beth F. Son & Jane W. Newburger',
      sectionId: 'RHEUM_VASCULITIS_KD',
    },
    patientProfile: {
      name: 'Zayan Chowdhury',
      ageDisplay: '2 yr 1 mo',
      age: 2.1,
      sex: 'M',
      weightKg: 12.2,
      heightCm: 87,
      chiefComplaint: '6 days of high fever, red eyes without pus, cracked red lips, swollen red hands/feet, and inconsolable irritability',
      arrivalMethod: 'Walk-In',
      triageNote:
        '2-year-old boy with 6 days of high fever (39.6°C) unresponsive to amoxicillin, extreme irritability, bilateral red eyes sparing the limbus, strawberry tongue, erythematous edematous palms/soles, and a large tender right neck node.',
    },
    vitals: { hr: 148, sbp: 92, dbp: 56, spo2: 98, rr: 28, temp: 39.5, gcs: 15 },
    deteriorationRate: 1.0,
    exams: {
      history_hpi: {
        finding:
          '6 consecutive days of fever ≥39.2°C unresponsive to antipyretics and oral antibiotics. Extremely cranky and inconsolable; developed dry cracked bleeding lips, swollen hands/feet, maculopapular trunk/groin rash, and unilateral right cervical swelling.',
        discoveredSymptoms: ['Fever ≥5 days (Day 6)', 'Extreme irritability', 'Antibiotic-unresponsive mucocutaneous syndrome'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Tachycardia out of proportion to fever (HR 148) with soft S3 gallop; lungs clear (watch for Kawasaki myocarditis).',
        discoveredSymptoms: ['Tachycardia / mild S3 gallop (myocarditis risk)'],
        isAbnormal: true,
      },
      exam_abdomen: {
        finding: 'Mild right upper quadrant fullness/tenderness (rule out gallbladder hydrops); no hepatosplenomegaly.',
        discoveredSymptoms: ['Mild RUQ tenderness (possible gallbladder hydrops)'],
        isAbnormal: true,
      },
      exam_neuro: {
        finding: 'Marked inconsolable irritability; alert, no focal deficit or meningismus.',
        discoveredSymptoms: ['Marked irritability (aseptic meningitis common)'],
        isAbnormal: true,
      },
      exam_msk_vasc: {
        finding: 'Diffuse erythema and firm indurative edema of the dorsa of both hands and feet; child refuses to bear weight.',
        discoveredSymptoms: ['Palmar/plantar erythema & indurative edema'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Meets ALL 5 principal clinical criteria: (1) Bilateral nonexudative bulbar conjunctival injection with LIMBAL SPARING, (2) Erythematous cracked lips + prominent strawberry tongue without oral vesicles/exudate, (3) Polymorphous maculopapular rash with perineal accentuation, (4) Acute hand/foot erythema & edema, (5) Unilateral anterior cervical lymph node 2.1 cm (≥1.5 cm). Also erythema at prior BCG scar!',
        discoveredSymptoms: ['Bilateral nonexudative conjunctivitis (limbal sparing)', 'Strawberry tongue & cracked red lips', 'Unilateral cervical node 2.1 cm & BCG scar reactivation'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'echo_angiography_msk',
      'rheum_inflammatory_markers',
      'cbc_smear_coombs',
      'ua_microscopy',
    ],
    investigations: {
      echo_angiography_msk: {
        summary: 'Baseline 2D Echocardiogram demonstrates early ectasia/small aneurysm of the left anterior descending (LAD) coronary artery (z-score +3.1) and mild perivascular brightness with mild mitral regurgitation — classifies patient as HIGH-RISK Kawasaki Disease!',
        isDiagnosticKey: true,
        imagingModality: 'ECHO',
        imagingFindings: [
          'Proximal LAD coronary artery diameter 2.9 mm (z-score +3.1 — small aneurysm / high-risk KD); RCA z-score +1.9.',
          'Trace pericardial effusion, mild mitral regurgitation, preserved LVEF 60%.',
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Markedly elevated CRP (124 mg/L), ESR (88 mm/hr), mild hypoalbuminemia (2.8 g/dL), and elevated ALT (96 U/L) with hyponatremia (131 mEq/L).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'CRP', value: '124', unit: 'mg/L', reference: '<5.0 (KD ≥30)', flag: 'CRITICAL' },
          { label: 'ESR', value: '88', unit: 'mm/hr', reference: '<15 (KD ≥40)', flag: 'CRITICAL' },
          { label: 'ALT / Serum Albumin', value: '96 / 2.8', unit: 'U/L | g/dL', reference: '<40 / >3.5', flag: 'HIGH' },
        ],
      },
      cbc_smear_coombs: {
        summary: 'Neutrophilic leukocytosis (WBC 18.4k), normocytic anemia (Hb 9.8 g/dL), and early rising platelets (495k — typically peaks >600k in subacute weeks 2–3).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'WBC (Left Shift)', value: '18.4k', unit: '/mm³', reference: '5.5–15.5k', flag: 'HIGH' },
          { label: 'Hemoglobin / Platelets', value: '9.8 / 495k', unit: 'g/dL | /mm³', reference: '11.5–13.5 / 150–450k', flag: 'HIGH' },
        ],
      },
      ua_microscopy: {
        summary: 'Sterile pyuria (24 WBC/hpf, negative nitrite and negative bacterial culture) — classic supplemental laboratory criterion for Kawasaki disease.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Urine WBC / Culture', value: '24/hpf / Sterile', unit: '', reference: '≥10 WBC/hpf supports KD', flag: 'HIGH' },
        ],
      },
    },
    differentials: [
      { icd10: 'M30.3', name: 'Kawasaki Disease (Classic & High-Risk CAA)', departmentId: 'nephrology' },
      { icd10: 'M08.20', name: 'Systemic Juvenile Idiopathic Arthritis (sJIA)', departmentId: 'nephrology' },
      { icd10: 'A38.9', name: 'Scarlet Fever / Toxic Shock Syndrome', departmentId: 'ped_ed' },
      { icd10: 'B05.9', name: 'Measles / Adenovirus Infection', departmentId: 'ped_ed' },
    ],
    treatments: [
      {
        id: 'tx_kd_ivig',
        name: 'Emergent High-Dose IVIG (2 g/kg Single Infusion over 10–12 hr) Within 10 Days of Fever Onset',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Cornerstone therapy reducing coronary artery aneurysm risk from 20–25% down to <4–5%; defer live MMR/varicella vaccines for 11 months after high-dose IVIG.',
        isRequired: true,
        stabilityDelta: 30,
      },
      {
        id: 'tx_kd_aspirin',
        name: 'Moderate-to-High-Dose Aspirin (30–50 mg/kg/d) → Low-Dose Antiplatelet Aspirin (3–5 mg/kg/d)',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Anti-inflammatory dosing until afebrile 48–72 hr, then antiplatelet 3–5 mg/kg/day continued at least 6–8 weeks (or indefinitely if coronary aneurysm persists); give inactivated annual influenza vaccine.',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_kd_adjunct_steroid',
        name: 'Primary Adjunctive Corticosteroid Taper (or Infliximab) for High-Risk Coronary Z-Score ≥+2.5',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Per AHA/ACR high-risk KD guidelines (z-score ≥2.5 or age <6 mo), adding primary prednisolone/methylprednisolone alongside IVIG significantly lowers progressive aneurysm risk.',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_kd_contra_ibuprofen_livevax',
        name: 'Give Scheduled Ibuprofen Alongside Aspirin & Administer Live MMR/Varicella Vaccines at Discharge',
        category: 'CONTRAINDICATED',
        description: 'Ibuprofen competitively blocks aspirin’s irreversible COX-1 antiplatelet effect (increasing coronary thrombosis risk in aneurysms), and high-dose IVIG neutralizes live MMR/varicella vaccines for 11 months.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 208 & AHA Guidelines: Avoid ibuprofen in children on antiplatelet aspirin for KD aneurysms, and defer live MMR/varicella vaccines for 11 months post-IVIG.',
        stabilityDelta: -25,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Acute self-limited systemic medium-vessel necrotizing arteritis with marked predilection for the coronary arteries: neutrophilic infiltration destroys the internal elastic lamina → subacute luminal myofibroblastic proliferation → fusiform/saccular aneurysms and coronary thrombosis.',
      diagnosticCriteria:
        'Fever ≥5 days PLUS ≥4 of 5 principal criteria: (1) Bilateral bulbar nonexudative conjunctivitis with limbal sparing, (2) Oropharyngeal changes (red cracked lips, strawberry tongue), (3) Polymorphous rash, (4) Extremity erythema/edema → periungual desquamation, (5) Unilateral cervical lymphadenopathy ≥1.5 cm. (Incomplete KD: fever ≥5d + 2–3 criteria + CRP ≥30 / ESR ≥40 + ≥3 supplemental labs or abnormal echo.)',
      clinicalPearls: [
        'Administering IVIG 2 g/kg within 10 days of fever onset reduces coronary artery aneurysm incidence from 20–25% to <4–5%.',
        'Infants <6 months frequently present with INCOMPLETE KD and carry the highest risk of giant coronary aneurysms (z-score ≥10, requiring anticoagulation + aspirin).',
        'BCG vaccination scar erythema/induration is a highly specific bedside sign of Kawasaki disease in BCG-immunized regions like South Asia/Japan.',
        'Avoid ibuprofen during low-dose aspirin therapy (antagonizes antiplatelet effect) and defer live MMR/varicella vaccines for 11 months after IVIG.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 208 (pp. 1532–1539); AHA 2017 / ACR 2021 KD Guidelines',
      scoringSystem: 'AHA Kawasaki Criteria & Coronary Artery Z-Score Classification',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Leading cause of acquired heart disease in children in high-income nations; 80% occur in children <5 years (M:F ≈ 1.5:1), highest incidence in children of East Asian/Japanese ancestry.',
      pathogenesisAndPathology:
        'Three-phase coronary arteriopathy: acute necrotizing arteritis (neutrophils, first 2 wk), subacute/chronic vasculitis (lymphocytes/plasma cells), and luminal myofibroblastic proliferation causing stenosis or aneurysm.',
      clinicalManifestations:
        'Acute febrile phase (1–2 wk): high fever + 5 mucocutaneous criteria, irritability, aseptic meningitis, gallbladder hydrops, anterior uveitis. Subacute phase (wk 2–4): periungual sheet-like desquamation, thrombocytosis, peak aneurysm formation.',
      diagnosticWorkup:
        'Clinical diagnosis supported by CRP ≥30 mg/L, ESR ≥40 mm/hr, WBC ≥15k, normocytic anemia, albumin ≤3.0 g/dL, ↑ALT, sterile pyuria ≥10 WBC/hpf, and thrombocytosis after day 7. Perform 2D Echo at baseline, 1–2 wk, and 4–6 wk.',
      managementAndDosing:
        'IVIG 2 g/kg IV single dose over 10–12 hr + aspirin (30–50 mg/kg/d then 3–5 mg/kg/d). High-risk patients (z-score ≥2.5, age <6 mo) receive primary adjunctive steroids or infliximab; IVIG-resistant fever (≥36 hr post-IVIG) receives 2nd IVIG, steroids, infliximab, or cyclosporine.',
      complicationsAndPrognosis:
        'Coronary artery aneurysms (small z 2.5–5, medium z 5–10, giant z ≥10 or ≥8 mm — giant aneurysms require systemic anticoagulation with LMWH/warfarin + aspirin), coronary thrombosis/MI, myocarditis, and KD shock syndrome.',
    },
  },

  // 12. Pediatric Takayasu Arteritis (Ch. 210.2)
  {
    id: 'case_takayasu_arteritis',
    title: 'Pediatric Takayasu Arteritis ("Pulseless Disease")',
    icd10: 'M31.4',
    diagnosisName: 'Pediatric Takayasu Arteritis with Renovascular Hypertension',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'URGENT',
    difficulty: 'ATTENDING',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 210.2 — Takayasu Arteritis',
      pages: 'pp. 1549–1551',
      author: 'Susanne M. Benseler & Rae S. M. Yeung',
      sectionId: 'RHEUM_VASCULITIS_KD',
    },
    patientProfile: {
      name: 'Nadia Sultana',
      ageDisplay: '13 yr',
      age: 13,
      sex: 'F',
      weightKg: 42,
      heightCm: 152,
      chiefComplaint: 'Severe headaches, unexplained fever, left arm fatigue when writing, and markedly asymmetric blood pressure',
      arrivalMethod: 'Referral',
      triageNote:
        '13-year-old girl with 3 months of intermittent fever, weight loss, severe occipital headaches, and stage 2 hypertension — four-limb BP check reveals right arm 166/102 mm Hg vs left arm 132/82 mm Hg (>30 mm Hg discrepancy) with faint left radial pulse.',
    },
    vitals: { hr: 108, sbp: 166, dbp: 102, spo2: 99, rr: 20, temp: 38.1, gcs: 15 },
    deteriorationRate: 0.9,
    exams: {
      history_hpi: {
        finding:
          '3 months of low-grade evening fevers, night sweats, 4 kg weight loss, cramping left arm fatigue during school exams (limb claudication), and throbbing morning headaches with blurred vision.',
        discoveredSymptoms: ['Constitutional pre-pulseless symptoms', 'Left upper-limb claudication', 'Severe symptomatic hypertension'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Loud systolic bruits auscultated over the left carotid artery and left subclavian supraclavicular fossa; forceful apical impulse; grade 2/6 early diastolic decrescendo murmur of mild aortic regurgitation.',
        discoveredSymptoms: ['Carotid & subclavian arterial bruits', 'Early aortic regurgitation murmur'],
        isAbnormal: true,
      },
      exam_abdomen: {
        finding: 'High-pitched continuous epigastric / periumbilical bruit audible bilaterally (renal artery stenosis); no organomegaly.',
        discoveredSymptoms: ['Bilateral renal/abdominal arterial bruit'],
        isAbnormal: true,
      },
      exam_neuro: {
        finding: 'Alert and oriented; fundoscopy shows early grade II hypertensive arteriolar narrowing without papilledema.',
        discoveredSymptoms: ['Hypertensive retinopathy without encephalopathy'],
        isAbnormal: true,
      },
      exam_msk_vasc: {
        finding:
          'Markedly diminished left radial and brachial pulses compared with bounding right radial pulse. Four-limb BP: Right arm 166/102, Left arm 132/82 (34 mm Hg discrepancy >10 mm Hg criterion), Right leg 152/94, Left leg 148/90.',
        discoveredSymptoms: ['Diminished left radial pulse', 'Inter-arm systolic BP differential 34 mm Hg (>10 mm Hg)'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding: 'Tenderness over left carotid sheath (carotidynia); no malar rash, purpura, or oral ulcers.',
        discoveredSymptoms: ['Carotidynia (carotid artery tenderness)'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'echo_angiography_msk',
      'rheum_inflammatory_markers',
      'renal_panel_electrolytes',
      'urine_culture_stool',
    ],
    investigations: {
      echo_angiography_msk: {
        summary: 'MR Angiography (MRA) of Aorta & Branches demonstrates concentric circumferential wall thickening and edema of the aortic arch, 75% stenosis of the proximal left subclavian artery, and severe (70–80%) BILATERAL ostial renal artery stenosis — diagnostic of Childhood Takayasu Arteritis!',
        isDiagnosticKey: true,
        imagingModality: 'ANGIO',
        imagingFindings: [
          'MRA Aorta/Renal Arteries: Diffuse concentric wall thickening and late gadolinium enhancement of aortic arch and abdominal aorta (active large-vessel arteritis).',
          '75% proximal left subclavian stenosis and 75% BILATERAL ostial renal artery stenosis causing renovascular hypertension.',
          '2D Echo: Concentric LV hypertrophy (LVH) with mild aortic root dilatation.',
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Markedly elevated ESR (76 mm/hr) and CRP (54 mg/L) indicating active systemic large-vessel inflammation.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ESR', value: '76', unit: 'mm/hr', reference: '<20', flag: 'CRITICAL' },
          { label: 'CRP', value: '54', unit: 'mg/L', reference: '<5.0', flag: 'CRITICAL' },
        ],
      },
      renal_panel_electrolytes: {
        summary: 'Elevated plasma renin activity with mild hypokalemia (3.3 mEq/L) and preserved baseline creatinine (0.74 mg/dL) from bilateral renovascular ischemia.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Serum Creatinine / K+', value: '0.74 / 3.3', unit: 'mg/dL | mEq/L', reference: '0.4–0.9 / 3.5–5.0', flag: 'LOW' },
          { label: 'Plasma Renin Activity', value: '22.4 (Markedly High)', unit: 'ng/mL/hr', reference: '0.5–3.3', flag: 'CRITICAL' },
        ],
      },
      urine_culture_stool: {
        summary: 'TB IGRA (QuantiFERON-TB Gold) and chest imaging performed BEFORE starting biologic/steroid therapy: NEGATIVE for active/latent tuberculosis (mandatory in Takayasu workup!).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'TB IGRA / AFB Screen', value: 'Negative', unit: '', reference: 'Mandatory before immunosuppression', flag: 'NORMAL' },
        ],
      },
    },
    differentials: [
      { icd10: 'M31.4', name: 'Pediatric Takayasu Arteritis', departmentId: 'nephrology' },
      { icd10: 'Q25.1', name: 'Coarctation of the Aorta / Mid-Aortic Syndrome', departmentId: 'nephrology' },
      { icd10: 'M30.0', name: 'Childhood Polyarteritis Nodosa (PAN)', departmentId: 'nephrology' },
      { icd10: 'I77.3', name: 'Fibromuscular Dysplasia (FMD)', departmentId: 'nephrology' },
    ],
    treatments: [
      {
        id: 'tx_tak_steroid_biologic',
        name: 'High-Dose Glucocorticoids (1–2 mg/kg/d) + Steroid-Sparing DMARD/Biologic (MTX + Tocilizumab or Anti-TNF)',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Promptly suppresses granulomatous transmural aortic/branch inflammation to prevent irreversible vascular occlusion, stroke, and heart failure.',
        isRequired: true,
        stabilityDelta: 25,
      },
      {
        id: 'tx_tak_bp_ccb_beta',
        name: 'Controlled Antihypertensive Therapy (Calcium Channel Blocker ± Beta-Blocker) & Low-Dose Aspirin',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Safely lowers BP using CCB (amlodipine/nicardipine) without precipitating bilateral ischemic AKI; delay elective endovascular angioplasty/revascularization until inflammation is quiescent whenever possible.',
        isRequired: true,
        stabilityDelta: 20,
      },
      {
        id: 'tx_tak_contra_acei_bilat',
        name: 'Start High-Dose ACE Inhibitor Monotherapy (Enalapril) in Bilateral Renal Artery Stenosis',
        category: 'CONTRAINDICATED',
        description: 'In bilateral renal artery stenosis, ACE inhibitors dilate the efferent glomerular arteriole, collapsing glomerular filtration pressure and causing acute oliguric kidney failure!',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 210.2 & Nephrology principles: ACE inhibitors/ARBs are contraindicated in significant BILATERAL renal artery stenosis due to precipitous GFR collapse and acute renal failure.',
        stabilityDelta: -25,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Chronic granulomatous large-vessel vasculitis affecting the aorta and its primary branches (subclavian, carotid, renal, mesenteric), with CD4+/CD8+ T-cell and giant-cell infiltration of the adventitia/media causing concentric wall thickening, stenosis, occlusion, or aneurysm.',
      diagnosticCriteria:
        'EULAR/PRINTO/PRES Childhood Takayasu Criteria: Mandatory angiographic abnormality (MRA/CTA/DSA stenosis, occlusion, or aneurysm of aorta/main branches) PLUS ≥1 of 5: (1) Pulse deficit or claudication, (2) Four-limb systolic BP discrepancy >10 mm Hg, (3) Bruits, (4) Hypertension (>95th percentile), (5) Elevated acute-phase reactants (ESR/CRP).',
      clinicalPearls: [
        'Hypertension (especially renovascular from abdominal aortic/renal artery involvement) is the MOST COMMON presenting sign of Takayasu arteritis in children (~80%).',
        'Always obtain FOUR-LIMB blood pressures in any child with unexplained hypertension or FUO (discrepancy >10 mm Hg is a key diagnostic criterion).',
        'Always screen for Tuberculosis (IGRA/TST/CXR) in suspected Takayasu arteritis before starting steroids and anti-TNF/IL-6 biologics.',
        'ACE inhibitors are CONTRAINDICATED when significant bilateral renal artery stenosis is present; use CCBs/beta-blockers instead.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 210.2 (pp. 1549–1551); EULAR/PRINTO/PRES cTA Criteria',
      scoringSystem: 'EULAR/PRINTO/PRES Childhood Takayasu Criteria',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Most common large-vessel vasculitis of childhood (3rd most common childhood vasculitis overall after IgAV and KD); strong female predominance (F:M ≈ 3–4:1), highest prevalence in South/East Asia and Latin America.',
      pathogenesisAndPathology:
        'Transmural granulomatous panarteritis of the aorta and major branches driven by Th1/Th17 cells, TNF-α, and IL-6, progressing to intimal hyperplasia and fibrotic stenosis.',
      clinicalManifestations:
        'Early "pre-pulseless" phase (fever, weight loss, night sweats, arthralgia) followed by ischemic/occlusive phase (severe renovascular HTN in >80%, diminished pulses, >10 mm Hg limb BP difference, bruits, carotidynia, claudication, stroke, aortic regurgitation).',
      diagnosticWorkup:
        'Whole-body MRA or CTA (gold standard for vessel wall inflammation + lumen stenosis without catheter risk), ESR/CRP, TB screening (IGRA), echocardiogram, and renal function/renin.',
      managementAndDosing:
        'High-dose glucocorticoids (1–2 mg/kg/d) combined early with methotrexate/azathioprine/MMF and biologics (tocilizumab or TNF inhibitors) for refractory/relapsing disease; defer vascular bypass/stenting until disease is quiescent unless organ/life-threatening.',
      complicationsAndPrognosis:
        'Relapsing chronic course with significant morbidity from renovascular hypertension, heart failure, aortic aneurysm/regurgitation, and stroke; early biologic therapy has markedly reduced mortality (<5–10%).',
    },
  },

  // 13. Childhood Polyarteritis Nodosa (PAN) (Ch. 210.3)
  {
    id: 'case_childhood_pan',
    title: 'Childhood Polyarteritis Nodosa (cPAN)',
    icd10: 'M30.0',
    diagnosisName: 'Childhood Systemic Polyarteritis Nodosa (cPAN)',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'URGENT',
    difficulty: 'ATTENDING',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 210.3 — Polyarteritis Nodosa',
      pages: 'pp. 1551–1553',
      author: 'Susanne M. Benseler & Rae S. M. Yeung',
      sectionId: 'RHEUM_VASCULITIS_KD',
    },
    patientProfile: {
      name: 'Rashedul Karim',
      ageDisplay: '9 yr',
      age: 9,
      sex: 'M',
      weightKg: 26,
      heightCm: 132,
      chiefComplaint: 'Severe abdominal pain after eating, painful leg nodules, purple lacy skin rash, high BP, and sudden right foot drop',
      arrivalMethod: 'Referral',
      triageNote:
        '9-year-old boy with 6 weeks of fever, 3.5 kg weight loss, severe postprandial cramping abdominal pain ("intestinal angina"), tender red subcutaneous nodules on shins, hypertension (144/94 mm Hg), and acute inability to dorsiflex the right foot.',
    },
    vitals: { hr: 112, sbp: 144, dbp: 94, spo2: 99, rr: 20, temp: 38.4, gcs: 15 },
    deteriorationRate: 0.85,
    exams: {
      history_hpi: {
        finding:
          '6 weeks of persistent fevers, calf myalgias, postprandial mesenteric abdominal pain causing food fear, intermittent testicular pain, and 3 days of right foot slapping the floor when walking.',
        discoveredSymptoms: ['Postprandial mesenteric angina', 'Calf myalgias & testicular pain', 'Acute foot drop (mononeuritis multiplex)'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Tachycardia and hypertension; lungs COMPLETELY CLEAR (PAN characteristically SPARES the pulmonary vasculature!).',
        discoveredSymptoms: ['Clear lungs (classic pulmonary sparing in PAN)'],
        isAbnormal: false,
      },
      exam_abdomen: {
        finding: 'Diffuse periumbilical tenderness out of proportion to mild guarding (mesenteric ischemia); stool guaiac POSITIVE.',
        discoveredSymptoms: ['Mesenteric ischemic pain & occult GI blood'],
        isAbnormal: true,
      },
      exam_neuro: {
        finding:
          'Right common peroneal nerve palsy: 1/5 right ankle dorsiflexion and toe extension with sensory loss over first dorsal webspace (asymmetric mononeuritis multiplex from vasa nervorum vasculitis).',
        discoveredSymptoms: ['Right peroneal neuropathy / foot drop (mononeuritis multiplex)'],
        isAbnormal: true,
      },
      exam_msk_vasc: {
        finding: 'Marked calf muscle tenderness and mild ankle arthralgia; intact peripheral pulses.',
        discoveredSymptoms: ['Severe calf myalgia'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Net-like violaceous mottling (livedo racemosa/reticularis) over thighs and shins with multiple tender erythematous subcutaneous nodules (1–2 cm) along the anterior tibial/calf vessels.',
        discoveredSymptoms: ['Livedo reticularis/racemosa', 'Tender subcutaneous nodules'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'echo_angiography_msk',
      'tissue_biopsy_pathology',
      'autoimmune_panel',
      'rheum_inflammatory_markers',
      'urine_culture_stool',
    ],
    investigations: {
      echo_angiography_msk: {
        summary: 'Conventional Renal & Mesenteric Angiography demonstrates multiple 2–5 mm saccular microaneurysms and focal beaded stenoses ("BEADS ON A STRING") at arterial branch points in bilateral renal and superior mesenteric arteries — pathognomonic for systemic PAN!',
        isDiagnosticKey: true,
        imagingModality: 'ANGIO',
        imagingFindings: [
          'Selective Angiography: Multiple bilateral intrarenal and mesenteric microaneurysms (2–5 mm) alternating with stenotic segments ("beads on a string").',
          'Note: Percutaneous renal biopsy is AVOIDED due to high risk of catastrophic hemorrhage from intrarenal microaneurysms.',
        ],
      },
      tissue_biopsy_pathology: {
        summary: 'Deep excisional skin/subcutaneous nodule biopsy (extending to subcutis) confirms transmural necrotizing medium-sized muscular arteritis with fibrinoid necrosis and polymorphonuclear infiltrate (no granulomas).',
        isDiagnosticKey: true,
        imagingModality: 'BIOPSY',
        imagingFindings: [
          'Deep Subcutaneous Biopsy: Segmental necrotizing arteritis of medium-sized muscular artery with fibrinoid necrosis; no granulomas.',
        ],
      },
      autoimmune_panel: {
        summary: 'c-ANCA/PR3, p-ANCA/MPO, and ANA are ALL NEGATIVE (classic PAN is ANCA-negative, distinguishing it from GPA and MPA).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'c-ANCA (PR3) / p-ANCA (MPO)', value: 'Negative / Negative', unit: '', reference: 'Negative in classic PAN', flag: 'NORMAL' },
          { label: 'ANA / Anti-dsDNA', value: 'Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Markedly elevated ESR (84 mm/hr) and CRP (92 mg/L); normal complement C3/C4.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ESR / CRP', value: '84 / 92', unit: 'mm/hr | mg/L', reference: '<15 / <5', flag: 'CRITICAL' },
        ],
      },
      urine_culture_stool: {
        summary: 'Hepatitis B surface antigen (HBsAg) negative (always screen in PAN); ADA2 (CECR1/DADA2) genetic screen recommended in early-onset pediatric PAN with livedo/stroke.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'HBsAg / Anti-HCV', value: 'Negative', unit: '', reference: 'Must screen in all PAN', flag: 'NORMAL' },
        ],
      },
    },
    differentials: [
      { icd10: 'M30.0', name: 'Childhood Systemic Polyarteritis Nodosa (cPAN)', departmentId: 'nephrology' },
      { icd10: 'M31.31', name: 'Granulomatosis with Polyangiitis (c-ANCA+)', departmentId: 'picu' },
      { icd10: 'D69.0', name: 'IgA Vasculitis (Henoch-Schönlein Purpura)', departmentId: 'nephrology' },
      { icd10: 'D89.9', name: 'Deficiency of Adenosine Deaminase 2 (DADA2)', departmentId: 'genetics_subspec' },
    ],
    treatments: [
      {
        id: 'tx_pan_steroid_cyclo',
        name: 'High-Dose IV/Oral Corticosteroids + Cyclophosphamide Induction (Then MMF/Azathioprine Maintenance)',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Organ-threatening systemic cPAN (mesenteric ischemia, mononeuritis multiplex, renal microaneurysms) requires combined high-dose steroids + cyclophosphamide (MYPAN trial also supports MMF in select cases).',
        isRequired: true,
        stabilityDelta: 30,
      },
      {
        id: 'tx_pan_htn_support',
        name: 'Antihypertensive Control + Ankle-Foot Orthosis / Neurorehabilitation & Screen for DADA2',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Controls renovascular hypertension, prevents ankle contracture from peroneal palsy, and evaluates ADA2 enzyme activity/genetics (DADA2 requires anti-TNF therapy instead of standard cyclophosphamide).',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_pan_contra_renal_bx',
        name: 'Perform Blind Percutaneous Kidney Biopsy & Manage with NSAIDs Alone',
        category: 'CONTRAINDICATED',
        description: 'Percutaneous renal biopsy in PAN risks life-threatening retroperitoneal hemorrhage from ruptured intrarenal microaneurysms, and NSAIDs alone fail to prevent fatal bowel infarction/perforation.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 210.3: Renal biopsy carries severe bleeding risk from intrarenal aneurysms in PAN (prefer angiography or deep skin/nerve biopsy), and systemic PAN requires potent immunosuppression.',
        stabilityDelta: -25,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Necrotizing nongranulomatous vasculitis of small- and medium-sized muscular arteries characterized by segmental fibrinoid necrosis at arterial bifurcations → microaneurysms, thrombosis, and end-organ ischemia (gut, nerves, kidneys, skin, testes) while SPARING the lungs and glomeruli.',
      diagnosticCriteria:
        'EULAR/PRINTO/PRES Childhood PAN Criteria: Histopathologic necrotizing medium/small-vessel vasculitis OR angiographic aneurysms/stenosis/occlusion PLUS ≥1 of: (1) Skin (livedo/nodules/infarcts), (2) Myalgia/muscle tenderness, (3) Hypertension, (4) Peripheral neuropathy, (5) Renal involvement.',
      clinicalPearls: [
        'Classic PAN is ANCA-NEGATIVE and classically SPARES the lungs (unlike GPA/MPA/EGPA, which cause pulmonary hemorrhage/nodules and are ANCA-positive).',
        'Avoid percutaneous renal biopsy when PAN is suspected because intrarenal microaneurysms carry a high risk of catastrophic hemorrhage; use conventional angiography or deep subcutaneous nodule biopsy.',
        'Always screen for Hepatitis B (and in children with early-onset PAN/livedo/stroke, screen for DADA2 — Deficiency of Adenosine Deaminase 2, treated with TNF inhibitors!).',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 210.3 (pp. 1551–1553); MYPAN Pediatric Trial',
      scoringSystem: 'EULAR/PRINTO/PRES Childhood PAN Criteria',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Rare in childhood (peak 9–11 yr; M ≈ F). Associated in some cases with Hepatitis B, streptococcal infection (especially cutaneous PAN), or monogenic DADA2 (ADA2/CECR1 deficiency).',
      pathogenesisAndPathology:
        'Focal, segmental transmural fibrinoid necrosis of medium muscular arteries producing microaneurysms ("beads on a string") and ischemic infarction without granulomas or immune-complex glomerulonephritis.',
      clinicalManifestations:
        'Fever, weight loss, livedo reticularis/racemosa, tender subcutaneous nodules, severe myalgia, postprandial mesenteric angina/perforation, renovascular hypertension, testicular pain, and mononeuritis multiplex (foot/wrist drop). Lungs are spared.',
      diagnosticWorkup:
        'Deep skin/subcutaneous biopsy or conventional renal/mesenteric angiography (MRA/CTA can miss small microaneurysms); negative ANCA; HBsAg screen; ADA2 activity/genetic testing in young children.',
      managementAndDosing:
        'Induction: high-dose glucocorticoids (IV methylprednisolone pulses → oral prednisone) + cyclophosphamide (or MMF per MYPAN trial for non-critical disease); maintenance with azathioprine or MMF. Anti-TNF is the specific treatment if DADA2 is confirmed.',
      complicationsAndPrognosis:
        'Relapse rate ~20–35%; prognosis greatly improved with early cyclophosphamide/steroids (>90% survival), with major mortality risks from GI perforation, mesenteric infarction, renal failure, or CNS hemorrhage.',
    },
  },

  // 14. Pediatric Granulomatosis with Polyangiitis (GPA) (Ch. 210.4)
  {
    id: 'case_pediatric_gpa',
    title: 'Pediatric Granulomatosis with Polyangiitis (GPA)',
    icd10: 'M31.31',
    diagnosisName: 'Pediatric Granulomatosis with Polyangiitis (c-ANCA/PR3+ Pulmonary-Renal Vasculitis)',
    primaryDepartment: 'picu',
    initialDepartment: 'ped_ed',
    acuity: 'CRITICAL',
    difficulty: 'ATTENDING',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 210.4 — ANCA-Associated Vasculitis (GPA)',
      pages: 'pp. 1553–1557',
      author: 'Susanne M. Benseler & Rae S. M. Yeung',
      sectionId: 'RHEUM_VASCULITIS_KD',
    },
    patientProfile: {
      name: 'Samira Tasnim',
      ageDisplay: '14 yr',
      age: 14,
      sex: 'F',
      weightKg: 49,
      heightCm: 158,
      chiefComplaint: 'Bloody nasal crusting, noisy breathing (stridor), coughing up blood, and dark smoky urine',
      arrivalMethod: 'Ambulance',
      triageNote:
        '14-year-old girl with 4 months of antibiotic-refractory bloody purulent sinusitis, progressive hoarseness/biphasic stridor, acute frank hemoptysis with hypoxia (SpO2 88%), and rapidly rising creatinine (2.8 mg/dL).',
    },
    vitals: { hr: 126, sbp: 138, dbp: 88, spo2: 88, rr: 30, temp: 38.3, gcs: 15 },
    deteriorationRate: 1.4,
    exams: {
      history_hpi: {
        finding:
          '4 months of persistent bloody nasal crusts, recurrent otitis media, progressive flattening of the nasal bridge, 3 weeks of worsening inspiratory stridor (misdiagnosed as refractory asthma), and 24 hours of coughing frank red blood with dark tea-colored urine.',
        discoveredSymptoms: ['Chronic bloody crusting sinusitis', 'Progressive stridor (subglottic stenosis)', 'Acute hemoptysis & smoky urine'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Audible inspiratory/biphasic stridor over the larynx/trachea, diffuse bilateral coarse crackles over mid/lower lung fields, tachypnea, and SpO2 88% on room air.',
        discoveredSymptoms: ['Subglottic stridor', 'Diffuse bilateral crackles (alveolar hemorrhage)'],
        isAbnormal: true,
      },
      exam_abdomen: {
        finding: 'Soft, nontender; no hepatosplenomegaly.',
        discoveredSymptoms: ['Normal abdominal exam'],
        isAbnormal: false,
      },
      exam_neuro: {
        finding: 'Alert, anxious from dyspnea; no focal neurologic deficit.',
        discoveredSymptoms: ['Intact neuro exam'],
        isAbnormal: false,
      },
      exam_msk_vasc: {
        finding: 'Mild bilateral knee arthralgia and scattered palpable purpura on lower legs.',
        discoveredSymptoms: ['Leukocytoclastic palpable purpura'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Collapsed nasal cartilaginous dorsum ("SADDLE-NOSE DEFORMITY"), friable hemorrhagic nasal septal crusting with septal perforation, and mild bilateral episcleritis.',
        discoveredSymptoms: ['Saddle-nose deformity & septal perforation', 'Bilateral episcleritis'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'autoimmune_panel',
      'ct_mri_nuclear',
      'ua_microscopy',
      'renal_panel_electrolytes',
      'renal_biopsy',
    ],
    investigations: {
      autoimmune_panel: {
        summary: 'Strongly POSITIVE cytoplasmic ANCA (c-ANCA) with high-titer anti-proteinase 3 (anti-PR3 >180 U/mL); anti-GBM antibody negative (excludes Goodpasture disease), ANA negative, normal C3/C4.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'c-ANCA / Anti-PR3', value: 'Strongly Positive (>180)', unit: 'U/mL', reference: '<20', flag: 'CRITICAL' },
          { label: 'p-ANCA (MPO) / Anti-GBM', value: 'Negative / Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
          { label: 'Serum C3 / C4', value: '122 / 28 (Normal)', unit: 'mg/dL', reference: 'Normal in AAV', flag: 'NORMAL' },
        ],
      },
      ct_mri_nuclear: {
        summary: 'Chest HRCT shows multiple bilateral cavitating pulmonary nodules PLUS patchy ground-glass opacities of diffuse alveolar hemorrhage (DAH); neck CT confirms concentric subglottic tracheal narrowing (55% lumen).',
        isDiagnosticKey: true,
        imagingModality: 'CTPA',
        imagingFindings: [
          'HRCT Chest: Multiple bilateral thick-walled cavitating nodules (1.5–3 cm) + diffuse dependent ground-glass opacities (pulmonary hemorrhage).',
          'Airway CT: Circumferential subglottic stenosis (classic pediatric GPA complication — 5× more common in children than adults!).',
        ],
      },
      ua_microscopy: {
        summary: 'Active nephritic sediment: 3+ blood, >100 dysmorphic RBC/hpf, numerous RBC casts, and 2+ proteinuria (uPr:uCr 1.9).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Urine Microscopy', value: '>100 dysmorphic RBCs + RBC casts', unit: '/hpf', reference: 'None', flag: 'CRITICAL' },
          { label: 'Spot uPr:uCr', value: '1.9', unit: 'mg/mg', reference: '<0.2', flag: 'CRITICAL' },
        ],
      },
      renal_panel_electrolytes: {
        summary: 'Rapidly progressive renal failure: Serum creatinine jumped to 2.8 mg/dL (eGFR 23 mL/min/1.73 m²), BUN 48 mg/dL, Hb dropped to 7.9 g/dL from alveolar hemorrhage.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Serum Creatinine', value: '2.8', unit: 'mg/dL', reference: '0.4–0.9', flag: 'CRITICAL' },
          { label: 'Hemoglobin', value: '7.9', unit: 'g/dL', reference: '12–15', flag: 'CRITICAL' },
        ],
      },
      renal_biopsy: {
        summary: 'Renal biopsy confirms PAUCI-IMMUNE necrotizing crescentic glomerulonephritis (65% cellular crescents; minimal/absent IgG, IgA, C3 on immunofluorescence — distinguishing GPA from SLE and Goodpasture disease).',
        isDiagnosticKey: true,
        imagingModality: 'BIOPSY',
        imagingFindings: [
          'Light Microscopy: Focal segmental fibrinoid necrosis with 65% circumferential cellular crescents.',
          'Immunofluorescence: PAUCI-IMMUNE (absent/trace IgG, IgA, IgM, C3).',
        ],
      },
    },
    differentials: [
      { icd10: 'M31.31', name: 'Pediatric Granulomatosis with Polyangiitis (GPA)', departmentId: 'picu' },
      { icd10: 'M31.0', name: 'Goodpasture Disease (Anti-GBM Pulmonary-Renal Syndrome)', departmentId: 'picu' },
      { icd10: 'M32.14', name: 'Severe Lupus Nephritis with Pulmonary Hemorrhage', departmentId: 'nephrology' },
      { icd10: 'M30.0', name: 'Childhood Polyarteritis Nodosa (ANCA-, Lungs Spared)', departmentId: 'nephrology' },
    ],
    treatments: [
      {
        id: 'tx_gpa_pulse_rtx_cyc',
        name: 'IV Pulse Methylprednisolone (30 mg/kg/d × 3d) + Rituximab (or IV Cyclophosphamide) Induction',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'picu',
        description: 'Standard life- and kidney-saving remission-induction regimen for severe organ-threatening GPA; rituximab is preferred in adolescents to preserve fertility.',
        isRequired: true,
        stabilityDelta: 30,
      },
      {
        id: 'tx_gpa_plex_airway',
        name: 'PICU Airway/Oxygen Support + Therapeutic Plasmapheresis (for Diffuse Alveolar Hemorrhage / Severe RPGN)',
        category: 'PROCEDURE',
        requiredDepartmentId: 'picu',
        description: 'Rapidly clears circulating pathogenic anti-PR3 antibodies during life-threatening pulmonary hemorrhage and prepares ENT airway management for subglottic stenosis.',
        isRequired: true,
        stabilityDelta: 20,
      },
      {
        id: 'tx_gpa_tmpsmx',
        name: 'Trimethoprim-Sulfamethoxazole (TMP-SMX) Prophylaxis (PJP & Nasal S. aureus Relapse Reduction)',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'picu',
        description: 'Mandatory Pneumocystis jirovecii pneumonia prophylaxis during intense immunosuppression and reduces upper airway relapse rates.',
        isRequired: true,
        stabilityDelta: 10,
      },
      {
        id: 'tx_gpa_contra_steroid_only',
        name: 'Treat Severe Pulmonary-Renal GPA with Oral Prednisone Monotherapy Only',
        category: 'CONTRAINDICATED',
        description: 'Corticosteroid monotherapy without rituximab or cyclophosphamide fails to halt necrotizing pulmonary-renal vasculitis and carries >80% 1-year mortality.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 210.4: Severe GPA requires immediate combination glucocorticoids PLUS rituximab or cyclophosphamide; steroids alone result in rapid ESKD or fatal pulmonary hemorrhage.',
        stabilityDelta: -28,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Necrotizing granulomatous small-vessel vasculitis driven by anti-PR3 (c-ANCA) binding primed neutrophils, triggering respiratory burst, NETosis, endothelial necrosis, granulomatous upper/lower airway destruction, and pauci-immune crescentic GN.',
      diagnosticCriteria:
        'EULAR/PRINTO/PRES Childhood GPA Criteria (≥3 of 6): (1) Granulomatous inflammation on biopsy, (2) Upper airway involvement (bloody nasal discharge, crusts, saddle nose, sinusitis), (3) Laryngo-tracheo-bronchial stenosis (subglottic stenosis), (4) Pulmonary nodules/cavities/fixed infiltrates, (5) ANCA+ (PR3/c-ANCA), (6) Renal involvement (hematuria/RBC casts/pauci-immune crescentic GN).',
      clinicalPearls: [
        'Subglottic stenosis (presenting as stridor often misdiagnosed as asthma) is ~5 TIMES MORE COMMON in pediatric GPA than in adults!',
        'Renal biopsy shows PAUCI-IMMUNE crescentic glomerulonephritis with NORMAL serum C3/C4 (differentiating from linear IgG Goodpasture disease and full-house hypocomplementemic SLE).',
        'Rituximab + glucocorticoids is non-inferior to cyclophosphamide + glucocorticoids and avoids cyclophosphamide gonadal/infertility toxicity in adolescents.',
        'Always provide TMP-SMX prophylaxis for PJP during induction/maintenance immunosuppression.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 210.4 (pp. 1553–1557); SHARE Pediatric AAV Consensus',
      scoringSystem: 'EULAR/PRINTO/PRES Childhood GPA Criteria & PVAS',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Rare in children, peaking in adolescence (mean age 12–14 yr; F:M ≈ 2:1); strongest link with anti-PR3 (c-ANCA, ~80–90% of systemic GPA).',
      pathogenesisAndPathology:
        'Classic triad: necrotizing granulomatous inflammation of upper and lower respiratory tract, systemic small-vessel vasculitis, and pauci-immune necrotizing crescentic glomerulonephritis.',
      clinicalManifestations:
        'Recalcitrant bloody sinusitis, septal perforation, saddle-nose deformity, subglottic stenosis (stridor), cavitating lung nodules, diffuse alveolar hemorrhage, RPGN, episcleritis/orbital pseudotumor, and palpable purpura.',
      diagnosticWorkup:
        'c-ANCA/anti-PR3, p-ANCA/anti-MPO, anti-GBM, normal C3/C4, urinalysis with microscopy, creatinine, sinus & chest HRCT, airway laryngoscopy/CT, and renal biopsy (highest yield for confirming pauci-immune crescentic GN).',
      managementAndDosing:
        'Induction: IV methylprednisolone pulses + rituximab (375 mg/m² weekly × 4) OR IV cyclophosphamide + plasmapheresis for severe DAH/dialysis-requiring RPGN. Maintenance: rituximab, azathioprine, or methotrexate + TMP-SMX prophylaxis.',
      complicationsAndPrognosis:
        'Relapsing chronic condition (~50% relapse within 5 yr); early aggressive induction achieves remission in >80–90%, though subglottic stenosis often requires repeated intralesional steroid/balloon dilations.',
    },
  },

  // 15. Pediatric Behçet Disease with Panuveitis & Dural Sinus Thrombosis (Ch. 202)
  {
    id: 'case_pediatric_behcet',
    title: 'Pediatric Behçet Disease (Uveitis & Sinus Thrombosis)',
    icd10: 'M35.2',
    diagnosisName: 'Pediatric Behçet Disease with Panuveitis & Cerebral Venous Sinus Thrombosis',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'URGENT',
    difficulty: 'ATTENDING',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 202 — Behçet Disease',
      pages: 'pp. 1511–1513',
      author: 'Seza Özen & Yelda Bilginer',
      sectionId: 'RHEUM_VASCULITIS_KD',
    },
    patientProfile: {
      name: 'Imran Hossain',
      ageDisplay: '11 yr',
      age: 11,
      sex: 'M',
      weightKg: 34,
      heightCm: 142,
      chiefComplaint: 'Recurrent painful mouth and scrotal ulcers, acute painful blurred vision, and severe headache with double vision',
      arrivalMethod: 'Referral',
      triageNote:
        '11-year-old boy with 2 years of recurring painful oral aphthous ulcers (>6×/yr), healing scrotal ulcer scars, acute blurred red right eye with visible pus layer (hypopyon), and 5 days of severe throbbing headache with diplopia.',
    },
    vitals: { hr: 96, sbp: 112, dbp: 70, spo2: 99, rr: 18, temp: 37.8, gcs: 15 },
    deteriorationRate: 0.85,
    exams: {
      history_hpi: {
        finding:
          '2-year history of painful round oral ulcers every 1–2 months, two painful scrotal ulcers that left depressed scars, tender red nodules on shins, and 5 days of worsening headache, nausea, horizontal diplopia, and severe right eye visual blurring.',
        discoveredSymptoms: ['Recurrent painful oral aphthae (≥3/yr)', 'Scarring genital/scrotal ulcers', 'Headache + diplopia & acute vision loss'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Normal heart and breath sounds; no hemoptysis (must still evaluate for pulmonary artery aneurysms before any anticoagulation).',
        discoveredSymptoms: ['No current hemoptysis'],
        isAbnormal: false,
      },
      exam_abdomen: {
        finding: 'Soft, nontender; no ileocecal mass or bloody diarrhea.',
        discoveredSymptoms: ['No GI Behçet tenderness'],
        isAbnormal: false,
      },
      exam_neuro: {
        finding:
          'Bilateral optic disc papilledema and partial left cranial nerve VI (abducens) palsy causing horizontal diplopia (intracranial hypertension secondary to dural venous sinus thrombosis); intact limb strength.',
        discoveredSymptoms: ['Bilateral papilledema & CN VI palsy (CVST)'],
        isAbnormal: true,
      },
      exam_msk_vasc: {
        finding: 'Tender erythematous subcutaneous nodules over anterior shins (erythema nodosum) and mild nonerosive knee arthralgia.',
        discoveredSymptoms: ['Erythema nodosum on shins'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Three punched-out painful oral aphthae with yellowish necrotic base on inner lip/tongue; healed scrotal ulcer scar; visible white layering of inflammatory cells in the inferior right anterior chamber (HYPOPYON); sterile pustule formed 48 hr after prior IV needle prick (POSITIVE PATHERGY REACTION).',
        discoveredSymptoms: ['Painful oral aphthae & scrotal scar', 'Visible anterior-chamber hypopyon', 'Positive pathergy reaction'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'ct_mri_nuclear',
      'genetics_audiology_eye',
      'rheum_autoantibodies_hla',
      'rheum_inflammatory_markers',
    ],
    investigations: {
      ct_mri_nuclear: {
        summary: 'Brain MRI with MR Venography (MRV) confirms thrombosis of the superior sagittal and right transverse dural venous sinuses (classic vascular/neuro-Behçet in children); chest CTA shows NO pulmonary artery aneurysms.',
        isDiagnosticKey: true,
        imagingModality: 'MRI',
        imagingFindings: [
          'Brain MRV: Filling defect in superior sagittal and right transverse dural venous sinuses (cerebral venous sinus thrombosis) without parenchymal hemorrhage.',
          'Chest CTA: Patent pulmonary arteries with NO pulmonary artery aneurysms (essential screen prior to considering anticoagulation).',
        ],
      },
      genetics_audiology_eye: {
        summary: 'Urgent ophthalmology slit-lamp and dilated retinal exam reveals sight-threatening bilateral posterior/panuveitis with right anterior hypopyon and occlusive retinal vasculitis.',
        isDiagnosticKey: true,
        imagingModality: 'GENETICS',
        imagingFindings: [
          'Slit-lamp & Fundoscopy: Right anterior chamber hypopyon (1.5 mm), severe vitritis, and occlusive retinal periphlebitis (sight-threatening Behçet panuveitis).',
        ],
      },
      rheum_autoantibodies_hla: {
        summary: 'HLA-B51 POSITIVE (strongest genetic susceptibility factor in Behçet disease); ANA, ANCA, and antiphospholipid antibodies negative.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'HLA-B51', value: 'POSITIVE', unit: '', reference: 'Strong Behçet association', flag: 'HIGH' },
          { label: 'ANA / ANCA / aPL', value: 'All Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Elevated ESR (58 mm/hr) and CRP (44 mg/L) during active ocular/vascular flare.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ESR / CRP', value: '58 / 44', unit: 'mm/hr | mg/L', reference: '<15 / <5', flag: 'HIGH' },
        ],
      },
    },
    differentials: [
      { icd10: 'M35.2', name: 'Pediatric Behçet Disease (Panuveitis & CVST)', departmentId: 'nephrology' },
      { icd10: 'M32.19', name: 'Pediatric SLE with Antiphospholipid Syndrome', departmentId: 'nephrology' },
      { icd10: 'K50.9', name: 'Crohn Disease with Oral Ulcers & Uveitis', departmentId: 'nephrology' },
      { icd10: 'D89.8', name: 'PFAPA Syndrome (Periodic Fever, Aphthous Stomatitis)', departmentId: 'nephrology' },
    ],
    treatments: [
      {
        id: 'tx_behcet_steroid_anti_tnf',
        name: 'High-Dose IV Pulse Methylprednisolone + Anti-TNF Biologic (Infliximab/Adalimumab) & Azathioprine',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Sight-threatening retinal vasculitis/panuveitis AND inflammatory dural venous sinus thrombosis require aggressive systemic immunosuppression (steroids + azathioprine + anti-TNF) as primary therapy.',
        isRequired: true,
        stabilityDelta: 30,
      },
      {
        id: 'tx_behcet_colchicine_icp',
        name: 'Colchicine (for Mucocutaneous/Articular Disease) + Acetazolamide for Intracranial Hypertension',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Colchicine prevents recurrent oral/genital ulcers and erythema nodosum; acetazolamide protects optic nerves from papilledema during CVST resolution.',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_behcet_contra_anticoag_only',
        name: 'Treat Behçet Vascular Thrombosis with Anticoagulation Alone Without Immunosuppression (or Without Excluding Pulmonary Aneurysms)',
        category: 'CONTRAINDICATED',
        description: 'Thrombosis in Behçet disease is driven by intense vessel-wall inflammation (adherent thrombus)—immunosuppression is PRIMARY; blind anticoagulation without immunosuppression or when occult pulmonary artery aneurysms exist risks fatal massive hemoptysis!',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 202 & EULAR Behçet Guidelines: Immunosuppression (NOT anticoagulation alone) is the primary treatment of Behçet venous thrombosis; anticoagulation is strictly contraindicated if pulmonary artery aneurysms are present.',
        stabilityDelta: -25,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Variable-vessel vasculitis affecting BOTH arteries and veins of ALL sizes (small, medium, large), bridging autoinflammatory (neutrophil hyperreactivity/pathergy) and HLA-B51–linked immune pathways.',
      diagnosticCriteria:
        'PEDBD (Pediatric Behçet Disease 2016) Classification Criteria: ≥3 of 6 features: (1) Recurrent oral aphthosis (≥3 attacks/yr), (2) Genital ulceration (typically scarring), (3) Skin involvement (necrotic folliculitis, acneiform lesions, erythema nodosum), (4) Ocular involvement (anterior/posterior uveitis, retinal vasculitis), (5) Neurologic signs (CVST, parenchymal), (6) Vascular signs (venous/arterial thrombosis, arterial aneurysms).',
      clinicalPearls: [
        'Behçet disease is a VARIABLE-VESSEL vasculitis affecting veins AND arteries of all calibers (especially dural venous sinuses in children and pulmonary artery aneurysms in young males).',
        'In Behçet vascular thrombosis, IMMUNOSUPPRESSION (steroids + azathioprine/anti-TNF/cyclophosphamide) is the primary therapy; NEVER anticoagulate without ruling out pulmonary artery aneurysms (risk of fatal hemoptysis).',
        'Oral ulcers in Behçet are PAINFUL (unlike painless palatal ulcers in SLE), and genital ulcers heal with characteristic scarring.',
        'Severe posterior uveitis / retinal vasculitis is a medical emergency requiring high-dose steroids + anti-TNF (infliximab/adalimumab) to prevent blindness.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 202 (pp. 1511–1513); PEDBD & EULAR Behçet Guidelines',
      scoringSystem: 'PEDBD 2016 Pediatric Behçet Classification Criteria',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Highest prevalence along the historic "Silk Road" (Turkey, Middle East, East/South Asia); strongly linked to HLA-B51. Pediatric onset (<16 yr) occurs in 5–15% of cases.',
      pathogenesisAndPathology:
        'Neutrophilic perivascular/vasculitic inflammation with endothelial dysfunction, Th1/Th17 cytokine activation, and hyper-chemotaxis (manifesting clinically as the pathergy test).',
      clinicalManifestations:
        'Recurrent painful oral aphthae (>95%), scarring genital ulcers, erythema nodosum/pseudofolliculitis, anterior hypopyon or sight-threatening posterior retinal vasculitis, cerebral venous sinus thrombosis (most common pediatric neuro-Behçet), GI ileocecal ulcers, and pulmonary artery aneurysms.',
      diagnosticWorkup:
        'Clinical diagnosis (PEDBD ≥3/6 criteria); HLA-B51 supportive, pathergy test (20-gauge needle prick → sterile pustule at 48 hr), slit-lamp/retinal exam, brain MRI/MRV for headache, and chest CTA if pulmonary/vascular signs exist.',
      managementAndDosing:
        'Mucocutaneous/joint: topical steroids + colchicine (apremilast in refractory cases). Posterior uveitis/retinal vasculitis/CVST/arterial aneurysms: high-dose steroids + azathioprine/cyclophosphamide + anti-TNF (infliximab/adalimumab) or IFN-α.',
      complicationsAndPrognosis:
        'Major causes of morbidity/mortality are blindness from posterior retinal vasculitis, ruptured pulmonary artery aneurysms (leading cause of death), and CNS parenchymal disease.',
    },
  },

  // 16. SAVI — STING-Associated Vasculopathy with Onset in Infancy (Ch. 205)
  {
    id: 'case_savi_interferonopathy',
    title: 'SAVI (Type I Interferonopathy)',
    icd10: 'M31.8',
    diagnosisName: 'STING-Associated Vasculopathy with Onset in Infancy (SAVI)',
    primaryDepartment: 'genetics_subspec',
    initialDepartment: 'ped_ed',
    acuity: 'URGENT',
    difficulty: 'ATTENDING',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 205 — Autoinflammatory Diseases / Type I Interferonopathies (SAVI)',
      pages: 'pp. 1519–1526',
      author: 'Raphaela Goldbach-Mansky & Adriana Almeida de Jesus',
      sectionId: 'RHEUM_HYPERINFLAM_PAIN',
    },
    patientProfile: {
      name: 'Ayan Mahmud',
      ageDisplay: '2 yr 4 mo',
      age: 2.3,
      sex: 'M',
      weightKg: 9.8,
      heightCm: 82,
      chiefComplaint: 'Cold-worsened purple necrotic sores on cheeks, ears, nose, and fingertips with chronic tachypnea since infancy',
      arrivalMethod: 'Referral',
      triageNote:
        '2-year-old boy with failure to thrive, recurrent fevers since 4 months of age, violaceous eschar-forming vasculitic plaques on ears/nose/fingers, digital clubbing, persistent tachypnea/hypoxia, and false-positive c-ANCA previously treated unsuccessfully with steroids.',
    },
    vitals: { hr: 132, sbp: 90, dbp: 56, spo2: 91, rr: 44, temp: 38.2, gcs: 15 },
    deteriorationRate: 0.8,
    exams: {
      history_hpi: {
        finding:
          'Recurrent sterile fevers and purple cold-induced cheek/ear/finger lesions beginning at 4 months of age, worsening every winter into ulcerating eschars. Chronic rapid breathing and poor weight gain unresponsive to antibiotics, prednisolone, and methotrexate.',
        discoveredSymptoms: ['Infantile-onset recurrent fevers', 'Cold-triggered acral violaceous eschars', 'Steroid-refractory chronic tachypnea'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Marked tachypnea (RR 44), mild subcostal retractions, SpO2 91% on room air, and fine bilateral basal inspiratory crackles.',
        discoveredSymptoms: ['Hypoxemia & bibasilar crackles (early ILD)'],
        isAbnormal: true,
      },
      exam_abdomen: {
        finding: 'Mild hepatomegaly; severe failure to thrive (weight <3rd percentile).',
        discoveredSymptoms: ['Failure to thrive (<3rd percentile)'],
        isAbnormal: true,
      },
      exam_neuro: {
        finding: 'Alert and interactive; normal neurodevelopment (unlike Aicardi-Goutières syndrome which causes basal ganglia calcification & severe encephalopathy).',
        discoveredSymptoms: ['Preserved neurodevelopment'],
        isAbnormal: false,
      },
      exam_msk_vasc: {
        finding: 'Digital clubbing, nail dystrophy, and threatened ischemic necrosis of distal tips of right 2nd and 3rd fingers; mild polyarthralgia.',
        discoveredSymptoms: ['Digital clubbing & threatened acral gangrene'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Violaceous, indurated chilblain-like telangiectatic plaques with central dark necrotic eschars over the malar cheeks, nasal bridge/tip, ear helices, and fingertips (risk of nasal septal perforation and auto-amputation).',
        discoveredSymptoms: ['Necrotic violaceous acral/ear/nasal plaques'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'genetics_audiology_eye',
      'ct_mri_nuclear',
      'rheum_inflammatory_markers',
      'autoimmune_panel',
      'tissue_biopsy_pathology',
    ],
    investigations: {
      genetics_audiology_eye: {
        summary: 'Targeted Autoinflammatory Gene Panel identifies a heterozygous de novo GAIN-OF-FUNCTION pathogenic variant in STING1 (formerly TMEM173, p.Val155Met) with markedly elevated whole-blood 28-gene Type I Interferon (IFN) response signature — DIAGNOSTIC of SAVI!',
        isDiagnosticKey: true,
        imagingModality: 'GENETICS',
        imagingFindings: [
          'Molecular Genetics: Heterozygous pathogenic gain-of-function variant in STING1/TMEM173 (p.Val155Met).',
          'Blood Type I Interferon (IFN) Signature Score: 42.5 (normal <2.0) — constitutive cGAS-STING activation.',
        ],
      },
      ct_mri_nuclear: {
        summary: 'Chest HRCT reveals severe diffuse interstitial lung disease (ground-glass opacities, interlobular septal thickening, subpleural cysts, and hilar/paratracheal lymphadenopathy).',
        isDiagnosticKey: true,
        imagingModality: 'CTPA',
        imagingFindings: [
          'HRCT Chest: Diffuse ground-glass opacities, septal thickening, subpleural cystic remodeling, and mediastinal lymphadenopathy (classic SAVI-ILD).',
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Persistently elevated ESR (68 mm/hr), CRP (42 mg/L), and polyclonal hypergammaglobulinemia with mild T-cell lymphopenia.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ESR / CRP', value: '68 / 42', unit: 'mm/hr | mg/L', reference: '<15 / <5', flag: 'HIGH' },
          { label: 'Serum IgG', value: '1,920', unit: 'mg/dL', reference: '450–1,100', flag: 'HIGH' },
        ],
      },
      autoimmune_panel: {
        summary: 'Low-titer POSITIVE c-ANCA (PR3) and ANA (1:160) — classic pitfall in SAVI that frequently causes misdiagnosis as infantile GPA! Complement C3/C4 normal; urinalysis completely normal (no glomerulonephritis).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'c-ANCA (False Mimic)', value: 'Low-Positive (1:40)', unit: '', reference: 'Often falsely positive in SAVI', flag: 'HIGH' },
          { label: 'Urinalysis / Creatinine', value: 'Normal / 0.28', unit: 'mg/dL', reference: 'Normal (no GN)', flag: 'NORMAL' },
        ],
      },
      tissue_biopsy_pathology: {
        summary: 'Skin biopsy demonstrates dense neutrophilic small-vessel leukocytoclastic vasculitis with fibrinoid microthrombi and C3/IgM deposition.',
        imagingModality: 'BIOPSY',
        imagingFindings: [
          'Skin Biopsy: Capillaritis/small-vessel leukocytoclastic vasculitis with microvascular thrombosis.',
        ],
      },
    },
    differentials: [
      { icd10: 'M31.8', name: 'SAVI (STING-Associated Vasculopathy with Onset in Infancy)', departmentId: 'genetics_subspec' },
      { icd10: 'M31.31', name: 'Granulomatosis with Polyangiitis (GPA)', departmentId: 'nephrology' },
      { icd10: 'G31.8', name: 'Aicardi-Goutières Syndrome (Type I Interferonopathy)', departmentId: 'genetics_subspec' },
      { icd10: 'D89.9', name: 'CANDLE / PRAAS Proteasome Interferonopathy', departmentId: 'genetics_subspec' },
    ],
    treatments: [
      {
        id: 'tx_savi_jak_inhibitor',
        name: 'Targeted JAK1/2 Inhibitor Therapy (Baricitinib or Ruxolitinib) to Block Type I IFN Signaling',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'genetics_subspec',
        description: 'Directly inhibits IFNAR-downstream JAK1/STAT1 phosphorylation, markedly healing necrotic acral vasculopathy, halting tissue amputation, and stabilizing SAVI interstitial lung disease (monitor BK viruria/CBC).',
        isRequired: true,
        stabilityDelta: 30,
      },
      {
        id: 'tx_savi_pulm_wound',
        name: 'Supplemental Oxygen, Cold Avoidance, Meticulous Acral Wound Care & Infection Prophylaxis',
        category: 'STABILIZATION',
        requiredDepartmentId: 'genetics_subspec',
        description: 'Prevents cold-precipitated digital ischemia/secondary bacterial superinfection while JAK inhibitor therapy takes effect.',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_savi_contra_cyclo_gpa',
        name: 'Diagnose as GPA Based on Low-Titer c-ANCA & Treat Only with Steroids/Cyclophosphamide',
        category: 'CONTRAINDICATED',
        description: 'SAVI is notoriously refractory to corticosteroids, DMARDs, IL-1/TNF blockers, and cyclophosphamide; failing to start targeted JAK inhibition allows progressive fatal pulmonary fibrosis and ear/nasal/digital auto-amputation.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 205: SAVI is a monogenic Type I interferonopathy poorly responsive to steroids/DMARDs/cyclophosphamide; JAK1/2 inhibitors (baricitinib/ruxolitinib) are the targeted disease-modifying therapy.',
        stabilityDelta: -25,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Autosomal dominant (mostly de novo) gain-of-function mutations in STING1 (TMEM173) cause constitutive endoplasmic-reticulum-to-Golgi activation of TBK1/IRF3 and massive continuous Type I interferon (IFN-α/β) transcription, triggering microvascular endothelial apoptosis and fibrosing ILD.',
      diagnosticCriteria:
        'Infantile-onset systemic inflammation + cold-aggravated violaceous acral/facial necrotizing vasculopathy + early-onset interstitial lung disease + elevated Type I IFN gene signature + pathogenic STING1/TMEM173 gain-of-function variant.',
      clinicalPearls: [
        'SAVI frequently produces low-titer positive c-ANCA or RF/ANA—causing dangerous misdiagnosis as GPA or JIA; unlike GPA, SAVI begins in infancy, spares the kidneys, and fails conventional immunosuppression.',
        'Contrast the two classic autoinflammatory families: IL-1–mediated inflammasomopathies (FMF, CAPS, HIDS, TRAPS → respond to colchicine/IL-1 blockers) vs Type I Interferonopathies (SAVI, CANDLE/PRAAS, AGS → respond to JAK1/2 inhibitors like baricitinib/ruxolitinib).',
        'Progressive interstitial lung disease with pulmonary fibrosis is the leading cause of death in SAVI.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 205 (pp. 1519–1526); EULAR/ACR Interferonopathy Guidance',
      scoringSystem: 'Type I Interferon Signature & STING1 Molecular Diagnosis',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Ultra-rare autosomal dominant monogenic Type I interferonopathy caused by heterozygous gain-of-function variants in STING1 (formerly TMEM173), typically presenting within the first year of life.',
      pathogenesisAndPathology:
        'Constitutive STING activation drives unremitting Type I IFN production and JAK1/TYK2-STAT1/2 signaling in vascular endothelium and pulmonary parenchyma.',
      clinicalManifestations:
        'Infantile recurrent fevers, failure to thrive, violaceous cold-triggered chilblain/necrotic plaques of cheeks, nose, ears, and digits (leading to septal perforation or digital loss), polyarthritis, and progressive fibrosing interstitial lung disease.',
      diagnosticWorkup:
        'STING1/TMEM173 genetic sequencing, peripheral blood Type I IFN gene-expression signature, chest HRCT, PFTs/oximetry, and awareness that autoantibodies (c-ANCA, ANA, RF, aPL) may be falsely positive.',
      managementAndDosing:
        'Targeted JAK1/2 inhibitors (baricitinib, ruxolitinib, or tofacitinib) with viral/BK virus and hematologic monitoring; cold avoidance and wound/respiratory care.',
      complicationsAndPrognosis:
        'Untreated SAVI carries high mortality in childhood/adolescence from progressive pulmonary fibrosis and pulmonary hypertension; early JAK inhibition dramatically stabilizes skin and lung disease.',
    },
  },

  // 17. Secondary AA Amyloidosis Complicating Uncontrolled FMF (Ch. 206)
  {
    id: 'case_aa_amyloidosis',
    title: 'Secondary AA Amyloidosis (Uncontrolled FMF)',
    icd10: 'E85.3',
    diagnosisName: 'Secondary AA Amyloidosis Complicating Uncontrolled Familial Mediterranean Fever',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'URGENT',
    difficulty: 'ATTENDING',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 206 — Amyloidosis (and Ch. 205 FMF)',
      pages: 'pp. 1526–1529',
      author: 'Seza Özen & Yelda Bilginer',
      sectionId: 'RHEUM_HYPERINFLAM_PAIN',
    },
    patientProfile: {
      name: 'Yusuf Al-Mansur',
      ageDisplay: '12 yr',
      age: 12,
      sex: 'M',
      weightKg: 35,
      heightCm: 141,
      chiefComplaint: 'Progressive leg/periorbital swelling, foamy urine, and chronic diarrhea in a boy with recurrent fever & peritonitis attacks',
      arrivalMethod: 'Referral',
      triageNote:
        '12-year-old boy with 7 years of untreated 2-day febrile abdominal pain ("peritonitis") and unilateral ankle swelling attacks (nonadherent to colchicine) now presenting with severe anasarca, nephrotic-range proteinuria, and hepatosplenomegaly.',
    },
    vitals: { hr: 98, sbp: 124, dbp: 78, spo2: 98, rr: 20, temp: 37.2, gcs: 15 },
    deteriorationRate: 0.55,
    exams: {
      history_hpi: {
        finding:
          'Since age 5, had monthly 1–3 day self-limited attacks of high fever, severe rigid abdominal pain (had a normal appendectomy at age 8!), chest pleurisy, and painful ankle swelling. Stopped taking colchicine 3 years ago. Over past 4 months developed frothy urine, generalized edema, and chronic watery diarrhea.',
        discoveredSymptoms: ['Recurrent 1–3d febrile serositis attacks (FMF)', 'Colchicine nonadherence', 'Progressive nephrotic edema & malabsorptive diarrhea'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Mild bibasilar dullness (small pleural effusions); normal heart sounds without restrictive gallop.',
        discoveredSymptoms: ['Mild nephrotic pleural effusions'],
        isAbnormal: true,
      },
      exam_abdomen: {
        finding: 'Moderate ascites with shifting dullness; firm, rubbery hepatomegaly (4 cm) and splenomegaly (3 cm) — amyloid organ infiltration.',
        discoveredSymptoms: ['Ascites & firm hepatosplenomegaly'],
        isAbnormal: true,
      },
      exam_neuro: {
        finding: 'Alert and oriented; normal neurologic examination.',
        discoveredSymptoms: ['Normal neuro exam'],
        isAbnormal: false,
      },
      exam_msk_vasc: {
        finding: '3+ pitting pretibial and pedal edema; no acute joint synovitis today (history of erysipelas-like erythema on dorsum of foot during past attacks).',
        discoveredSymptoms: ['3+ pitting nephrotic edema'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding: 'Periorbital puffiness and mild pallor; growth below 10th percentile due to chronic unremitting systemic inflammation.',
        discoveredSymptoms: ['Periorbital edema & chronic growth delay'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'tissue_biopsy_pathology',
      'ua_microscopy',
      'renal_panel_electrolytes',
      'rheum_inflammatory_markers',
      'genetics_audiology_eye',
    ],
    investigations: {
      tissue_biopsy_pathology: {
        summary: 'Rectal / Renal Biopsy stained with CONGO RED demonstrates extracellular eosinophilic amyloid deposits exhibiting pathognomonic APPLE-GREEN BIREFRINGENCE under polarized light, strongly positive for Serum Amyloid A (AA) by immunohistochemistry!',
        isDiagnosticKey: true,
        imagingModality: 'BIOPSY',
        imagingFindings: [
          'Congo Red Stain (Polarized Light): Classic APPLE-GREEN BIREFRINGENCE in glomerular mesangium, capillary loops, and rectal submucosal arterioles.',
          'Immunohistochemistry: Strongly positive for AA amyloid (negative for AL light chains).',
          'Electron Microscopy: Rigid, non-branching 8–10 nm amyloid fibrils.',
        ],
      },
      ua_microscopy: {
        summary: 'Massive nephrotic-range proteinuria (spot uPr:uCr 6.4 mg/mg; 4+ dipstick protein) with bland sediment (no RBC casts).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Spot uPr:uCr Ratio', value: '6.4', unit: 'mg/mg', reference: '<0.2 (>2.0 nephrotic)', flag: 'CRITICAL' },
          { label: 'Urine Dipstick Protein', value: '4+', unit: '', reference: 'Negative', flag: 'CRITICAL' },
        ],
      },
      renal_panel_electrolytes: {
        summary: 'Severe hypoalbuminemia (1.9 g/dL), hypercholesterolemia (340 mg/dL), and rising serum creatinine (1.45 mg/dL, eGFR 40 mL/min/1.73 m²).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Serum Albumin', value: '1.9', unit: 'g/dL', reference: '3.5–5.0', flag: 'CRITICAL' },
          { label: 'Serum Creatinine', value: '1.45', unit: 'mg/dL', reference: '0.4–0.9', flag: 'CRITICAL' },
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Persistently elevated inter-attack Serum Amyloid A (SAA 185 mg/L), CRP (48 mg/L), and ESR (72 mm/hr) — sustained SAA elevation drives ongoing amyloid fibril deposition.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Serum Amyloid A (SAA)', value: '185', unit: 'mg/L', reference: '<10 (Goal <10)', flag: 'CRITICAL' },
          { label: 'CRP / ESR', value: '48 / 72', unit: 'mg/L | mm/hr', reference: '<5 / <15', flag: 'HIGH' },
        ],
      },
      genetics_audiology_eye: {
        summary: 'MEFV gene sequencing confirms HOMOZYGOUS p.Met694Val (M694V) pathogenic variant — the single highest-risk FMF genotype for developing secondary AA amyloidosis!',
        isDiagnosticKey: true,
        imagingModality: 'GENETICS',
        imagingFindings: [
          'MEFV Sequencing: Homozygous M694V (exon 10) pathogenic variant (highest amyloidosis risk in Familial Mediterranean Fever).',
        ],
      },
    },
    differentials: [
      { icd10: 'E85.3', name: 'Secondary AA Amyloidosis Complicating Uncontrolled FMF', departmentId: 'nephrology' },
      { icd10: 'N04.0', name: 'Idiopathic Minimal Change Nephrotic Syndrome', departmentId: 'nephrology' },
      { icd10: 'N04.1', name: 'Primary Focal Segmental Glomerulosclerosis (FSGS)', departmentId: 'nephrology' },
      { icd10: 'M32.14', name: 'Membranous Lupus Nephritis (WHO Class V)', departmentId: 'nephrology' },
    ],
    treatments: [
      {
        id: 'tx_aa_colchicine_il1',
        name: 'Strict Daily Colchicine (Max Tolerated Dose) + IL-1 Blockade (Canakinumab or Anakinra) to Normalize SAA',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Sustained suppression of Serum Amyloid A (SAA <10 mg/L) and CRP halts amyloid deposition and can even induce regression of proteinuria and preserve kidney function.',
        isRequired: true,
        stabilityDelta: 30,
      },
      {
        id: 'tx_aa_acei_nephrotic',
        name: 'Antiproteinuric ACE Inhibitor / ARB + Edema & Nutritional Support',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Reduces intraglomerular hyperfiltration and proteinuria while monitoring serum potassium and eGFR closely.',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_aa_contra_stop_colch',
        name: 'Stop Colchicine & Treat Only Fever Attacks Intermittently with Oral Prednisone/NSAIDs',
        category: 'CONTRAINDICATED',
        description: 'Intermittent symptom-only therapy allows persistent subclinical elevation of Serum Amyloid A, guaranteeing rapid progression to irreversible end-stage kidney disease and death; NSAIDs also worsen renal ischemia.',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 205 & 206: Continuous lifelong daily colchicine (± anti-IL-1 biologics in resistant/amyloid FMF) is mandatory to normalize SAA and prevent/halt fatal renal AA amyloidosis.',
        stabilityDelta: -25,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Chronic uncontrolled systemic inflammation (untreated FMF, sJIA, TRAPS, CAPS, IBD) causes persistent hepatic overproduction of acute-phase Serum Amyloid A (SAA), whose N-terminal cleavage fragments misfold into insoluble β-pleated sheets that infiltrate kidneys, GI tract, liver, and spleen.',
      diagnosticCriteria:
        'Tissue biopsy (renal, rectal submucosa, or abdominal fat pad) showing extracellular amorphous deposits with CONGO RED APPLE-GREEN BIREFRINGENCE under polarized light + immunohistochemistry confirming AA protein.',
      clinicalPearls: [
        'In children, essentially ALL systemic amyloidosis is SECONDARY (AA) amyloidosis (AL light-chain myeloma amyloidosis does not occur in children); FMF (especially MEFV M694V homozygotes) and sJIA are the top pediatric causes.',
        'Congo red staining showing APPLE-GREEN BIREFRINGENCE under polarized microscopy is pathognomonic.',
        'The single most important therapeutic target is COMPLETE normalization of Serum Amyloid A (SAA <10 mg/L) and CRP using lifelong colchicine + IL-1 blockade (anakinra/canakinumab) or anti-IL-6 (tocilizumab in sJIA).',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 205 & Ch. 206 (pp. 1519–1529)',
      scoringSystem: 'Congo Red Polarized Histopathology & Serial SAA Monitoring',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Secondary (reactive) AA amyloidosis complicates uncontrolled monogenic autoinflammatory disorders (FMF — especially M694V homozygotes, TRAPS, CAPS, HIDS), long-standing sJIA, and chronic infections/IBD.',
      pathogenesisAndPathology:
        'Proteolytic fragments of hepatic acute-phase SAA assemble into rigid 8–10 nm β-pleated fibrils resistant to proteolysis, staining positive with Congo red (apple-green birefringence under polarized light).',
      clinicalManifestations:
        'Insidious progression from asymptomatic proteinuria → overt nephrotic syndrome → progressive CKD/ESKD; GI infiltration causes malabsorption/diarrhea; hepatosplenomegaly and rarely thyroid/adrenal infiltration.',
      diagnosticWorkup:
        'Urinalysis & uPr:uCr, serum creatinine/albumin, serial SAA and CRP, rectal/fat-pad/renal biopsy with Congo red stain + AA immunohistochemistry, and genetic testing (MEFV, TNFRSF1A, NLRP3) if underlying autoinflammatory disease is undiagnosed.',
      managementAndDosing:
        'Control underlying inflammation completely (SAA <10 mg/L): lifelong daily colchicine (0.5–2 mg/day) + IL-1 inhibitors (canakinumab/anakinra) for FMF/inflammasomopathies (or tocilizumab for sJIA-AA), plus antiproteinuric ACEi/ARB.',
      complicationsAndPrognosis:
        'Without SAA suppression, >50% progress to ESKD within 5 years; maintaining SAA <10 mg/L halts progression, can reverse nephrotic proteinuria, and prevents graft recurrence after renal transplantation.',
    },
  },

  // 18. Pediatric Sarcoidosis (Pulmonary, Ocular & Hypercalcemic) (Ch. 209)
  {
    id: 'case_pediatric_sarcoidosis',
    title: 'Pediatric Sarcoidosis (Pulmonary, Ocular & Hypercalcemic)',
    icd10: 'D86.9',
    diagnosisName: 'Pediatric Systemic Sarcoidosis with Uveitis, Hilar Adenopathy & Hypercalcemia',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'URGENT',
    difficulty: 'RESIDENT',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 209 — Sarcoidosis',
      pages: 'pp. 1540–1544',
      author: 'C. Egla Rabinovich',
      sectionId: 'RHEUM_HYPERINFLAM_PAIN',
    },
    patientProfile: {
      name: 'Nusrat Tabassum',
      ageDisplay: '14 yr',
      age: 14,
      sex: 'F',
      weightKg: 45,
      heightCm: 155,
      chiefComplaint: 'Dry cough, low-grade fever, painful red eyes with blurred vision, polyuria, and bilateral hilar masses on chest X-ray',
      arrivalMethod: 'Referral',
      triageNote:
        '14-year-old girl with 2 months of fatigue, dry cough, weight loss, bilateral red photophobic eyes, polyuria/polydipsia, hypercalcemia (12.4 mg/dL), and symmetric bilateral hilar lymphadenopathy.',
    },
    vitals: { hr: 98, sbp: 114, dbp: 70, spo2: 97, rr: 22, temp: 37.9, gcs: 15 },
    deteriorationRate: 0.65,
    exams: {
      history_hpi: {
        finding:
          '2 months of malaise, 3.5 kg weight loss, persistent nonproductive cough, painful red eyes with light sensitivity, constipation, and marked thirst/polyuria. No TB household contacts.',
        discoveredSymptoms: ['Dry cough & constitutional weight loss', 'Painful red photophobic eyes', 'Polyuria/constipation (hypercalcemia)'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Lungs clear to auscultation despite radiographic hilar adenopathy; regular cardiac rhythm without heart block.',
        discoveredSymptoms: ['Clear lungs despite hilar adenopathy'],
        isAbnormal: false,
      },
      exam_abdomen: {
        finding: 'Firm palpable spleen tip (2 cm) and mobile nontender cervical/supraclavicular lymphadenopathy.',
        discoveredSymptoms: ['Splenomegaly & peripheral lymphadenopathy'],
        isAbnormal: true,
      },
      exam_neuro: {
        finding: 'Mildly fatigued; cranial nerves intact (no facial nerve palsy / Heerfordt syndrome).',
        discoveredSymptoms: ['Intact cranial nerves'],
        isAbnormal: false,
      },
      exam_msk_vasc: {
        finding: 'Mild bilateral ankle swelling with tender erythematous shin nodules (erythema nodosum).',
        discoveredSymptoms: ['Ankle periarthritis & erythema nodosum'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Bilateral ciliary flush with photophobia; discrete firm reddish-brown violaceous papules along an old knee scar ("scar sarcoidosis") and bilateral lacrimal gland fullness.',
        discoveredSymptoms: ['Granulomatous ocular injection', 'Violaceous papules in old scar ("scar sarcoidosis")'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'cxr_cardiac',
      'renal_panel_electrolytes',
      'rheum_inflammatory_markers',
      'tissue_biopsy_pathology',
      'urine_culture_stool',
    ],
    investigations: {
      cxr_cardiac: {
        summary: 'Chest Radiograph demonstrates classic SYMMETRIC BILATERAL HILAR AND RIGHT PARATRACHEAL LYMPHADENOPATHY ("1-2-3 sign" / Garland triad) with faint reticular parenchymal infiltrates; ECG normal sinus rhythm (mandatory screen for cardiac sarcoidosis AV block).',
        isDiagnosticKey: true,
        ecgPattern: 'NORMAL_SINUS',
        imagingModality: 'CXR',
        imagingFindings: [
          'CXR: Symmetric bilateral hilar and right paratracheal lymphadenopathy (Stage II sarcoidosis) without cavitation.',
          '12-Lead ECG: Normal PR/QRS intervals (rules out occult sarcoid conduction block).',
        ],
      },
      renal_panel_electrolytes: {
        summary: 'Symptomatic PTH-independent HYPERCALCEMIA (12.4 mg/dL) with suppressed intact PTH (6 pg/mL), hypercalciuria (urine Ca:Cr 0.58), and mild AKI (creatinine 1.18 mg/dL).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Serum Calcium', value: '12.4', unit: 'mg/dL', reference: '8.5–10.5', flag: 'CRITICAL' },
          { label: 'Intact PTH (Suppressed)', value: '6', unit: 'pg/mL', reference: '15–65', flag: 'LOW' },
          { label: 'Spot Urine Ca:Cr', value: '0.58', unit: 'mg/mg', reference: '<0.20', flag: 'CRITICAL' },
          { label: 'Serum Creatinine', value: '1.18', unit: 'mg/dL', reference: '0.4–0.9', flag: 'HIGH' },
        ],
      },
      rheum_inflammatory_markers: {
        summary: 'Markedly elevated 1,25-dihydroxyvitamin D (calcitriol 118 pg/mL — autonomous macrophage 1α-hydroxylase production!), elevated serum ACE (132 U/L), and elevated ESR (56 mm/hr).',
        isDiagnosticKey: true,
        metrics: [
          { label: '1,25-(OH)2 Vitamin D (Calcitriol)', value: '118', unit: 'pg/mL', reference: '20–75', flag: 'CRITICAL' },
          { label: 'Serum ACE Level', value: '132', unit: 'U/L', reference: '12–68 (higher in young children)', flag: 'HIGH' },
          { label: 'ESR', value: '56', unit: 'mm/hr', reference: '<20', flag: 'HIGH' },
        ],
      },
      tissue_biopsy_pathology: {
        summary: 'Excisional cervical lymph node biopsy confirms tightly formed NONCASEATING EPITHELIOID GRANULOMAS with multinucleated Langhans giant cells; AFB, fungal GMS/PAS stains, and lymphoma flow cytometry are ALL NEGATIVE.',
        isDiagnosticKey: true,
        imagingModality: 'BIOPSY',
        imagingFindings: [
          'Lymph Node Biopsy: Confluent noncaseating epithelioid granulomas with Langhans giant cells and Schaumann bodies.',
          'Ziehl-Neelsen (AFB), GMS fungal stains, and lymphoma immunophenotyping: NEGATIVE.',
        ],
      },
      urine_culture_stool: {
        summary: 'TB IGRA (QuantiFERON-TB Gold), tuberculin skin test, and sputum/biopsy AFB & fungal cultures are NEGATIVE (mandatory exclusion before diagnosing sarcoidosis and initiating steroids).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'TB IGRA / Biopsy AFB & Fungal Culture', value: 'Negative', unit: '', reference: 'Must exclude TB & fungi', flag: 'NORMAL' },
        ],
      },
      genetics_audiology_eye: {
        summary: 'Slit-lamp exam reveals bilateral GRANULOMATOUS anterior uveitis with "mutton-fat" keratic precipitates and Koeppe iris nodules.',
        imagingModality: 'GENETICS',
        imagingFindings: [
          'Slit-lamp Exam: Bilateral granulomatous anterior uveitis with mutton-fat keratic precipitates and Koeppe iris nodules.',
        ],
      },
    },
    differentials: [
      { icd10: 'D86.9', name: 'Pediatric Systemic Sarcoidosis', departmentId: 'nephrology' },
      { icd10: 'A15.4', name: 'Intrathoracic Tuberculosis (Caseating Lymphadenitis)', departmentId: 'nephrology' },
      { icd10: 'C81.9', name: 'Hodgkin / Non-Hodgkin Lymphoma', departmentId: 'nephrology' },
      { icd10: 'M08.9', name: 'Early-Onset Sarcoidosis / Blau Syndrome (NOD2 Mutation)', departmentId: 'genetics_subspec' },
    ],
    treatments: [
      {
        id: 'tx_sarc_prednisone',
        name: 'Systemic Corticosteroids (Oral Prednisone 1–2 mg/kg/d) After Excluding TB & Lymphoma + IV Hydration',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Rapidly suppresses granulomatous inflammation and macrophage 1α-hydroxylase (promptly normalizing hypercalcemia and uveitis); IV isotonic saline accelerates urinary calcium clearance.',
        isRequired: true,
        stabilityDelta: 25,
      },
      {
        id: 'tx_sarc_ophtho_mtx',
        name: 'Topical Ocular Steroids + Steroid-Sparing Methotrexate (or Anti-TNF Infliximab/Adalimumab) for Refractory Disease',
        category: 'PHARMACOTHERAPY',
        requiredDepartmentId: 'nephrology',
        description: 'Preserves vision in granulomatous uveitis and minimizes long-term steroid toxicity; low-calcium/sun-smart precautions during active hypercalcemia.',
        isRequired: true,
        stabilityDelta: 15,
      },
      {
        id: 'tx_sarc_contra_vitd_prebiopsy',
        name: 'Start High-Dose Vitamin D / Calcium Supplements & Give Empiric Steroids Before Ruling Out TB/Lymphoma',
        category: 'CONTRAINDICATED',
        description: 'Vitamin D supplementation fuels autonomous granuloma 1α-hydroxylase and precipitates lethal hypercalcemic crisis/nephrocalcinosis; empiric steroids before biopsy/TB exclusion can cause disseminated TB or mask lymphoma!',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 209: Always exclude tuberculosis and lymphoma histologically before starting steroids, and avoid vitamin D/calcium excess in hypercalcemic sarcoidosis.',
        stabilityDelta: -25,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Multisystem Th1-mediated immune response forming tightly packed noncaseating epithelioid granulomas; activated granuloma macrophages autonomously express 1α-hydroxylase (CYP27B1), converting 25-OH-D into excess 1,25-(OH)2-D (calcitriol) independent of PTH → hypercalcemia & hypercalciuria.',
      diagnosticCriteria:
        'Diagnosis of exclusion requiring: (1) Compatible clinicoradiologic presentation, (2) Histologic demonstration of NONCASEATING epithelioid granulomas, and (3) Exclusion of infectious granulomas (TB, fungi, berylliosis) and malignancy (lymphoma).',
      clinicalPearls: [
        'Pediatric sarcoidosis has TWO distinct phenotypes: (1) Older children/adolescents (adult-like: bilateral hilar adenopathy, pulmonary/ocular/hypercalcemic disease) vs (2) Early-onset sarcoidosis / Blau syndrome (<4 yr, NOD2 gain-of-function mutation: classic triad of boggy arthritis, granulomatous uveitis, and icthyosiform rash WITHOUT hilar adenopathy!).',
        'Hypercalcemia/hypercalciuria in sarcoidosis is driven by autonomous macrophage 1α-hydroxylase producing excess 1,25-(OH)2-D with SUPPRESSED PTH—do NOT give vitamin D supplements during active hypercalcemia.',
        'Serum ACE is physiologically HIGHER in healthy young children than adults, so an elevated ACE alone is NEVER diagnostic without histology and TB exclusion.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 209 (pp. 1540–1544)',
      scoringSystem: 'Scadding Chest Radiograph Staging & Histologic Noncaseating Granuloma Criteria',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Rare in children; older children/adolescents (10–15 yr) present with adult-like pulmonary/hilar disease, whereas children <4 years with triad of rash, uveitis, and boggy arthritis usually have sporadic or autosomal dominant NOD2 gain-of-function Blau syndrome.',
      pathogenesisAndPathology:
        'CD4+ Th1 cells (IFN-γ, IL-2) and macrophages form compact noncaseating epithelioid granulomas with Langhans giant cells, producing ACE and autonomous 1α-hydroxylase (calcitriol).',
      clinicalManifestations:
        'Bilateral hilar lymphadenopathy (>90% of adolescent cases), dry cough, granulomatous uveitis ("mutton-fat" keratic precipitates), erythema nodosum/scar sarcoidosis, hepatosplenomegaly, parotid/lacrimal swelling, hypercalcemia/nephrocalcinosis, and rare neuro/cardiac sarcoidosis.',
      diagnosticWorkup:
        'CXR/HRCT, biopsy of accessible tissue (lymph node, skin, conjunctiva) showing noncaseating granulomas with negative AFB/fungal stains, TB IGRA, serum calcium/PTH/1,25-(OH)2-D, urine Ca:Cr, slit-lamp exam, PFTs, and baseline ECG.',
      managementAndDosing:
        'Oral prednisone 1–2 mg/kg/day (tapered over months) after excluding TB/lymphoma; add methotrexate, azathioprine, MMF, or TNF inhibitors (infliximab/adalimumab) for steroid-dependent, ocular, CNS, or Blau syndrome disease.',
      complicationsAndPrognosis:
        'Most adolescents achieve remission or stabilization, though chronic pulmonary fibrosis, vision loss from uveitis, nephrocalcinosis/CKD, and cardiac conduction block require vigilant long-term follow-up.',
    },
  },

  // 19. Complex Regional Pain Syndrome (CRPS Type 1) / Amplified Musculoskeletal Pain (Ch. 211)
  {
    id: 'case_crps_amplified_pain',
    title: 'CRPS Type 1 / Amplified Musculoskeletal Pain',
    icd10: 'G90.50',
    diagnosisName: 'Complex Regional Pain Syndrome Type 1 (Amplified Musculoskeletal Pain Syndrome)',
    primaryDepartment: 'nephrology',
    initialDepartment: 'ped_ed',
    acuity: 'STABLE',
    difficulty: 'RESIDENT',
    nelsonRef: {
      bookTitle: 'Nelson Textbook of Pediatrics, 22nd Ed.',
      part: 'Part XIV: Rheumatic Diseases of Childhood',
      chapter: 'Ch. 211.4 — Amplified Musculoskeletal Pain & CRPS',
      pages: 'pp. 1561–1566',
      author: 'David D. Sherry & Sabrina Gmuca',
      sectionId: 'RHEUM_HYPERINFLAM_PAIN',
    },
    patientProfile: {
      name: 'Raisa Chowdhury',
      ageDisplay: '13 yr',
      age: 13,
      sex: 'F',
      weightKg: 46,
      heightCm: 156,
      chiefComplaint: 'Severe burning left foot pain, extreme pain to bedsheet touch, purple-cold foot, and crutches for 8 weeks after minor ankle twist',
      arrivalMethod: 'Walk-In',
      triageNote:
        '13-year-old high-achieving dancer using crutches for 8 weeks after a minor grade-1 ankle sprain; reports 10/10 burning pain even from socks or light air movement, bluish cold mottled left foot, and normal X-rays.',
    },
    vitals: { hr: 84, sbp: 108, dbp: 66, spo2: 99, rr: 16, temp: 36.9, gcs: 15 },
    deteriorationRate: 0.2,
    exams: {
      history_hpi: {
        finding:
          '8 weeks ago sustained a minor left ankle twist during dance rehearsal; initial radiograph showed no fracture. Kept in a walking boot and on crutches for 6 weeks, after which pain paradoxically spiraled to 10/10 constant burning pain disproportionate to the injury, with total inability to bear weight or tolerate a bedsheet touching the foot.',
        discoveredSymptoms: ['Disproportionate burning pain after minor sprain', 'Severe allodynia to socks/bedsheets', 'Worsened dramatically during immobilization'],
        isAbnormal: true,
      },
      exam_cardiopulm: {
        finding: 'Normal heart and breath sounds; relaxed when distracted.',
        discoveredSymptoms: ['Normal cardiopulmonary exam'],
        isAbnormal: false,
      },
      exam_abdomen: {
        finding: 'Soft, nontender; no organomegaly.',
        discoveredSymptoms: ['Normal abdominal exam'],
        isAbnormal: false,
      },
      exam_neuro: {
        finding:
          'Extreme mechanical ALLODYNIA (light cotton-wisp touch triggers severe withdrawal) and hyperalgesia in a non-dermatomal "stocking" distribution over the left foot/ankle; distal pulses 2+ symmetric; motor exam guarded due to pain (no true nerve-root deficit).',
        discoveredSymptoms: ['Severe mechanical allodynia (non-dermatomal)', 'Intact distal pulses & reflexes'],
        isAbnormal: true,
      },
      exam_msk_vasc: {
        finding:
          'Left foot is visibly mottled violaceous-blue, mildly edematous, noticeably COOLER by 2.4°C than the right foot, with mild hyperhidrosis (sweaty sole) and shiny skin; NO true warm fluctuant joint effusion.',
        discoveredSymptoms: ['Vasomotor asymmetry (mottled & 2.4°C cooler)', 'Sudomotor sweating & mild edema', 'No true inflammatory joint effusion'],
        isAbnormal: true,
      },
      exam_special_signs: {
        finding:
          'Child exhibits classic "la belle indifférence" / calm smiling affect while reporting 10/10 pain; high-achieving perfectionist student missing 5 weeks of school. Fulfills Budapest Clinical Criteria for CRPS Type 1.',
        discoveredSymptoms: ['Fulfills Budapest CRPS criteria', 'Marked functional school disability'],
        isAbnormal: true,
      },
    },
    keyInvestigations: [
      'rheum_inflammatory_markers',
      'cbc_smear_coombs',
      'echo_angiography_msk',
      'rheum_autoantibodies_hla',
    ],
    investigations: {
      rheum_inflammatory_markers: {
        summary: 'COMPLETELY NORMAL ESR (6 mm/hr), CRP (<1.0 mg/L), CK, and LDH — strongly excludes inflammatory arthritis, osteomyelitis, and occult malignancy.',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ESR', value: '6', unit: 'mm/hr', reference: '<20', flag: 'NORMAL' },
          { label: 'CRP', value: '<1.0', unit: 'mg/L', reference: '<5.0', flag: 'NORMAL' },
          { label: 'CK / LDH', value: '74 / 182', unit: 'U/L', reference: 'Normal', flag: 'NORMAL' },
        ],
      },
      cbc_smear_coombs: {
        summary: 'Completely normal CBC and peripheral blood smear (excludes hematologic malignancy / osteomyelitis).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'Hemoglobin / WBC / Plt', value: '13.1 / 6.8k / 275k', unit: '', reference: 'Normal', flag: 'NORMAL' },
        ],
      },
      echo_angiography_msk: {
        summary: 'Left ankle/foot MRI shows NO fracture, NO osteomyelitis, NO synovitis, and NO bone tumor — only mild patchy disuse osteopenia from 6 weeks of non-weight-bearing immobilization.',
        isDiagnosticKey: true,
        imagingModality: 'MRI',
        imagingFindings: [
          'MRI Left Foot/Ankle: Intact bones, ligaments, and joint spaces; no synovitis, fracture, or infection.',
          'Mild patchy disuse osteopenia from prolonged immobilization.',
        ],
      },
      rheum_autoantibodies_hla: {
        summary: 'ANA, RF, and HLA-B27 all negative (no systemic autoimmune connective tissue disease).',
        isDiagnosticKey: true,
        metrics: [
          { label: 'ANA / RF / HLA-B27', value: 'All Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      },
    },
    differentials: [
      { icd10: 'G90.50', name: 'Complex Regional Pain Syndrome Type 1 (CRPS / AMPS)', departmentId: 'nephrology' },
      { icd10: 'M08.1', name: 'Enthesitis-Related Arthritis (Tarsitis)', departmentId: 'nephrology' },
      { icd10: 'M86.9', name: 'Subacute Osteomyelitis / Stress Fracture', departmentId: 'ped_ed' },
      { icd10: 'I73.0', name: 'Peripheral Arterial Occlusion / Vasculitis', departmentId: 'nephrology' },
    ],
    treatments: [
      {
        id: 'tx_crps_intensive_pt',
        name: 'Intensive Daily Physical & Occupational Therapy (Desensitization + Progressive Functional Weight-Bearing)',
        category: 'PROCEDURE',
        requiredDepartmentId: 'nephrology',
        description: 'THE cornerstone curative therapy in pediatric CRPS (>85–90% full functional recovery): immediate weaning off crutches/boot, tactile desensitization, aerobic reconditioning, and restoring function BEFORE pain disappears.',
        isRequired: true,
        stabilityDelta: 30,
      },
      {
        id: 'tx_crps_cbt_reassure',
        name: 'Cognitive Behavioral Therapy (CBT), Pain-Neuroscience Education & Immediate Return to School',
        category: 'STABILIZATION',
        requiredDepartmentId: 'nephrology',
        description: 'Validates that the pain is 100% real (amplified autonomic/CNS pain reflex, NOT malingering), teaches coping/biofeedback, and restores normal daily routine.',
        isRequired: true,
        stabilityDelta: 20,
      },
      {
        id: 'tx_crps_contra_opioids_cast',
        name: 'Prescribe Opioid Analgesics (Oxycodone/Tramadol) & Immobilize Foot in a Cast/Wheelchair Until Pain-Free',
        category: 'CONTRAINDICATED',
        description: 'Opioids are completely ineffective for central pain amplification (causing opioid-induced hyperalgesia & addiction), and immobilization/casting/crutches severely WORSEN autonomic sensitization, osteopenia, and permanent disability!',
        isRequired: false,
        isContraindicated: true,
        contraindicationReason: 'Nelson Ch. 211.4: NEVER prescribe opioids and NEVER immobilize (cast/boot/crutches/wheelchair) a child with CRPS/AMPS — intensive weight-bearing PT + CBT is the only curative therapy.',
        stabilityDelta: -28,
      },
    ],
    academicDebrief: {
      pathophysiology:
        'Abnormal sympathetic/autonomic efferent–afferent reflex arc and central nervous system pain sensitization ("volume knob turned up to 10") triggered by minor trauma, stress, or immobilization—resulting in severe neuropathic pain, allodynia, and vasomotor vasoconstriction.',
      diagnosticCriteria:
        'Budapest Clinical Criteria for CRPS: Continuing pain disproportionate to inciting event + ≥1 symptom in 3 of 4 categories AND ≥1 sign in ≥2 categories: (1) Sensory (allodynia/hyperalgesia), (2) Vasomotor (temperature >1°C asymmetry/color mottling), (3) Sudomotor/edema (sweating/swelling), (4) Motor/trophic (decreased ROM/weakness/shiny skin), with no better diagnosis.',
      clinicalPearls: [
        'Pediatric CRPS predominantly affects adolescent girls (F:M ≈ 4–5:1, peak 11–14 yr), involves the LOWER extremity (foot/ankle) 5× more often than the upper extremity, and has a MUCH better prognosis than adult CRPS when treated with intensive PT.',
        'Function returns FIRST and pain resolves SECOND — never wait for pain to vanish before beginning weight-bearing physical therapy.',
        'Opioids, prolonged casting/boots, crutches, and invasive nerve blocks/sympathectomy are CONTRAINDICATED in pediatric CRPS.',
        'Always reassure the family that the pain is completely real (abnormal neurovascular reflex) while stopping unnecessary repetitive imaging and lab testing once organic disease is excluded.',
      ],
      guidelineReference: 'Nelson Textbook of Pediatrics, 22nd Ed., Ch. 211.4 (pp. 1561–1566); Budapest CRPS Criteria',
      scoringSystem: 'Budapest Clinical Criteria for CRPS',
    },
    textbookMonograph: {
      epidemiologyAndEtiology:
        'Common pediatric rheumatology referral; affects adolescent girls predominantly (80%, mean age 12–13 yr), typically triggered by minor musculoskeletal trauma (sprain) and perpetuated by immobilization and psychosocial stress.',
      pathogenesisAndPathology:
        'Peripheral and central sensitization with abnormal coupling between sympathetic efferent fibers and nociceptive afferents causing intense burning pain, allodynia, and localized autonomic vasoconstriction/edema.',
      clinicalManifestations:
        'Disproportionate burning pain (usually foot/ankle), severe mechanical allodynia (intolerance of socks/bedsheets), cool cyanotic/mottled skin (>1°C cooler), sweating/edema, guarded immobility, and school absenteeism.',
      diagnosticWorkup:
        'Clinical diagnosis (Budapest criteria) after focused exclusion of fracture, osteomyelitis, JIA, and malignancy via normal CBC, ESR, CRP, and targeted radiograph/MRI. Avoid endless repeat testing once confirmed.',
      managementAndDosing:
        'Intensive multidisciplinary physical & occupational therapy (desensitization, progressive weight-bearing, aerobic exercise, discarding crutches/boots) + cognitive behavioral therapy (CBT) + normal school return. Avoid opioids, immobilization, and unnecessary surgeries/nerve blocks.',
      complicationsAndPrognosis:
        'Excellent prognosis in children (>85–90% achieve complete functional recovery with intensive PT + CBT), though relapses can occur during subsequent minor injuries or stress if coping/exercise habits lapse.',
    },
  },
];
