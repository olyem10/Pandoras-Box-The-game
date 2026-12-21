import { SbaQuestion } from '../types/clinical';

/**
 * Nelson Textbook of Pediatrics (22nd Ed.) — Part XIV: Rheumatic Diseases of Childhood
 * Chapters 202, 205–211 (MAS, Kawasaki, Vasculitides, Interferonopathies, Amyloidosis, Sarcoidosis & CRPS)
 * Fellowship & Pediatric Board-Standard 5-Option Single Best Answer (SBA) Bank
 */
export const SBA_QUESTIONS_RHEUM_2: SbaQuestion[] = [
  // =========================================================================
  // 10. Macrophage Activation Syndrome (MAS / Secondary HLH) (Ch. 207)
  // =========================================================================
  {
    id: 'sba_mas_1',
    caseId: 'case_mas_sjia',
    topicTag: 'MAS in sJIA · Paradoxical Falling ESR (Ch. 207)',
    difficulty: 'FELLOWSHIP',
    stem: 'A 5-year-old boy hospitalized for systemic JIA transitions from intermittent quotidian fevers to unremitting fever (39.9°C), confusion, and hepatosplenomegaly. Over 48 hours, his CRP rises from 110 to 215 mg/L and serum ferritin surges from 900 to 16,400 ng/mL, YET his ESR paradoxically DROPS from 96 mm/hr to 14 mm/hr. What explains this sudden drop in ESR?',
    options: [
      'Consumptive coagulopathy with hypofibrinogenemia reducing rouleaux formation despite worsening hyperinflammation.',
      'Rapid spontaneous remission of systemic JIA.',
      'Laboratory interference from high-dose naproxen therapy.',
      'Severe reactive thrombocytosis accelerating red cell sedimentation.',
      'Dilutional hypergammaglobulinemia from IV hydration.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: A sharply falling ESR in the face of rising CRP, surging ferritin, and clinical deterioration is a pathognomonic red flag for Macrophage Activation Syndrome (MAS). Erythrocyte rouleaux formation depends heavily on plasma fibrinogen; in MAS, consumptive coagulopathy and hepatic dysfunction deplete fibrinogen, causing the ESR to plummet paradoxically.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 207 (Macrophage Activation Syndrome — Laboratory Hallmarks)',
  },
  {
    id: 'sba_mas_2',
    caseId: 'case_mas_sjia',
    topicTag: 'MAS · 2016 EULAR/ACR/PRINTO Classification Criteria (Ch. 207)',
    difficulty: 'FELLOWSHIP',
    stem: 'According to the 2016 EULAR/ACR/PRINTO classification criteria for MAS complicating systemic JIA, a febrile patient with known or suspected sJIA meets criteria when serum ferritin is >684 ng/mL PLUS at least TWO of which exact laboratory thresholds?',
    options: [
      'Platelets ≤50,000/µL, AST >200 U/L, triglycerides >500 mg/dL, fibrinogen ≤100 mg/dL.',
      'WBC <2,000/µL, hemoglobin <7.0 g/dL, LDH >1,500 U/L, C3 <40 mg/dL.',
      'Platelets ≤181,000/µL, AST >48 U/L, triglycerides >156 mg/dL, fibrinogen ≤360 mg/dL.',
      'Platelets >600,000/µL, ESR >100 mm/hr, CRP >150 mg/L, ANA ≥1:640.',
      'Serum creatinine >2.5 mg/dL, bilirubin >5 mg/dL, INR >2.5, D-dimer >10,000 ng/mL.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Because untreated sJIA normally features marked thrombocytosis (>500k) and hyperfibrinogenemia (>600 mg/dL), waiting for overt cytopenias (as in traditional HLH-2004 criteria) delays life-saving therapy. The 2016 Ravelli/EULAR/ACR/PRINTO sJIA-MAS criteria require fever + ferritin >684 ng/mL plus ≥2 of: platelets ≤181,000/µL, AST >48 U/L, triglycerides >156 mg/dL, or fibrinogen ≤360 mg/dL.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 207 (2016 Classification Criteria for MAS in sJIA)',
  },
  {
    id: 'sba_mas_3',
    caseId: 'case_mas_sjia',
    topicTag: 'MAS · Bone Marrow Biopsy & Emergent Therapy (Ch. 207)',
    difficulty: 'BOARD_HARD',
    stem: 'In a critically ill child with sJIA meeting clinical and laboratory criteria for MAS (ferritin 18,000 ng/mL, falling platelets, transaminitis, coagulopathy), what is the correct rule regarding bone marrow hemophagocytosis and immediate management?',
    options: [
      'Withhold corticosteroids until bone marrow aspirate proves macrophage hemophagocytosis.',
      'Oral NSAIDs and sulfasalazine should be started first to avoid masking infection.',
      'Single-agent oral methotrexate is first-line therapy for acute MAS.',
      'Etoposide monotherapy is preferred over corticosteroids in all sJIA-MAS cases.',
      'Bone marrow hemophagocytosis may be absent early in up to 40% of MAS cases; NEVER delay emergent high-dose IV pulse methylprednisolone (30 mg/kg/day) plus cyclosporine A and/or high-dose anakinra.',
    ],
    correctIndex: 4,
    explanation:
      'Option E is correct: Macrophage hemophagocytosis on bone marrow aspirate is supportive (and helps exclude leukemia) but is neither completely sensitive early in the course nor required to initiate treatment. Immediate IV pulse methylprednisolone (30 mg/kg/day × 3–5 days, max 1 g) combined with cyclosporine A and/or high-dose IL-1 blockade (anakinra; or emapalumab/etoposide in refractory cases) dramatically lowers mortality.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 207 (MAS — Diagnosis & Emergency Management)',
  },

  // =========================================================================
  // 11. Kawasaki Disease (Ch. 208)
  // =========================================================================
  {
    id: 'sba_kd_1',
    caseId: 'case_kawasaki_disease',
    topicTag: 'Kawasaki Disease · IVIG & Primary Adjunctive Steroids (Ch. 208)',
    difficulty: 'BOARD_HARD',
    stem: 'A 5-month-old infant presents on Day 6 of high fever with bilateral nonexudative conjunctival injection, strawberry tongue, swollen red hands/feet, polymorphous rash, and baseline echocardiography showing a left anterior descending coronary artery Z-score of +2.9. Which initial regimen BEST minimizes coronary artery aneurysm progression?',
    options: [
      'Oral aspirin monotherapy and repeat echocardiogram in 2 weeks.',
      'Single infusion of IVIG 2 g/kg over 10–12 hours PLUS aspirin PLUS primary adjunctive systemic corticosteroid therapy (high-risk infant <6 months with baseline Z-score ≥2.5).',
      'Delay IVIG until Day 12 of fever to avoid impairing endogenous antibody production.',
      'Oral cephalexin and ibuprofen until blood cultures finalize.',
      'Low-dose IVIG 400 mg/kg once without antiplatelet therapy.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: High-dose IVIG (2 g/kg as a single infusion) given within the first 10 days of illness reduces coronary artery aneurysm (CAA) rates from 20–25% down to <4–5%. Moreover, per AHA/Nelson guidelines, high-risk Kawasaki patients—specifically infants <6 months of age or those with baseline coronary artery Z-score ≥2.5—benefit from primary adjunctive systemic corticosteroids (or infliximab) alongside IVIG + aspirin.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 208 (Kawasaki Disease — Treatment & High-Risk Intensification)',
  },
  {
    id: 'sba_kd_2',
    caseId: 'case_kawasaki_disease',
    topicTag: 'Kawasaki Disease · Ibuprofen Interaction & Live Vaccines (Ch. 208)',
    difficulty: 'FELLOWSHIP',
    stem: 'A 2-year-old boy is being discharged home on low-dose aspirin (3–5 mg/kg/day) after receiving IVIG 2 g/kg for Kawasaki disease with mild coronary ectasia. Which TWO discharge instructions are essential to prevent thrombosis and vaccine failure?',
    options: [
      'Give ibuprofen for fever instead of acetaminophen, and administer routine MMR/varicella vaccines next week.',
      'Stop aspirin immediately once fever resolves for 24 hours, and avoid inactivated vaccines for 1 year.',
      'Switch aspirin to high-dose naproxen for 6 months and give live intranasal influenza vaccine.',
      'AVOID ibuprofen (which competitively antagonizes aspirin’s irreversible COX-1 antiplatelet effect), defer live viral vaccines (MMR, varicella) for 11 months after high-dose IVIG, and give inactivated influenza vaccine (due to Reye syndrome risk with aspirin + influenza/varicella).',
      'Administer live varicella vaccine immediately so the child can safely stay on aspirin.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: Ibuprofen binds reversibly to platelet COX-1 and blocks aspirin’s irreversible acetylation, undermining antiplatelet protection in children with coronary ectasia/aneurysms. High-dose IVIG contains passive antibodies that neutralize live measles and varicella vaccines, so MMR and varicella vaccines must be deferred for 11 months post-IVIG. Annual inactivated (NOT live) influenza vaccination is strongly recommended for children on chronic aspirin to reduce Reye syndrome risk.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 208 (Kawasaki Disease — Discharge Counseling & Vaccines)',
  },
  {
    id: 'sba_kd_3',
    caseId: 'case_kawasaki_disease',
    topicTag: 'Kawasaki Disease · BCG Scar & Giant Aneurysm Anticoagulation (Ch. 208)',
    difficulty: 'FELLOWSHIP',
    stem: 'Which additional clinical clue strongly supports incomplete Kawasaki disease in vaccinated infants, and what antithrombotic strategy is required if echocardiography reveals a GIANT coronary artery aneurysm (internal diameter ≥8 mm or Z-score ≥10)?',
    options: [
      'Erythema and induration at a prior BCG vaccination site; giant coronary aneurysms (Z-score ≥10 or ≥8 mm) require systemic anticoagulation (warfarin or LMWH) IN ADDITION to low-dose aspirin.',
      'Exudative tonsillitis; low-dose aspirin monotherapy is sufficient for giant aneurysms.',
      'Generalized vesicular rash; clopidogrel monotherapy without anticoagulation.',
      'Splenomegaly with atypical lymphocytosis; discontinue all antiplatelet agents to prevent aneurysm rupture.',
      'Painful cervical fluctuation; IV heparin for 48 hours followed by no long-term therapy.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: Reactivation (erythema, crusting, or induration) of a previous BCG immunization scar is a highly specific clinical clue to Kawasaki disease in young children (especially helpful in incomplete KD). Giant coronary aneurysms (Z-score ≥10 or absolute diameter ≥8 mm) carry a very high risk of coronary thrombosis and myocardial infarction, mandating dual therapy with low-dose aspirin PLUS systemic anticoagulation (warfarin targeting INR 2.0–3.0 or low-molecular-weight heparin).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 208 (Kawasaki Disease — Incomplete KD & Giant Aneurysms)',
  },

  // =========================================================================
  // 12. Pediatric Takayasu Arteritis (Ch. 210.2)
  // =========================================================================
  {
    id: 'sba_takayasu_1',
    caseId: 'case_takayasu_arteritis',
    topicTag: 'Takayasu Arteritis · Pediatric Presentation & BP Discrepancy (Ch. 210.2)',
    difficulty: 'BOARD_HARD',
    stem: 'A 14-year-old girl presents with chronic fatigue, claudication of her left arm while brushing her hair, and severe headaches. Which physical examination finding is the MOST common presenting clinical sign in pediatric Takayasu arteritis, and what inter-limb systolic blood pressure difference fulfills EULAR/PRINTO/PRES criteria?',
    options: [
      'Palpable purpura of the buttocks; BP difference >30 mm Hg.',
      'Oral and genital aphthous ulceration; diastolic BP difference >25 mm Hg.',
      'Systemic hypertension (typically renovascular, present in ~80% of pediatric cases); systolic BP discrepancy >10 mm Hg between any limbs.',
      'Symmetric small-joint synovitis; pulse pressure <15 mm Hg.',
      'Saddle-nose deformity; orthostatic BP drop >20 mm Hg.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Unlike adults who often present with upper-extremity pulselessness alone, pediatric Takayasu arteritis most commonly involves the abdominal aorta and renal arteries, making renovascular hypertension (~80% of cases) the single most common presenting sign in children. EULAR/PRINTO/PRES criteria require characteristic angiography of the aorta/major branches plus ≥1 of: pulse deficit/claudication, four-limb systolic BP discrepancy >10 mm Hg, bruits, hypertension, or elevated acute-phase reactants.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 210.2 (Takayasu Arteritis — Clinical & Diagnostic Criteria)',
  },
  {
    id: 'sba_takayasu_2',
    caseId: 'case_takayasu_arteritis',
    topicTag: 'Takayasu Arteritis · Bilateral Renal Artery Stenosis & ACEi (Ch. 210.2)',
    difficulty: 'FELLOWSHIP',
    stem: 'CT angiography in a 13-year-old with Takayasu arteritis and BP 174/108 mm Hg reveals concentric circumferential wall thickening of the abdominal aorta with critical (85%) BILATERAL renal artery stenosis. Which antihypertensive class is CONTRAINDICATED and why?',
    options: [
      'Dihydropyridine calcium channel blockers (amlodipine), because they worsen aortic wall inflammation.',
      'Beta-blockers, because they directly trigger renal artery thrombosis.',
      'Loop diuretics, because they permanently close collateral vessels.',
      'Alpha-2 agonists (clonidine), because they elevate plasma renin activity.',
      'ACE inhibitors and angiotensin receptor blockers (ARBs), because abolishing angiotensin II–mediated efferent arteriolar vasoconstriction precipitously reduces GFR and causes acute kidney injury.',
    ],
    correctIndex: 4,
    explanation:
      'Option E is correct: In critical bilateral renal artery stenosis (or stenosis of a solitary functioning kidney), glomerular filtration depends on angiotensin II–mediated efferent arteriolar vasoconstriction. Administering an ACE inhibitor or ARB dilates the efferent arteriole, crashing glomerular filtration pressure and precipitating acute renal failure. Calcium channel blockers (amlodipine/nicardipine), beta-blockers, or vasodilators are preferred while controlling arteritis.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 210.2 (Takayasu Arteritis — Renovascular Hypertension)',
  },
  {
    id: 'sba_takayasu_3',
    caseId: 'case_takayasu_arteritis',
    topicTag: 'Takayasu Arteritis · TB Screening & Timing of Revascularization (Ch. 210.2)',
    difficulty: 'FELLOWSHIP',
    stem: 'Before initiating high-dose corticosteroids plus TNF-alpha or IL-6 blockade in a child with active Takayasu arteritis, which infectious screen is mandatory, and when should elective endovascular stenting or bypass surgery for fixed arterial stenosis be scheduled?',
    options: [
      'Screen for parvovirus B19; perform emergent surgical bypass during the peak ESR flare.',
      'Screen for latent/active Mycobacterium tuberculosis (IGRA/TST + chest imaging); defer elective angioplasty/revascularization until vascular inflammation is quiescent on immunosuppression to prevent restenosis and anastomotic breakdown.',
      'Screen for Group A Streptococcus; perform balloon angioplasty before giving any corticosteroids.',
      'Screen for Lyme disease; surgery is never indicated in Takayasu arteritis.',
      'No infectious screening is needed because Takayasu arteritis protects against mycobacteria.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Takayasu arteritis has a well-recognized epidemiologic association with tuberculosis, and both high-dose corticosteroids and anti-TNF/anti-IL-6 biologics carry high risk of TB reactivation—making IGRA/TST and chest imaging mandatory beforehand. Unless facing an acute organ-threatening emergency (e.g., critical cerebral ischemia or refractory malignant hypertension), vascular interventions should be deferred until inflammatory markers and vessel-wall edema are quiescent, because operating on actively inflamed arteries causes very high rates of restenosis, thrombosis, and dehiscence.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 210.2 (Takayasu Arteritis — Management & Revascularization)',
  },

  // =========================================================================
  // 13. Childhood Systemic Polyarteritis Nodosa (cPAN) (Ch. 210.3)
  // =========================================================================
  {
    id: 'sba_cpan_1',
    caseId: 'case_childhood_pan',
    topicTag: 'Childhood PAN · Organ Sparing & ANCA Profile (Ch. 210.3)',
    difficulty: 'BOARD_HARD',
    stem: 'A 10-year-old boy presents with prolonged fever, severe calf myalgias, tender subcutaneous nodules along the shins, livedo reticularis, mononeuritis multiplex (left foot drop), abdominal pain after meals, and hypertension (154/98 mm Hg). Which combination of findings classically distinguishes childhood systemic polyarteritis nodosa (cPAN) from ANCA-associated vasculitis (GPA/MPA)?',
    options: [
      'High-titer c-ANCA (anti-PR3) positivity and cavitary pulmonary nodules.',
      'Positive anti-GBM antibody with alveolar hemorrhage.',
      'Granular IgA deposition in the glomerular mesangium with palpable buttock purpura.',
      'Negative ANCA serology, absence of crescentic glomerulonephritis, and classic SPARING of the pulmonary circulation.',
      'Severe hypocomplementemia (low C3 and C4) with positive anti-dsDNA.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: Polyarteritis nodosa is a necrotizing medium-sized muscular arteritis that is classically ANCA-NEGATIVE, causes renal ischemia/hypertension via intrarenal arterial microaneurysms rather than immune-complex or crescentic glomerulonephritis, and characteristically SPARES the lungs (pulmonary hemorrhage or cavitary nodules point toward GPA, MPA, or Goodpasture instead).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 210.3 (Polyarteritis Nodosa — Clinical & Serologic Features)',
  },
  {
    id: 'sba_cpan_2',
    caseId: 'case_childhood_pan',
    topicTag: 'Childhood PAN · Angiography & Biopsy Safety (Ch. 210.3)',
    difficulty: 'FELLOWSHIP',
    stem: 'In a child suspected of having systemic polyarteritis nodosa with hypertension and microscopic hematuria, why is percutaneous kidney biopsy generally AVOIDED, and what diagnostic studies are preferred?',
    options: [
      'Because puncturing intrarenal arterial microaneurysms carries a high risk of life-threatening retroperitoneal hemorrhage; prefer conventional visceral/renal angiography ("beads on a string" microaneurysms) or deep excisional biopsy of a tender subcutaneous nodule/sural nerve.',
      'Because PAN never affects the kidneys; perform bronchoalveolar lavage instead.',
      'Because kidney biopsy dissolves fibrinoid necrosis in formalin; order serum ANCA only.',
      'Because PAN is diagnosed solely by elevated serum IgA; no imaging or biopsy is needed.',
      'Because percutaneous kidney biopsy triggers scleroderma renal crisis.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: Systemic PAN produces focal saccular microaneurysms (1–5 mm) and segmental stenoses along medium-sized renal, mesenteric, and hepatic arteries ("beads on a string" on conventional catheter angiography, which is more sensitive than MRA/CTA for small microaneurysms). Percutaneous renal biopsy is relatively contraindicated due to severe bleeding risk from rupturing an intrarenal microaneurysm; deep full-thickness skin/subcutaneous nodule biopsy (reaching deep dermal/subcutaneous medium arteries) or angiography is preferred.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 210.3 (Polyarteritis Nodosa — Diagnostic Workup)',
  },
  {
    id: 'sba_cpan_3',
    caseId: 'case_childhood_pan',
    topicTag: 'Childhood PAN · DADA2 & Hepatitis B Screening (Ch. 210.3)',
    difficulty: 'FELLOWSHIP',
    stem: 'A 7-year-old boy diagnosed with "early-onset childhood PAN" has livedo racemosa, recurrent fevers, and a history of an ischemic lacunar stroke at age 5. Which monogenic mimic MUST be tested for (alongside Hepatitis B serology), and how does identifying it radically change treatment?',
    options: [
      'Familial Mediterranean fever (MEFV); treat with aspirin monotherapy.',
      'Cystinosis (CTNS); treat with oral cysteamine.',
      'Deficiency of adenosine deaminase 2 (DADA2, biallelic ADA2/CECR1 variants); TNF-alpha inhibitors (etanercept/adalimumab) are dramatically effective and prevent recurrent strokes, whereas anticoagulation is avoided due to hemorrhagic stroke risk.',
      'Bruton agammaglobulinemia (BTK); treat with cyclophosphamide.',
      'Alport syndrome (COL4A5); treat with ACE inhibitors only.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Every child with a PAN-like vasculitis—especially with early onset, family history, livedo racemosa, cytopenias, or early-onset ischemic/hemorrhagic stroke—must be screened for Deficiency of Adenosine Deaminase 2 (DADA2, via plasma ADA2 enzyme activity and ADA2 gene sequencing) as well as Hepatitis B virus. DADA2 responds specifically and dramatically to TNF-α inhibitors (preventing recurrent strokes), whereas conventional steroids/cyclophosphamide often fail and anticoagulants increase intracranial hemorrhage risk.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 210.3 & Ch. 205 (Childhood PAN & DADA2 Mimic)',
  },

  // =========================================================================
  // 14. Pediatric Granulomatosis with Polyangiitis (GPA) (Ch. 210.4)
  // =========================================================================
  {
    id: 'sba_gpa_1',
    caseId: 'case_pediatric_gpa',
    topicTag: 'Pediatric GPA · Subglottic Stenosis Predilection (Ch. 210.4)',
    difficulty: 'BOARD_HARD',
    stem: 'A 14-year-old girl with chronic bloody nasal crusting, saddle-nose collapse, cavitary lung nodules, and rapidly progressive glomerulonephritis develops progressive inspiratory stridor and hoarseness. Which upper-airway complication occurs approximately 5 times MORE frequently in pediatric GPA than in adult GPA?',
    options: [
      'Bilateral vocal cord lipomas.',
      'Acute epiglottitis caused by Haemophilus influenzae.',
      'Tracheoesophageal fistula.',
      'Laryngomalacia.',
      'Subglottic tracheal stenosis (occurring in up to 40–50% of pediatric GPA patients).',
    ],
    correctIndex: 4,
    explanation:
      'Option E is correct: Subglottic stenosis is a hallmark pediatric manifestation of Granulomatosis with Polyangiitis (GPA, formerly Wegener granulomatosis), occurring ~5 times more often in children (up to 40–50%) than in adults. Because it can progress silently even when systemic disease appears controlled, any stridor, dyspnea, or hoarseness warrants urgent ENT airway evaluation.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 210.4 (Granulomatosis with Polyangiitis — Pediatric Manifestations)',
  },
  {
    id: 'sba_gpa_2',
    caseId: 'case_pediatric_gpa',
    topicTag: 'Pediatric GPA · Pauci-Immune GN & Complement Profile (Ch. 210.4)',
    difficulty: 'FELLOWSHIP',
    stem: 'A kidney biopsy is performed on the 14-year-old girl with c-ANCA (anti-PR3)–positive GPA, pulmonary hemorrhage, and serum creatinine 2.9 mg/dL. Which combination of serum complement levels and renal immunofluorescence findings confirms GPA rather than Goodpasture syndrome or lupus nephritis?',
    options: [
      'Low C3 and C4 with "full-house" granular IgG, IgA, IgM, C3, and C1q staining.',
      'Normal C3 and C4 with necrotizing crescentic glomerulonephritis and PAUCI-IMMUNE (absent or scant) immunoglobulin/complement staining on immunofluorescence.',
      'Normal C3 and C4 with continuous linear IgG deposition along the glomerular basement membrane.',
      'Low C3 with normal C4 and subepithelial electron-dense "humps".',
      'Normal C3 and C4 with dominant mesangial IgA deposition.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: ANCA-associated vasculitides (GPA and MPA) classically have NORMAL serum C3 and C4 levels and produce necrotizing crescentic glomerulonephritis that is PAUCI-IMMUNE (minimal or absent immunoglobulin and complement staining on immunofluorescence). By contrast, SLE (Option A) has low C3/C4 and full-house granular IF; Goodpasture (Option C) has normal complement and linear anti-GBM IgG; APSGN (Option D) has low C3 and subepithelial humps; IgA vasculitis/nephropathy (Option E) shows dominant mesangial IgA.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 210.4 & Ch. 559.7 (ANCA-Associated Pauci-Immune Crescentic GN)',
  },
  {
    id: 'sba_gpa_3',
    caseId: 'case_pediatric_gpa',
    topicTag: 'Pediatric GPA · Fertility-Sparing Induction & PJP Prophylaxis (Ch. 210.4)',
    difficulty: 'FELLOWSHIP',
    stem: 'In an adolescent girl with severe organ-threatening GPA (pulmonary hemorrhage and crescentic GN), which remission-induction regimen provides equivalent efficacy to cyclophosphamide while preserving ovarian fertility, and what mandatory antimicrobial prophylaxis must accompany it?',
    options: [
      'Oral methotrexate alone without prophylaxis.',
      'Oral hydroxychloroquine + azithromycin prophylaxis.',
      'Etanercept (TNF receptor blocker) + oral acyclovir.',
      'High-dose IV pulse methylprednisolone + rituximab (anti-CD20) — with plasma exchange considered for life-threatening diffuse alveolar hemorrhage/severe RPGN — PLUS trimethoprim-sulfamethoxazole (TMP-SMX) prophylaxis against Pneumocystis jirovecii pneumonia (PJP).',
      'Low-dose prednisone alone + oral fluconazole.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: Rituximab (anti-CD20) combined with high-dose glucocorticoids is non-inferior to cyclophosphamide for remission induction in severe GPA (and superior in relapsing disease) while avoiding cyclophosphamide’s gonadal failure, hemorrhagic cystitis, and secondary malignancy risks. TMP-SMX prophylaxis against PJP is mandatory during intense induction/B-cell depletion (and also reduces nasal Staphylococcus aureus carriage linked to GPA relapses). Notably, etanercept (Option C) is ineffective in GPA.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 210.4 (GPA — Induction Therapy & PJP Prophylaxis)',
  },

  // =========================================================================
  // 15. Pediatric Behçet Disease (Ch. 202)
  // =========================================================================
  {
    id: 'sba_behcet_1',
    caseId: 'case_pediatric_behcet',
    topicTag: 'Pediatric Behçet · PEDBD Criteria & Variable-Vessel Vasculitis (Ch. 202)',
    difficulty: 'BOARD_HARD',
    stem: 'A 13-year-old boy of Mediterranean descent has recurrent painful oral aphthae (6 episodes/year), two scarring scrotal ulcers, erythema nodosum on his shins, and bilateral retinal vasculitis with hypopyon uveitis. Under the International Pediatric Behçet Disease (PEDBD) criteria, how is Behçet disease classified anatomically and diagnosed?',
    options: [
      'Variable-vessel vasculitis affecting arteries AND veins of ALL sizes; PEDBD diagnosis requires ≥3 of 6 clinical domains (recurrent oral aphthosis, genital ulceration, skin lesions, ocular involvement, neurologic signs, vascular signs).',
      'Pure small-vessel immune-complex vasculitis requiring positive pathergy in 100% of cases.',
      'Isolated large-vessel granulomatous arteritis requiring aortic angiography.',
      'ANCA-positive necrotizing capillaritis confirmed by anti-MPO titer.',
      'Medium-vessel arteritis sparing the venous circulation entirely.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: Under the Chapel Hill nomenclature, Behçet disease is a unique variable-vessel vasculitis affecting both arteries AND veins of small, medium, and large caliber. The 2015 PEDBD classification requires ≥3 of 6 criteria: recurrent oral aphthae (≥3/yr), genital ulceration (typically healing with scarring), skin lesions (erythema nodosum, pseudofolliculitis, acneiform lesions), ocular disease (anterior/posterior uveitis, retinal vasculitis), neurologic signs, and vascular involvement (venous thrombosis, arterial aneurysms). Unlike adult criteria, oral ulcers are not strictly mandatory in PEDBD, nor is a positive pathergy test.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 202 (Behçet Disease — Classification & Pathology)',
  },
  {
    id: 'sba_behcet_2',
    caseId: 'case_pediatric_behcet',
    topicTag: 'Behçet Disease · Venous Thrombosis & Pulmonary Artery Aneurysm Trap (Ch. 202)',
    difficulty: 'FELLOWSHIP',
    stem: 'A 14-year-old boy with Behçet disease develops severe headache, papilledema, and superior sagittal sinus thrombosis (CVST), along with mild hemoptysis. Chest CT angiography reveals a 2.5-cm right pulmonary artery aneurysm. What is the critical therapeutic principle regarding immunosuppression versus anticoagulation?',
    options: [
      'Full-dose IV heparin monotherapy without steroids is first-line because Behçet thrombosis is a primary inherited thrombophilia.',
      'Systemic thrombolysis with tPA is indicated for all Behçet venous thromboses.',
      'Vascular thrombosis in Behçet disease is driven by endothelial vessel-wall inflammation (thrombophlebitis), so systemic IMMUNOSUPPRESSION (high-dose steroids + cyclophosphamide/anti-TNF/azathioprine) is the primary treatment, and anticoagulation is CONTRAINDICATED in the presence of pulmonary artery aneurysms due to risk of fatal hemoptysis.',
      'Lifelong warfarin without immunosuppression prevents aneurysm rupture.',
      'Colchicine monotherapy rapidly shrinks pulmonary artery aneurysms.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: This is one of the highest-yield fellowship pearls in pediatric rheumatology: thrombosis in Behçet disease (CVST, DVT, Budd-Chiari) results from intense vascular wall inflammation where adherent thrombi rarely embolize. Systemic immunosuppression (high-dose corticosteroids plus azathioprine, cyclophosphamide, or TNF-α inhibitors) is the PRIMARY therapy. Anticoagulation is strictly AVOIDED when pulmonary artery aneurysms are present (which carry a high mortality from catastrophic pulmonary hemorrhage).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 202 (Behçet Disease — Vascular Involvement & Management)',
  },
  {
    id: 'sba_behcet_3',
    caseId: 'case_pediatric_behcet',
    topicTag: 'Behçet Disease · Sight-Threatening Panuveitis Therapy (Ch. 202)',
    difficulty: 'FELLOWSHIP',
    stem: 'A 12-year-old with Behçet disease develops bilateral posterior uveitis and occlusive retinal vasculitis threatening irreversible blindness. Which systemic agent offers the MOST rapid and effective sight-saving control alongside high-dose corticosteroids?',
    options: [
      'Oral colchicine monotherapy.',
      'Topical artificial tears and oral naproxen.',
      'Oral hydroxychloroquine monotherapy.',
      'Oral sulfasalazine.',
      'Monoclonal anti-TNF-alpha therapy (infliximab or adalimumab) combined with azathioprine or cyclosporine.',
    ],
    correctIndex: 4,
    explanation:
      'Option E is correct: While colchicine is effective for mucocutaneous ulcers and arthritis in Behçet disease, posterior uveitis and occlusive retinal vasculitis are ophthalmic emergencies that rapidly cause permanent blindness if undertreated. High-dose systemic corticosteroids plus monoclonal anti-TNF-α therapy (infliximab or adalimumab) and azathioprine (note: cyclosporine is avoided if neuro-Behçet is present due to CNS neurotoxicity) achieve rapid ocular remission.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 202 (Behçet Disease — Ocular Management)',
  },

  // =========================================================================
  // 16. SAVI (STING-Associated Vasculopathy with Onset in Infancy) (Ch. 205)
  // =========================================================================
  {
    id: 'sba_savi_1',
    caseId: 'case_savi_interferonopathy',
    topicTag: 'SAVI · Type I Interferonopathy & Targeted JAK Inhibition (Ch. 205)',
    difficulty: 'FELLOWSHIP',
    stem: 'An 11-month-old infant presents with cold-aggravated violaceous plaques and ulcerative necrosis of the cheeks, nose, ears, and fingertips (chilblain-like vasculopathy), failure to thrive, chronic tachypnea, and ground-glass interstitial lung disease on chest HRCT. Genetic sequencing identifies a de novo heterozygous gain-of-function mutation in STING1 (TMEM173). Which targeted therapy directly interrupts the pathogenic signaling cascade?',
    options: [
      'IL-1 blockade with anakinra.',
      'JAK1/2 inhibition (baricitinib or ruxolitinib) blocking downstream IFNAR-JAK-STAT Type I interferon signaling.',
      'Anti-CD20 depletion with rituximab.',
      'Oral colchicine monotherapy.',
      'High-dose oral prednisone alone.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: SAVI (STING-Associated Vasculopathy with Onset in Infancy) is an autosomal dominant gain-of-function mutation in STING1 (formerly TMEM173) causing constitutive activation of Type I interferon (IFN-α/β) transcription. Conventional corticosteroids, DMARDs, and IL-1/TNF biologics are notoriously ineffective. Oral JAK1/2 inhibitors (baricitinib, ruxolitinib) directly block downstream Type I IFN receptor (IFNAR1/2) JAK-STAT signaling, stabilizing interstitial lung disease and healing ischemic skin lesions.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 205 (Autoinflammatory Syndromes — Type I Interferonopathies / SAVI)',
  },
  {
    id: 'sba_savi_2',
    caseId: 'case_savi_interferonopathy',
    topicTag: 'SAVI · False-Positive ANCA Diagnostic Pitfall (Ch. 205)',
    difficulty: 'FELLOWSHIP',
    stem: 'During evaluation of this infant with violaceous acral necrosis, nasal septal erosion, and interstitial lung disease, routine serology returns positive for low-titer c-ANCA and antiphospholipid antibodies, yet urinalysis and renal function are completely normal. How should this serologic finding be interpreted?',
    options: [
      'It proves infantile granulomatosis with polyangiitis and excludes a genetic interferonopathy.',
      'It mandates immediate percutaneous kidney biopsy to look for subepithelial humps.',
      'It confirms neonatal lupus secondary to maternal anti-Ro/SSA.',
      'Chronic Type I interferon overproduction in SAVI frequently induces secondary autoantibodies (low-titer ANA, c-ANCA, antiphospholipid antibodies); this classic mimic can lead to misdiagnosis as GPA unless STING1/interferonopathy testing is pursued.',
      'It proves congenital cytomegalovirus vasculitis.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: A classic diagnostic pitfall highlighted in Nelson Ch. 205 is that infants with SAVI frequently develop low-titer autoantibodies—including c-ANCA, ANA, and antiphospholipid antibodies—driven by chronic Type I IFN stimulation. Combined with nasal septal perforation and lung disease, SAVI is frequently misdiagnosed as infantile GPA; however, true GPA is extraordinarily rare in infancy, lacks early chilblain acral vasculopathy, and typically causes glomerulonephritis.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 205 (SAVI — Autoantibody Pitfalls & Differential Diagnosis)',
  },
  {
    id: 'sba_savi_3',
    caseId: 'case_savi_interferonopathy',
    topicTag: 'Autoinflammatory Syndromes · Inflammasome vs Interferonopathy (Ch. 205)',
    difficulty: 'BOARD_HARD',
    stem: 'Which mechanistic pairing correctly contrasts an IL-1–mediated inflammasomopathy with a Type I interferonopathy?',
    options: [
      'CAPS (NLRP3) and FMF (MEFV) are IL-1β inflammasomopathies responding to IL-1 blockade/colchicine, whereas SAVI (STING1) and CANDLE/PRAAS (proteasome defects) are Type I interferonopathies with elevated interferon-stimulated gene (ISG) signatures responding to JAK inhibitors.',
      'Cryopyrin-associated periodic syndromes (NLRP3/CAPS) are driven by Type I IFN and treated with colchicine; SAVI is driven by IL-1β and treated with canakinumab.',
      'Both CAPS and SAVI are IgE-mediated atopic disorders treated with omalizumab.',
      'PFAPA is caused by biallelic ADA2 mutations requiring TNF blockade.',
      'Hyper-IgD syndrome (MVK) is caused by gain-of-function STING1 mutations.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: Monogenic autoinflammatory diseases divide cleanly by pathway: inflammasomopathies (FMF/MEFV, CAPS/NLRP3, MKD/MVK, TRAPS/TNFRSF1A) drive excessive IL-1β release and respond to colchicine (FMF) or IL-1 inhibitors (anakinra, canakinumab, rilonacept), whereas Type I interferonopathies (SAVI/STING1, CANDLE/PRAAS, Aicardi-Goutières syndrome) exhibit a strongly elevated interferon-stimulated gene (ISG) signature and respond to JAK1/2 inhibition.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 205 (Classification of Monogenic Autoinflammatory Syndromes)',
  },

  // =========================================================================
  // 17. Secondary AA Amyloidosis Complicating FMF (Ch. 206)
  // =========================================================================
  {
    id: 'sba_aa_1',
    caseId: 'case_aa_amyloidosis',
    topicTag: 'Pediatric Amyloidosis · Congo Red & AA vs AL Type (Ch. 206)',
    difficulty: 'BOARD_HARD',
    stem: 'A 14-year-old boy of Turkish descent with untreated recurrent 2-day episodes of fever, severe peritonitis, and ankle arthritis since age 5 develops progressive anasarca, nephrotic-range proteinuria (UPCR 6.4), and hepatosplenomegaly. Renal biopsy shows amorphous eosinophilic glomerular and vascular deposits. Which histochemical finding and amyloid subtype are expected in childhood?',
    options: [
      'PAS-negative deposits with linear IgG staining; AL (immunoglobulin light-chain) amyloidosis accounts for >90% of pediatric cases.',
      'Silver-stain spikes along the GBM with PLA2R positivity; ATTR transthyretin amyloidosis.',
      'Congo red–positive deposits exhibiting pathognomonic apple-green birefringence under polarized light; essentially ALL systemic amyloidosis in childhood is secondary AA amyloidosis derived from serum amyloid A (SAA), NOT AL amyloidosis.',
      'Mesangial IgA staining with normal serum SAA; primary β2-microglobulin amyloidosis.',
      'Prussian blue iron staining; secondary hemochromatosis.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Tissue biopsy (renal, rectal, or abdominal fat pad) demonstrating amorphous extracellular fibrils that stain with Congo red and show pathognomonic apple-green birefringence under polarized light confirms amyloidosis. Unlike adults (where plasma-cell AL amyloidosis is common), virtually ALL systemic amyloidosis in children is reactive AA amyloidosis resulting from chronically elevated hepatic acute-phase Serum Amyloid A (SAA) protein—most classically complicating untreated Familial Mediterranean Fever (FMF) or refractory systemic JIA.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 206 (Amyloidosis — Pathology & Pediatric Etiology)',
  },
  {
    id: 'sba_aa_2',
    caseId: 'case_aa_amyloidosis',
    topicTag: 'FMF & AA Amyloidosis · MEFV Genotype Risk (Ch. 205 & 206)',
    difficulty: 'FELLOWSHIP',
    stem: 'In Familial Mediterranean Fever (FMF), which specific pathogenic variant in the MEFV gene (encoding pyrin) confers the HIGHEST lifetime risk of severe disease and progression to renal AA amyloidosis?',
    options: [
      'Heterozygous E148Q polymorphism.',
      'Heterozygous HLA-B51 allele.',
      'De novo COL4A5 splice variant.',
      'Homozygous NOD2 R334W variant.',
      'Homozygous M694V pathogenic variant.',
    ],
    correctIndex: 4,
    explanation:
      'Option E is correct: Pathogenic variants in exon 10 of MEFV (encoding pyrin) cause FMF; among these, homozygosity for M694V is consistently associated with earlier onset, more severe serositis/arthritis, higher baseline subclinical SAA elevation, relative colchicine resistance in a subset, and the highest risk of renal AA amyloidosis. E148Q (Option A) is a benign/low-penetrance variant.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 205 & Ch. 206 (FMF Genotype–Phenotype & Amyloidosis Risk)',
  },
  {
    id: 'sba_aa_3',
    caseId: 'case_aa_amyloidosis',
    topicTag: 'AA Amyloidosis · SAA Target & IL-1 Blockade (Ch. 206)',
    difficulty: 'FELLOWSHIP',
    stem: 'Once AA amyloidosis with nephrotic-range proteinuria is confirmed in a patient with FMF, what is the primary disease-modifying therapeutic goal and pharmacological strategy to halt progression to ESKD and potentially promote amyloid regression?',
    options: [
      'Administer high-dose prednisone alone for 8 weeks as in minimal change nephrotic syndrome.',
      'Continuous daily colchicine PLUS targeted IL-1 blockade (canakinumab or anakinra) in colchicine-resistant or amyloid-complicated cases, titrated to suppress Serum Amyloid A (SAA) persistently below 10 mg/L, alongside ACEi/ARB antiproteinuric support.',
      'Stop colchicine once proteinuria develops because colchicine causes nephrotic syndrome.',
      'High-dose melphalan and autologous stem cell transplantation.',
      'Daily oral cyclophosphamide for 2 years.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Deposition of AA fibrils stops—and existing organ deposits can gradually regress—only when production of the precursor protein (SAA) is tightly suppressed (target SAA <10 mg/L). Continuous daily colchicine prevents both FMF attacks and amyloidosis; in colchicine-resistant FMF or established AA amyloidosis with ongoing subclinical inflammation, adding IL-1 inhibition (canakinumab or anakinra) dramatically suppresses SAA and preserves renal function. Melphalan/ASCT (Option D) is for adult AL amyloidosis, not AA.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 206 (AA Amyloidosis — Treatment & Prognosis)',
  },

  // =========================================================================
  // 18. Pediatric Systemic Sarcoidosis (Ch. 209)
  // =========================================================================
  {
    id: 'sba_sarcoid_1',
    caseId: 'case_pediatric_sarcoidosis',
    topicTag: 'Pediatric Sarcoidosis · Hypercalcemia Mechanism (Ch. 209)',
    difficulty: 'BOARD_HARD',
    stem: 'A 14-year-old boy with bilateral hilar lymphadenopathy, chronic granulomatous anterior uveitis, and polyuria has serum calcium 12.6 mg/dL, elevated urinary calcium:creatinine ratio (0.48), low-normal intact PTH (7 pg/mL), normal 25-(OH)-vitamin D, and markedly elevated 1,25-(OH)2-vitamin D (135 pg/mL). What is the mechanism of his hypercalcemia, and what routine supplement must be strictly avoided?',
    options: [
      'Parathyroid adenoma secreting excess PTH; avoid dietary phosphate.',
      'Osteolytic bone metastases secreting PTHrP; avoid corticosteroids.',
      'Thiazide-induced calcium reabsorption; give high-dose ergocalciferol.',
      'Autonomous extrarenal 1α-hydroxylase expression by activated granuloma macrophages converting 25-(OH)-D to active calcitriol (1,25-(OH)2-D) independent of PTH; strictly AVOID exogenous vitamin D and calcium supplementation plus excess sun exposure.',
      'Renal tubular wasting of phosphorus; give oral calcitriol.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: Activated macrophages within sarcoid granulomas express ectopic 1α-hydroxylase that lacks normal negative feedback, converting 25-(OH)-vitamin D into excess active 1,25-(OH)2-vitamin D (calcitriol). This increases intestinal calcium absorption, causing PTH-independent hypercalcemia, hypercalciuria, and nephrocalcinosis. Systemic corticosteroids rapidly suppress granulomatous 1α-hydroxylase, and exogenous vitamin D/calcium supplements and UV exposure must be avoided during active hypercalcemia.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 209 (Sarcoidosis — Calcium Homeostasis & Vitamin D)',
  },
  {
    id: 'sba_sarcoid_2',
    caseId: 'case_pediatric_sarcoidosis',
    topicTag: 'Pediatric Sarcoidosis · Adolescent Phenotype vs Blau Syndrome (Ch. 209)',
    difficulty: 'FELLOWSHIP',
    stem: 'How does early-onset pediatric granulomatous disease presenting before age 4 years (Blau syndrome / early-onset sarcoidosis) differ genetically and clinically from classic adolescent-onset systemic sarcoidosis?',
    options: [
      'Blau syndrome/early-onset sarcoidosis (<4 yr) is caused by gain-of-function NOD2 (CARD15) mutations and presents with the classic triad of boggy polyarthritis, granulomatous panuveitis, and ichthyosiform/papular dermatitis WITHOUT pulmonary hilar lymphadenopathy, whereas older children/adolescents present with adult-like pulmonary hilar adenopathy and multisystem disease.',
      'Blau syndrome causes isolated massive bilateral hilar lymphadenopathy without joint or eye involvement.',
      'Adolescent sarcoidosis is caused by biallelic NOD2 loss-of-function mutations.',
      'Both phenotypes are caused by mycobacterial infection and require 9 months of isoniazid.',
      'Blau syndrome resolves spontaneously by age 6 without ever impairing vision.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: Pediatric sarcoidosis displays two distinct age-related phenotypes: (1) children <4 years with autosomal dominant/de novo gain-of-function NOD2 mutations (Blau syndrome / early-onset sarcoidosis) manifest the triad of boggy symmetric polyarthritis/tenosynovitis, refractory granulomatous uveitis, and erythematous papular/tan dermatitis, typically SPARING the lungs/hilar lymph nodes; (2) older children and adolescents resemble adult sarcoidosis with bilateral hilar lymphadenopathy, pulmonary infiltrates, uveitis, hypercalcemia, and multisystem granulomas.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 209 (Sarcoidosis — Early-Onset/Blau Syndrome vs Older Childhood)',
  },
  {
    id: 'sba_sarcoid_3',
    caseId: 'case_pediatric_sarcoidosis',
    topicTag: 'Pediatric Sarcoidosis · Biopsy Imperative & ACE Caveat (Ch. 209)',
    difficulty: 'BOARD_HARD',
    stem: 'Before starting systemic corticosteroids in a 13-year-old with bilateral hilar adenopathy, mediastinal nodes, and an elevated serum angiotensin-converting enzyme (ACE) level, why is tissue biopsy with special stains/cultures mandatory rather than relying on serum ACE alone?',
    options: [
      'Serum ACE is undetectable in all children under age 18.',
      'Elevated serum ACE is diagnostic of Hodgkin lymphoma.',
      'Healthy growing children physiologically have higher serum ACE levels than adults (limiting specificity), and histologic demonstration of NONCASEATING granulomas with negative AFB/fungal stains and flow cytometry is mandatory to exclude tuberculosis, histoplasmosis, and lymphoma before giving steroids.',
      'Tissue biopsy is only needed to measure tissue calcium levels.',
      'Corticosteroids are ineffective unless caseating necrosis is demonstrated on biopsy.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Sarcoidosis is a diagnosis of exclusion requiring demonstration of noncaseating epithelioid granulomas in an accessible tissue (lymph node, skin, conjunctiva, or lung) after rigorously ruling out mycobacterial (TB), fungal (histoplasmosis), and malignant (lymphoma) mimics via AFB/GMS stains, cultures, and flow cytometry—because giving empiric steroids to undiagnosed lymphoma or TB can be catastrophic. Additionally, baseline serum ACE levels are physiologically 40–50% higher in healthy children than adults, reducing its diagnostic specificity.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 209 (Sarcoidosis — Diagnosis & Serum ACE Interpretation)',
  },

  // =========================================================================
  // 19. CRPS Type 1 / Amplified Musculoskeletal Pain Syndrome (Ch. 211.4)
  // =========================================================================
  {
    id: 'sba_crps_1',
    caseId: 'case_crps_amplified_pain',
    topicTag: 'Pediatric CRPS · Epidemiology & Budapest Criteria (Ch. 211.4)',
    difficulty: 'BOARD_HARD',
    stem: 'A 13-year-old competitive dancer develops severe burning pain in her right foot 3 weeks after a minor ankle sprain that healed normally on X-ray and MRI. Even a cotton bedsheet causes agonizing pain (allodynia), and the right foot is mottled blue, 3°C cooler than the left, edematous, and hyperhidrotic, with completely normal CBC, ESR, CRP, and ANA. Which clinical profile BEST characterizes pediatric CRPS Type 1?',
    options: [
      'Predominantly affects toddler boys in the upper extremities with markedly elevated ESR/CRP.',
      'Always follows major peripheral nerve transection confirmed by EMG.',
      'Requires bone scintigraphy showing osteomyelitis before starting rehabilitation.',
      'Is a malingering disorder with no objective autonomic physical findings.',
      'Predominantly affects adolescent girls (female:male ~4–6:1) in the LOWER extremities (unlike adults), diagnosed clinically via Budapest criteria (sensory allodynia/hyperalgesia, vasomotor color/temperature asymmetry, sudomotor edema/sweating, and motor/trophic changes) with normal inflammatory markers.',
    ],
    correctIndex: 4,
    explanation:
      'Option E is correct: Unlike adult CRPS (which often involves the upper extremity), pediatric CRPS Type 1 (a localized form of Amplified Musculoskeletal Pain Syndrome) strongly predominates in adolescent females (~4–6:1) and affects the LOWER extremities in >80% of cases, frequently triggered by a minor sprain or fracture. Diagnosis uses the Budapest clinical criteria (disproportionate pain + sensory, vasomotor, sudomotor/edema, and motor/trophic signs/symptoms) while excluding inflammatory/infectious pathology (normal ESR/CRP).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 211.4 (Complex Regional Pain Syndrome & Amplified Pain)',
  },
  {
    id: 'sba_crps_2',
    caseId: 'case_crps_amplified_pain',
    topicTag: 'Pediatric CRPS · Curative Rehabilitation & Function First (Ch. 211.4)',
    difficulty: 'BOARD_HARD',
    stem: 'What is the single MOST effective, evidence-based, curative first-line treatment for pediatric CRPS Type 1, and what key prognostic sequence should clinicians explain to the patient and family before starting?',
    options: [
      'Prolonged oral gabapentin + oxycodone until pain drops to 0/10, then slowly attempt standing.',
      'Intensive daily aerobic and weight-bearing physical/occupational therapy (including tactile desensitization) combined with cognitive-behavioral therapy (CBT); functional recovery precedes pain resolution, with >85–90% of children achieving full recovery.',
      'Immediate lumbar sympathetic nerve block and spinal cord stimulator implantation.',
      'Three-month trial of oral prednisone and methotrexate.',
      'Complete homebound schooling and bed rest for 6 months.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Intensive, structured, weight-bearing physical and occupational therapy (desensitization, progressive loading, functional restoration) paired with psychological support/CBT is the cornerstone and achieves full functional recovery in >85–90% of children with CRPS. Crucially, families must be counseled up front that FUNCTION RETURNS BEFORE PAIN RESOLVES—pain often flares briefly at the start of mobilization before subsiding as central sensitization resets.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 211.4 (CRPS — Multidisciplinary Rehabilitation)',
  },
  {
    id: 'sba_crps_3',
    caseId: 'case_crps_amplified_pain',
    topicTag: 'Pediatric CRPS · Harmful Interventions to Avoid (Ch. 211.4)',
    difficulty: 'FELLOWSHIP',
    stem: 'Which pair of common well-intentioned interventions is specifically CONTRAINDICATED in pediatric CRPS Type 1 because both reliably worsen central sensitization, autonomic dysfunction, osteopenia, and chronic disability?',
    options: [
      'Tactile desensitization with textured fabrics and hydrotherapy.',
      'Cognitive-behavioral coping strategies and regular school attendance.',
      'Weight-bearing exercises and sleep hygiene counseling.',
      'Limb immobilization (casts, walking boots, crutches, wheelchairs) and opioid analgesics.',
      'Reassurance that the pain is biologically real and gradual return to sports.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: Immobilizing the painful limb (casting, splinting, walking boots, crutches, or wheelchairs) dramatically exacerbates disuse osteopenia, vasomotor/autonomic dysregulation, and central pain amplification; assistive devices should be weaned immediately. Similarly, opioid analgesics are ineffective for neuropathic/amplified pain, induce opioid-induced hyperalgesia, impair active physical rehabilitation, and carry severe dependence risk.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 211.4 (CRPS — Avoidance of Immobilization & Opioids)',
  },
];
