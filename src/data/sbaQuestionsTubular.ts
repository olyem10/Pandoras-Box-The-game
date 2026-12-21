import { SbaQuestion } from '../types/clinical';

export const SBA_QUESTIONS_TUBULAR: SbaQuestion[] = [
  // 15. case_atn_hyperkalemia — ATN & KDIGO Stage 3 AKI with Hyperkalemia (Ch. 561.4 & 572.1)
  {
    id: 'sba_atn_1',
    caseId: 'case_atn_hyperkalemia',
    topicTag: 'ATN & AKI · Urinary Indices & KDIGO Exceptions',
    difficulty: 'FELLOWSHIP',
    stem: 'A 6-year-old boy recovering from septic shock develops KDIGO Stage 3 AKI (creatinine rising from 0.5 to 2.4 mg/dL, oliguria 0.2 mL/kg/hr for 24 hours). Urine microscopy reveals broad muddy-brown granular casts, urine osmolality is 290 mOsm/kg, and urine Na⁺ is 62 mEq/L. Which statement regarding ATN diagnosis and pathophysiology is MOST accurate?',
    options: [
      'A fractional excretion of sodium (FENa) <1% definitively excludes acute tubular necrosis in every clinical setting.',
      'Nephrotoxic ATN (e.g., aminoglycosides, cisplatin) is typically oliguric, whereas ischemic ATN is almost always polyuric during the maintenance phase.',
      'FENa >2% (>10% in neonates) and UOsm <350 mOsm/kg characterize intrinsic ATN—though FENa can paradoxically be <1% in radiocontrast- or rhabdomyolysis-induced ATN—and the recovery (diuretic) phase risks severe volume depletion because GFR recovers faster than tubular reabsorptive function.',
      'High-dose loop diuretics (furosemide) and low-dose renal dopamine are proven in randomized pediatric trials to hasten recovery of tubular epithelium and reduce dialysis requirements in established ATN.',
      'Severe decline in GFR during ATN occurs exclusively from diffuse cortical necrosis, so histology always mirrors the severity of creatinine elevation.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Intrinsic ATN classically demonstrates UOsm <350 mOsm/kg, UNa >40 mEq/L, and FENa >2% (>10% in neonates), with broad muddy-brown granular casts; however, Nelson Table 572.4 explicitly highlights the critical board trap that FENa may remain <1% in ATN caused by radiocontrast agents or rhabdomyolysis! During the recovery (diuretic) phase, rapidly rising GFR precedes full tubular maturation, causing massive polyuria and risk of dehydration. Option A misses that exact exception. Option B is backwards (nephrotoxic ATN is typically NONOLIGURIC). Option D is false (furosemide may convert oliguria to nonoliguria for fluid balance, and carries ototoxicity risk, but neither furosemide nor dopamine alters ATN recovery). Option E is false (GFR decline is disproportionate to patchy necrosis due to tubular obstruction, backleak across denuded epithelium, and tubuloglomerular feedback).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 561.4, pp. 3209–3210 & Ch. 572.1, Table 572.4, pp. 3244–3245',
  },
  {
    id: 'sba_atn_2',
    caseId: 'case_atn_hyperkalemia',
    topicTag: 'AKI Emergencies · Hyperkalemia & Acidosis Pitfalls',
    difficulty: 'BOARD_HARD',
    stem: 'A 5-year-old (20 kg) with oliguric ATN has serum K⁺ 7.4 mEq/L, peaked T waves with widened QRS on ECG, arterial pH 7.12, serum HCO₃⁻ 7 mEq/L, serum Ca²⁺ 7.4 mg/dL, and phosphorus 8.2 mg/dL. Which statement about emergent electrolyte management is MOST accurate?',
    options: [
      'IV calcium gluconate 10% (100 mg/kg) rapidly lowers serum potassium by ~1.5 mEq/L via intracellular shift within 5 minutes.',
      'IV calcium gluconate 10% stabilizes the myocardium without lowering serum K⁺; IV insulin/glucose and sodium bicarbonate shift K⁺ intracellularly (with caution that rapid IV bicarbonate correction of acidosis can precipitate hypocalcemic tetany by lowering ionized calcium), and persistent hyperkalemia requires dialysis.',
      'Routine IV calcium chloride should be infused aggressively in all hypocalcemic AKI patients regardless of serum phosphorus or absence of tetany.',
      'Oral sodium polystyrene sulfonate (Kayexalate) alone lowers serum K⁺ within 15 minutes and obviates the need for IV emergency agents when QRS widening is present.',
      'Dilutional hyponatremia of 128 mEq/L in oliguric AKI should be immediately corrected with 3% hypertonic saline.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: In severe hyperkalemia (>7 mEq/L or ECG changes), IV 10% calcium gluconate (100 mg/kg, max 3,000 mg) antagonizes myocardial excitability immediately WITHOUT changing serum K⁺ concentration. IV regular insulin (0.1 U/kg) with glucose and IV sodium bicarbonate (1–2 mEq/kg) temporarily shift K⁺ intracellularly for only a few hours, necessitating dialysis for persistent hyperkalemia. Crucially, Nelson warns that rapid IV bicarbonate administration in renal failure reduces ionized calcium and can precipitate tetany! Option A is false (calcium does not lower serum K⁺). Option C is false (IV calcium is avoided in AKI hypocalcemia except for tetany/hyperkalemia to prevent soft-tissue calcium-phosphate deposition; treat by lowering phosphorus). Option D is false (resins take hours). Option E is false (3% saline is reserved for symptomatic hyponatremia or Na⁺ <120 mEq/L; fluid restriction treats mild dilutional hyponatremia).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 572.1, pp. 3245–3246',
  },

  // 16. case_neonatal_rvt — Neonatal Renal Vein Thrombosis (Ch. 562.2, p. 3211)
  {
    id: 'sba_rvt_1',
    caseId: 'case_neonatal_rvt',
    topicTag: 'Neonatal RVT · Pathogenesis & Diagnostic Imaging',
    difficulty: 'FELLOWSHIP',
    stem: 'A 3-day-old macrosomic newborn of a mother with poorly controlled diabetes presents with sudden gross hematuria, bilateral firm flank masses, thrombocytopenia (48,000/mm³), and rising creatinine (2.3 mg/dL). Which diagnostic and pathophysiologic statement is MOST accurate?',
    options: [
      'Thrombosis originates in the inferior vena cava and propagates retrogradely into the renal cortex; contrast-enhanced CT angiography is the safest confirmatory test.',
      'Thrombosis initiates in the intrarenal venous circulation before extending to the main renal vein and IVC; renal ultrasonography with Doppler flow studies of the renal veins and IVC is essential, while contrast imaging should be avoided to prevent further vascular injury.',
      'Microangiopathic hemolytic anemia and thrombocytopenia exclude renal vein thrombosis and establish typical STEC-HUS.',
      'Hypercoagulability testing is unnecessary in infants of diabetic mothers because polycythemia is the sole risk factor.',
      'Bilateral RVT in neonates typically preserves normal GFR without acute kidney injury.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Neonatal RVT (associated with maternal diabetes, asphyxia, dehydration, sepsis, polycythemia, central lines, and inherited thrombophilias) begins in the INTRARENAL venous circulation and can extend into the main renal vein and IVC. Diagnosis is confirmed by renal ultrasonography (enlarged kidneys) + Doppler flow studies of the renal veins and IVC (radionuclide scan shows minimal/no function). Crucially, Nelson states contrast studies MUST BE AVOIDED to minimize further endothelial/vascular damage! Option C is false because RVT can mimic HUS with MAHA and thrombocytopenia. Option D is false (all RVT patients should be evaluated for congenital and acquired hypercoagulable states—Protein C, S, antithrombin, Factor V Leiden). Option E is false (bilateral RVT causes AKI).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 562.2, p. 3211',
  },
  {
    id: 'sba_rvt_2',
    caseId: 'case_neonatal_rvt',
    topicTag: 'Neonatal RVT · Anticoagulation & Long-Term Sequelae',
    difficulty: 'BOARD_HARD',
    stem: 'Which therapeutic recommendation and long-term prognosis MOST accurately reflect Nelson’s guidance for neonatal bilateral renal vein thrombosis?',
    options: [
      'Supportive care alone is mandated for bilateral RVT because anticoagulation is universally contraindicated in neonates.',
      'Bilateral RVT recommendations include aggressive supportive NICU care plus initial tissue plasminogen activator (tPA) and unfractionated heparin followed by continued UFH/LMWH anticoagulation, recognizing high bleeding risk and frequent long-term partial/complete renal atrophy, hypertension, and CKD.',
      'Unilateral RVT without IVC extension requires mandatory emergent thrombolysis with tPA plus surgical thrombectomy.',
      'Unlike older children with nephrotic-associated RVT, neonates almost always achieve complete architectural and functional recovery of thrombosed kidneys.',
      'Refractory severe hypertension secondary to a nonfunctioning atrophic post-RVT kidney is never an indication for nephrectomy.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Per Nelson Ch. 562.2, best-practice recommendations for BILATERAL RVT include supportive intensive care plus initial tPA and unfractionated heparin followed by continued UFH or LMWH (for unilateral RVT with IVC extension: UFH or LMWH; for unilateral RVT without IVC extension: no consensus between heparin vs supportive care alone). Despite lower perinatal mortality, partial or complete renal atrophy is a common neonatal sequela leading to CKD, tubular dysfunction, and hypertension requiring lifelong pediatric nephrology follow-up. Option D is reversed (recovery is more common in older children with nephrotic/cyanotic heart disease RVT once underlying cause is treated). Option E is false (refractory severe hypertension secondary to RVT may require nephrectomy).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 562.2, p. 3211',
  },

  // 17. case_hypercalciuria — Idiopathic Hypercalciuria (Ch. 562.4, p. 3212)
  {
    id: 'sba_hypercalciuria_1',
    caseId: 'case_hypercalciuria',
    topicTag: 'Idiopathic Hypercalciuria · Diagnostic Cutoffs & Dietary Trap',
    difficulty: 'FELLOWSHIP',
    stem: 'A 6-year-old girl presents with recurrent painless gross hematuria and episodic dysuria with sterile urine cultures. Her 24-hour urinary calcium excretion is 6.2 mg/kg/24 hr, spot urine Ca:Cr ratio is 0.34 mg/mg, and serum calcium, PTH, and creatinine are normal. Which management strategy is MOST appropriate?',
    options: [
      'Strict dietary calcium restriction (<300 mg/day) is the cornerstone of initial therapy to rapidly reduce urinary calcium excretion.',
      'Restrict dietary sodium (as urinary calcium parallels sodium excretion), maintain normal age-appropriate dietary calcium intake (avoiding calcium restriction due to growth and low bone mineral density risks), and initiate hydrochlorothiazide (1–2 mg/kg/day) ± potassium citrate if symptomatic hematuria/dysuria persists.',
      'Initiate oral furosemide (1 mg/kg/day) to flush calcium microcrystals from the collecting system.',
      'Diagnosis requires a spot urine Ca:Cr ratio >0.8 mg/mg in a 6-year-old child.',
      'Untreated idiopathic hypercalciuria never progresses to nephrolithiasis or osteopenia during childhood.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Hypercalciuria is defined as 24-hr urine calcium >4 mg/kg (or spot Ca:Cr >0.2 mg/mg in older children; normal may be up to 0.8 ONLY in infants <7 months). Dietary SODIUM restriction is essential because calciuria parallels natriuresis. Crucially, Nelson emphasizes that DIETARY CALCIUM RESTRICTION IS NOT RECOMMENDED (unless intake >250% RDA) because calcium is vital for linear growth, restriction fails to reliably cut calciuria, and hypercalciuric children already risk low bone mineral density! Oral thiazides (HCTZ 1–2 mg/kg/day) stimulate proximal/distal tubular calcium reabsorption (monitor K⁺), and potassium citrate helps when hypocitraturia/low urine pH coexist. Option C is harmful because loop diuretics (furosemide) WORSEN hypercalciuria and cause nephrocalcinosis!',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 562.4, p. 3212',
  },
  {
    id: 'sba_hypercalciuria_2',
    caseId: 'case_hypercalciuria',
    topicTag: 'Hypercalciuria · Secondary Syndromes & Dent Disease',
    difficulty: 'BOARD_HARD',
    stem: 'A 5-year-old boy with severe hypercalciuria (8.5 mg/kg/day) also exhibits marked low-molecular-weight proteinuria (β2-microglobulinuria), nephrocalcinosis, and hypophosphatemic rickets, WITHOUT metabolic acidosis or ocular cataracts. Which inherited tubular disorder BEST explains his phenotype?',
    options: [
      'Gitelman syndrome (SLC12A3), characterized by severe hypercalciuria and hypomagnesemia.',
      'Dent disease (X-linked recessive CLCN5 pathogenic variant affecting the Cl⁻/H⁺ antiporter ClC-5), characterized by LMW proteinuria, hypercalciuria, nephrocalcinosis, and rickets typically without proximal RTA or extrarenal features.',
      'Isolated autosomal recessive proximal RTA (SLC4A4/NBC1), characterized by band keratopathy and basal ganglia calcification.',
      'Oculocerebrorenal syndrome of Lowe (OCRL1), which requires absence of cataracts and normal neurodevelopment.',
      'Classic Bartter syndrome Type III (CLCNKB), which presents with hyperkalemic metabolic acidosis.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Dent disease (X-linked proximal tubulopathy, ~50–60% CLCN5, ~15% OCRL1 "Dent 2") classically causes LMW proteinuria, hypercalciuria, nephrocalcinosis/nephrolithiasis, hypophosphatemic rickets, and progressive CKD, typically WITHOUT proximal RTA or extrarenal features (distinguishing it from Lowe syndrome, which has congenital cataracts and developmental delay). Option A is wrong because Gitelman syndrome causes HYPOCALCIURIA. Option C causes severe pRTA and ocular defects without Dent phenotype. Option D contradicts Lowe’s hallmark congenital cataracts/developmental delay. Option E causes hypokalemic metabolic alkalosis, not hyperkalemic acidosis.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 562.4, p. 3212 & Ch. 571.3, p. 3242',
  },

  // 18. case_arpkd — Autosomal Recessive PKD (Ch. 563.2, pp. 3213–3215)
  {
    id: 'sba_arpkd_1',
    caseId: 'case_arpkd',
    topicTag: 'ARPKD / CHF · Genetics, Dual-Organ Pathology & Imaging',
    difficulty: 'FELLOWSHIP',
    stem: 'A full-term neonate born after a pregnancy complicated by severe oligohydramnios presents with Potter sequence, respiratory distress, severe systemic hypertension, and huge bilateral smooth flank masses. Renal ultrasonography shows markedly enlarged (9.5 cm), diffusely hyperechogenic kidneys with complete loss of corticomedullary differentiation. Parental renal ultrasounds are normal. Which statement is MOST accurate?',
    options: [
      'The causative gene PKD1 on chromosome 16p encodes polycystin-1 and produces macrocysts arising along all nephron segments.',
      'ARPKD is caused by biallelic PKHD1 variants (encoding fibrocystin), histologically features radially oriented dilated collecting ducts plus universal microscopic hepatic ductal plate malformation (congenital hepatic fibrosis/Caroli disease), and ~25–30% die perinatally primarily from pulmonary hypoplasia.',
      'Oliguria and acute renal failure are the most common cause of death in the first week of life, whereas hypertension rarely develops before school age.',
      'Genetic testing for PKHD1 has 100% sensitivity with zero false-negative rate, and identical variants produce identical severity within a family.',
      'Liver involvement occurs in <10% of ARPKD patients microscopically, so portal hypertension and ascending cholangitis are exceedingly rare.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: ARPKD (incidence 1:20,000, carrier rate 1:70) results from biallelic PKHD1 variants (encoding fibrocystin), causing fusiform dilation of COLLECTING DUCTS radiating from medulla to cortex ("salt-and-pepper" hyperechogenic nephromegaly) and universal microscopic ductal plate abnormality (congenital hepatic fibrosis/Caroli syndrome -> portal HTN, varices, hypersplenism/thrombocytopenia, ascending cholangitis). Perinatal mortality (~25–30%, linked to truncating variants) is driven predominantly by pulmonary hypoplasia; survivors beyond year 1 have >80% 10-year survival. Option A describes ADPKD. Option C is backwards (oliguria/AKI are uncommon initially, while severe hypertension develops within the first few weeks of life). Option D is false (genetic testing has ~10% false-negative rate, and intrafamilial variability is marked). Option E is false (microscopic liver disease is universal, clinically evident in ~50% of newborns).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 563.2, pp. 3213–3214',
  },
  {
    id: 'sba_arpkd_2',
    caseId: 'case_arpkd',
    topicTag: 'ARPKD · Neonatal Management & Dual Transplantation',
    difficulty: 'BOARD_HARD',
    stem: 'A 3-month-old infant with genetically confirmed ARPKD has massive nephromegaly compressing the diaphragm and stomach, causing ventilator dependence and severe feeding intolerance despite maximal medical therapy. Later in childhood, survivors frequently develop progressive ESKD alongside severe portal hypertension and recurrent cholangitis. Which surgical interventions are specifically supported by Nelson?',
    options: [
      'Percutaneous ethanol sclerotherapy of all renal collecting duct microcysts in the NICU.',
      'Unilateral or bilateral nephrectomy (with renal replacement therapy) when massive nephromegaly causes refractory respiratory failure or feeding intolerance, and consideration of combined (dual) kidney-liver transplantation in selected children with ESKD and severe portal hypertension/cholangitis.',
      'Prophylactic splenectomy at 6 months of age to prevent congenital hepatic fibrosis.',
      'Immediate initiation of tolvaptan (V2 receptor antagonist) as standard FDA-approved neonatal ARPKD therapy.',
      'Strict avoidance of ACE inhibitors because renin-angiotensin blockade accelerates hepatic ductal plate fibrosis.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: In ARPKD infants with severe respiratory compromise or feeding intolerance from massive kidneys, unilateral or bilateral nephrectomy (prompting dialysis/RRT) may be life-saving. For children approaching ESKD with significant portal hypertension/recurrent cholangitis, dual kidney-liver transplantation is considered in selected centers to prevent post-kidney-transplant end-stage liver failure. Option A is anatomically impossible (innumerable millimeter-sized ectatic ducts). Option C does not treat hepatic fibrosis. Option D is investigated for ADPKD in adults, not standard neonatal ARPKD therapy. Option E is false: ACE inhibitors are first-line for ARPKD hypertension.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 563.2, p. 3214',
  },

  // 19. case_adpkd — Autosomal Dominant PKD (Ch. 563.3, pp. 3214–3217)
  {
    id: 'sba_adpkd_1',
    caseId: 'case_adpkd',
    topicTag: 'ADPKD · Genotype-Phenotype & Screening Limitations',
    difficulty: 'FELLOWSHIP',
    stem: 'A 14-year-old boy undergoes abdominal ultrasonography after mild flank trauma and is found to have enlarged kidneys with multiple bilateral cortical and medullary macrocysts plus a small hepatic cyst. Neither parent reports a history of kidney disease. Which statement regarding ADPKD genetics, diagnosis, and screening is MOST accurate?',
    options: [
      'Absence of a known family history rules out ADPKD because de novo variants do not occur in PKD1 or PKD2.',
      'PKD1 variants (chromosome 16p, ~85% of cases) cause more severe and earlier-onset ESKD than PKD2 variants (chromosome 4q, ~10–15%); 8–10% of cases are de novo, parental renal ultrasonography is crucial, and a normal ultrasound before age 20 does NOT exclude ADPKD (normal in up to 20% by age 20).',
      'PKD2 variants carry a worse renal prognosis (median ESKD ~55 years) than truncating PKD1 variants (median ESKD ~79 years).',
      'Normal renal function during childhood is unusual in ADPKD, with >80% reaching ESKD before age 18.',
      'Cysts in ADPKD originate exclusively from the distal collecting ducts and never involve the pancreas, spleen, or brain vasculature.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: ADPKD (1:400–1:1,000, the most common hereditary kidney disease) is caused by PKD1 (~85%, chr 16p, polycystin-1; earlier ESKD ~55 yr truncating / ~67 yr non-truncating) and PKD2 (~10–15%, chr 4q, polycystin-2; milder, median ESKD ~79 yr), with 8–10% de novo variants and GANAB in rare PKD1/2-negative cases. Because children may be diagnosed before asymptomatic parents, parental renal USG is critical. Importantly, screening renal USG can remain normal in ≤20% of genetically affected individuals up to age 20 (<5% by age 30). Option A is false. Option C swaps PKD1 and PKD2 severity. Option D is false (>80% of older children with ADPKD maintain normal renal function through childhood). Option E describes ARPKD collecting ducts; ADPKD cysts arise along the ENTIRE nephron and affect liver, pancreas, spleen, ovaries, mitral valve (~12%), and intracranial arteries.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 563.3, pp. 3214–3217 & Table 563.1',
  },
  {
    id: 'sba_adpkd_2',
    caseId: 'case_adpkd',
    topicTag: 'ADPKD · Intracranial Aneurysm & Contiguous Gene Syndrome',
    difficulty: 'BOARD_HARD',
    stem: 'Which pair of statements regarding extrarenal screening and syndromic mimics of ADPKD is MOST accurate according to Nelson?',
    options: [
      'Annual cerebral MR angiography beginning at age 5 is recommended for all children with ADPKD regardless of family history; contiguous deletion of PKD1 and TSC2 causes mild adult-onset cysts.',
      'Initial cerebral MR angiography is generally recommended around age 18 in asymptomatic patients with a family history of ADPKD and intracranial aneurysms (overall prevalence ~9–15%); contiguous gene deletion of adjacent TSC2 and PKD1 on chromosome 16p produces severe early-onset PKD progressing to ESKD before age 30 alongside tuberous sclerosis.',
      'ACE inhibitors are contraindicated in ADPKD hypertension because they stimulate intracellular cAMP and accelerate cyst growth.',
      'Caffeine and high-salt diet have been shown to slow cyst enlargement by suppressing vasopressin release.',
      'Oro-facial-digital syndrome type 1 (OFD1) presents predominantly with severe PKD in newborn males.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Intracranial saccular aneurysms occur in ~9–15% of ADPKD patients (segregating in families); most nephrologists recommend initial MRA screening around age 18 in asymptomatic patients with a positive family history of aneurysms/SAH. Because TSC2 and PKD1 sit adjacently on 16p, a contiguous gene deletion causes severe polycystic kidneys with ESKD before age 30 plus tuberous sclerosis features (Table 563.1). Option C is false (ACE inhibitors/ARBs are the agents of choice for ADPKD BP control). Option D is opposite: obesity, excess dietary salt/protein, caffeine, and smoking ACCELERATE progression (caffeine increases cAMP). Option E is false: OFD1 is X-linked dominant and embryonically LETHAL in males, causing PKD in females.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 563.3, pp. 3216–3217 & Table 563.1',
  },

  // 20. case_hemorrhagic_cystitis — Hemorrhagic Cystitis (Ch. 564.2, p. 3218)
  {
    id: 'sba_hc_1',
    caseId: 'case_hemorrhagic_cystitis',
    topicTag: 'Hemorrhagic Cystitis · Etiology & Cyclophosphamide Prophylaxis',
    difficulty: 'FELLOWSHIP',
    stem: 'A 10-year-old boy undergoing hematopoietic stem cell transplantation conditioned with high-dose cyclophosphamide develops painful gross hematuria with large blood clots, dysuria, and suprapubic tenderness. Urine microscopy shows isomorphic RBCs without RBC casts, and bacterial urine culture is sterile. Which statement regarding etiology and prevention is MOST accurate?',
    options: [
      'Giving oral cyclophosphamide at bedtime with fluid restriction minimizes urothelial exposure to acrolein.',
      'Mesna disulfide inactivates toxic urinary cyclophosphamide metabolites, oral cyclophosphamide should be dosed in the morning with aggressive hydration all day, and late-onset hemorrhagic cystitis in immunosuppressed BMT recipients is strongly linked to reactivation of latent polyoma BK virus (as well as adenovirus types 11 and 21).',
      'Presence of large blood clots with dysuria strongly indicates a glomerular source of bleeding such as IgA nephropathy.',
      'Prophylactic systemic anticoagulation with heparin is recommended to dissolve intravesical blood clots.',
      'Viral hemorrhagic cystitis due to adenovirus typically persists for 6–8 weeks despite hydration.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Cyclophosphamide-induced chemical hemorrhagic cystitis is prevented by hyperhydration, bladder washes, and mesna disulfide (which binds and detoxifies urotoxic urinary metabolites like acrolein); oral cyclophosphamide should be given in the MORNING followed by vigorous daytime hydration (never at bedtime, when concentrated toxic urine pools overnight). In immunosuppressed pediatric BMT recipients, latent polyoma BK virus reactivation (and adenovirus serotypes 11 & 21 or influenza A) is a major cause of severe hemorrhagic cystitis. Option C is wrong (clots, dysuria, bright red urine, and normal RBC morphology signify LOWER urinary tract bleeding). Option D would cause catastrophic bladder hemorrhage. Option E is false (viral hemorrhagic cystitis typically resolves within 1 week).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 564.2, p. 3218 & Ch. 558, p. 3184',
  },
  {
    id: 'sba_hc_2',
    caseId: 'case_hemorrhagic_cystitis',
    topicTag: 'Hemorrhagic Cystitis · Acute Management & Complications',
    difficulty: 'BOARD_HARD',
    stem: 'In a child with severe hemorrhagic cystitis passing dense clots with falling hemoglobin and progressive inability to void, what is the MOST appropriate escalation strategy?',
    options: [
      'Restrict IV fluids to reduce urine volume and allow bladder mucosal clots to tamponade bleeding.',
      'Combine intensive IV hydration, forced diuresis, analgesia, and spasmolytic agents, with prompt urologic consultation for continuous bladder irrigation/clot evacuation if conservative therapy fails or lower urinary tract obstruction develops.',
      'Initiate high-dose IV pulse methylprednisolone and plasmapheresis immediately.',
      'Administer empiric broad-spectrum aminoglycosides as definitive therapy for BK polyomavirus cystitis.',
      'Perform urgent percutaneous kidney biopsy to exclude crescentic glomerulonephritis.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Nelson Ch. 564.2 specifies that treatment of hemorrhagic cystitis consists of intensive IV hydration, forced diuresis, analgesia, and spasmolytic drugs—with early urology consultation for more invasive measures (e.g., 3-way Foley continuous irrigation/clot evacuation/cystoscopy) when bleeding causes obstruction or fails conservative care. Option A is dangerous because fluid restriction promotes clot retention and postrenal AKI (Ch. 572.1 Table 572.2 lists hemorrhagic cystitis blood clots as a cause of postrenal AKI!). Options C, D, and E are inappropriate.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 564.2, p. 3218 & Ch. 572.1, p. 3243',
  },

  // 21. case_orthostatic_proteinuria — Orthostatic Proteinuria (Ch. 566.2, pp. 3220–3221)
  {
    id: 'sba_ortho_1',
    caseId: 'case_orthostatic_proteinuria',
    topicTag: 'Orthostatic Proteinuria · Diagnostic Protocol & Traps',
    difficulty: 'FELLOWSHIP',
    stem: 'An asymptomatic 13-year-old girl has 2+ proteinuria on two afternoon sports physicals. Blood pressure, physical examination, serum creatinine, and urine microscopy (no RBCs) are completely normal. Which collection protocol and criterion DEFINITIVELY confirm orthostatic (postural) proteinuria?',
    options: [
      'A single random afternoon spot urine protein:creatinine ratio <1.0 mg/mg without blood pressure checks.',
      'Complete bladder emptying immediately before bedtime, collecting the FIRST voided morning urine immediately upon arising for 3 consecutive days, demonstrating negative/trace dipstick and UPCR <0.2 mg/mg without hematuria.',
      'A 24-hour urine collection demonstrating >2.5 g/24 hr of protein excretion with normal serum albumin.',
      'First morning urine UPCR of 0.45 mg/mg with microscopic hematuria (12 RBCs/hpf) that rises to 1.2 mg/mg in the evening.',
      'Immediate empiric trial of oral lisinopril for 3 months followed by repeat afternoon dipstick testing.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Orthostatic proteinuria accounts for up to 60% of persistent proteinuria in school-age children and adolescents (upright excretion can rise 10-fold up to ~1,000 mg/24 hr). Definitive diagnosis requires STRICT technique: emptying the bladder fully before bed (to clear daytime upright urine!) and collecting the FIRST morning void immediately upon waking on 3 consecutive days showing negative/trace protein and UPCR <0.2 mg/mg with NO hematuria, hypertension, hypoalbuminemia, edema, or renal dysfunction. Option A misses postural variation. Option C exceeds the ~1 g/day ceiling of orthostatic proteinuria. Option D (first-morning UPCR >0.2 and hematuria) represents FIXED glomerular proteinuria requiring nephrology referral! Option E is unnecessary pharmacotherapy for a benign condition.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 566.2, pp. 3220–3221 & Fig. 566.1',
  },
  {
    id: 'sba_ortho_2',
    caseId: 'case_orthostatic_proteinuria',
    topicTag: 'Proteinuria Evaluation · Vascular & Dipstick Pitfalls',
    difficulty: 'BOARD_HARD',
    stem: 'Which anatomic mechanism has been implicated in orthostatic proteinuria, and which condition causes a FALSE-NEGATIVE urine dipstick result for clinically significant proteinuria?',
    options: [
      'Right renal artery fibromuscular dysplasia; alkaline urine (pH >8.0) causes false-negative dipstick protein.',
      'Partial left renal vein entrapment between the aorta and superior mesenteric artery (nutcracker phenomenon) in the upright lordotic posture; urine dipsticks primarily detect albumin and can yield FALSE-NEGATIVE results in tubular (low-molecular-weight) proteinuria, very dilute urine, or very acidic urine (pH <4.5).',
      'Congenital ureteropelvic junction obstruction; concentrated urine (specific gravity >1.025) causes false-negative dipstick protein.',
      'Bilateral renal vein thrombosis; pyuria and gross hematuria cause false-negative dipstick protein.',
      'Subepithelial immune complex deposition; prolonged dipstick immersion causes false-negative dipstick protein.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Altered renal hemodynamics and partial left renal vein compression (nutcracker phenomenon) in the upright lordotic position are proposed mechanisms of orthostatic proteinuria (Fig. 566.1 notes considering renal Doppler USG if nutcracker syndrome is suspected). Regarding dipstick chemistry (Ch. 565, p. 3219): dipsticks bind negatively charged ALBUMIN, so FALSE-NEGATIVE results occur with non-albumin proteins (tubular low-molecular-weight proteins like β2-microglobulin, Bence-Jones proteins), dilute urine, or low urine pH (<4.5). Conversely, alkaline urine (pH >7–8), high SG (>1.025), hematuria, pyuria, and prolonged immersion cause FALSE-POSITIVE dipstick readings (making Options A, C, D, and E wrong).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 565, p. 3219 & Ch. 566.2, pp. 3220–3221',
  },

  // 22. case_mcns — Minimal Change Nephrotic Syndrome (Ch. 567.1, pp. 3222–3231)
  {
    id: 'sba_mcns_1',
    caseId: 'case_mcns',
    topicTag: 'MCNS · KDIGO Regimen, Biopsy Rules & Immunization Safety',
    difficulty: 'FELLOWSHIP',
    stem: 'A 4-year-old boy presents with generalized periorbital and scrotal edema, ascites, UPCR 8.4 mg/mg, serum albumin 1.4 g/dL, total cholesterol 410 mg/dL, normal serum creatinine, normal C3/C4, and BP 96/58 mm Hg. Before starting corticosteroids, TB screening (IGRA) is negative. Which statement regarding initial management and immunizations is MOST accurate?',
    options: [
      'A kidney biopsy must be performed prior to starting steroids because 20% of children with MCNS have microscopic hematuria.',
      'Initiate single daily oral prednisone/prednisolone at 60 mg/m²/day (or 2 mg/kg/day, max 60 mg/day) for 4–6 weeks followed by alternate-day 40 mg/m² for 4–6 weeks (avoiding >12 weeks total initial therapy), administer PCV13/PPSV23 and annual inactivated influenza vaccine, and defer live vaccines until prednisone is <1 mg/kg/day or <2 mg/kg alternate days.',
      'Prolonging the initial steroid course to 24 weeks is proven to cut relapse rates in half without increasing steroid toxicity.',
      'Rapid IV infusion of 25% albumin (2 g/kg over 30 minutes) without diuretics should be given to every child with MCNS to normalize serum albumin.',
      'Routine statin therapy (atorvastatin) is strongly recommended during the first episode of steroid-sensitive MCNS.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Per Nelson Ch. 567.1 (KDIGO 2021), uncomplicated nephrotic syndrome in children aged 1–12 years without nephritic features is treated empirically without biopsy using prednisone/prednisolone 60 mg/m²/day (or 2 mg/kg/day, max 60 mg) for 4–6 weeks, then 40 mg/m² (or 1.5 mg/kg) alternate days for 4–6 weeks (evidence shows >12 weeks adds toxicity without improving outcomes). Give full pneumococcal (PCV13 + PPSV23) and annual inactivated influenza vaccines, and defer live vaccines (MMR, varicella) until prednisone <1 mg/kg daily or <2 mg/kg QOD (and live vaccines are strictly contraindicated on cyclophosphamide/CNIs). Option A is false (microscopic hematuria occurs in 20% of MCNS and alone is NOT a biopsy indication). Option C is false. Option D risks catastrophic pulmonary edema/heart failure/HTN (25% albumin 0.5–1 g/kg is infused SLOWLY + IV furosemide only for severe symptomatic edema with intravascular depletion). Option E is false (statins are not routinely indicated in pediatric MCNS).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 567.1, pp. 3228–3231',
  },
  {
    id: 'sba_mcns_2',
    caseId: 'case_mcns',
    topicTag: 'MCNS · Spontaneous Bacterial Peritonitis & Pathophysiology',
    difficulty: 'BOARD_HARD',
    stem: 'Ten days into his nephrotic episode, a 5-year-old boy with massive ascites develops fever (39.4°C), diffuse abdominal pain, rebound tenderness, and tachycardia. Why is he uniquely predisposed to spontaneous bacterial peritonitis (SBP), what peritoneal fluid finding supports the diagnosis, and what empiric IV therapy is indicated?',
    options: [
      'Predisposition is solely from corticosteroid-induced neutropenia; peritoneal WBC >50/μL is diagnostic; treat with oral amoxicillin.',
      'Urinary losses of IgG and complement factors (predominantly C3, C5, and alternative pathway factors B and D) impair opsonization of encapsulated organisms (especially Streptococcus pneumoniae and gram-negative bacilli); peritoneal WBC >250 cells/μL is highly suggestive of SBP; treat empirically with IV third-generation cephalosporin after drawing blood and peritoneal cultures.',
      'Urinary loss of fibrinogen causes mucosal bleeding and anaerobic bowel perforation; treat exclusively with metronidazole.',
      'Staphylococcus epidermidis accounts for >90% of pediatric nephrotic SBP; peritoneal fluid Gram stain must be positive before giving antibiotics.',
      'Overfill sodium retention via ENaC directly inactivates splenic macrophages; defer antibiotics until ascites resolves with furosemide.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Children with nephrotic syndrome have markedly increased susceptibility to encapsulated bacteria (especially S. pneumoniae) and gram-negative rods due to urinary loss of IgG plus complement components (C3, C5, alternative pathway factors B and D), impairing opsonization. Peritoneal fluid WBC >250 cells/μL strongly supports SBP. After obtaining blood and peritoneal cultures, prompt broad-spectrum IV therapy covering pneumococcus and gram-negative rods (commonly a third-generation cephalosporin such as ceftriaxone/cefotaxime) is mandatory. Option C is false (hepatic fibrinogen production actually INCREASES in nephrotic syndrome, contributing to hypercoagulability alongside urinary antithrombin III/protein S losses). Options A, D, and E are inaccurate and unsafe.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 567, pp. 3225, 3229',
  },

  // 23. case_srns_fsgs — Steroid-Resistant Nephrotic Syndrome / FSGS (Ch. 567.1, pp. 3226–3231)
  {
    id: 'sba_fsgs_1',
    caseId: 'case_srns_fsgs',
    topicTag: 'SRNS / FSGS · Definitions, Variants & First-Line Therapy',
    difficulty: 'FELLOWSHIP',
    stem: 'A 13-year-old boy fails to achieve remission (persistent UPCR 6.8 mg/mg, albumin 1.8 g/dL) after 4–6 weeks of full-dose daily prednisone. Renal biopsy demonstrates segmental tuft sclerosis with hyalinosis in 35% of glomeruli, IgM and C3 staining in sclerotic segments, and tubular atrophy. Which statement regarding SRNS/FSGS is MOST accurate?',
    options: [
      'Steroid resistance is defined only after 16 weeks of daily steroids; oral cyclophosphamide is the KDIGO first-line therapy for SRNS.',
      'FSGS accounts for ~80% of SRNS (and is the most common cause of ESKD in adolescents); initial therapy consists of a calcineurin inhibitor (cyclosporine or tacrolimus) plus RAAS blockade (ACEi/ARB) alongside genetic podocyte panel testing, and persistent non-remitting SRNS carries a ~50% risk of ESKD within 5 years.',
      'The collapsing variant of FSGS is most common in Caucasian children and carries the most favorable renal survival, whereas the tip variant rapidly progresses to ESKD.',
      'Genetic testing is low-yield in adolescent SRNS (0% positive rate), so only infants <1 year require podocyte gene panels.',
      'Once a child with FSGS receives a kidney transplant, disease recurrence is rare (<5%) because native glomeruli are no longer filtering.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Steroid resistance is defined as failure to remit after 4 weeks (4–6 weeks in KDIGO Fig. 567.4) of daily corticosteroid therapy; FSGS accounts for ~80% of SRNS and is the most common cause of adolescent ESKD. KDIGO recommends kidney biopsy, genetic testing (podocyte mutations found in 15–16% of school-age/adolescent SRNS in PodoNet!), calcineurin inhibitors (cyclosporine or tacrolimus) as initial therapy, and ACEi/ARB adjuncts. Unremitting SRNS/FSGS carries a 50% 5-year ESKD risk. Option C is backwards: the TIP variant (more common in Caucasians) has BETTER survival, whereas the COLLAPSING variant (more common in Black patients) progresses fastest to ESKD! Option E is dangerously wrong: primary FSGS recurs in 30–50% (up to 60% in Ch. 573) of kidney transplants due to a putative circulating permeability factor!',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 567.1, pp. 3223, 3228–3231 & Fig. 567.4',
  },
  {
    id: 'sba_fsgs_2',
    caseId: 'case_srns_fsgs',
    topicTag: 'FSGS & Nephrotic Immunosuppression · Pre-Transplant & Toxicity Rules',
    difficulty: 'BOARD_HARD',
    stem: 'Which clinical pearl regarding immunosuppressive toxicity or pre-transplant preparation in pediatric nephrotic syndrome/FSGS is CORRECT according to Nelson?',
    options: [
      'During oral cyclophosphamide therapy (2 mg/kg/day × 8–12 weeks), WBC counts should be checked monthly and held only if WBC <1,500/mm³; male gonadal toxicity does not occur below 600 mg/kg.',
      'In patients with primary FSGS who continue producing significant native urine protein prior to kidney transplantation, bilateral native nephrectomy or ureteral ligation is performed to enable immediate surveillance and early detection of post-transplant FSGS recurrence.',
      'Rituximab achieves >90% drug-free remission in multidrug-resistant (CNI + steroid-resistant) FSGS.',
      'Most children with SRNS who achieve remission on cyclosporine or tacrolimus remain permanently cured after stopping the calcineurin inhibitor.',
      'Autosomal dominant juvenile-adult FSGS is exclusively caused by biallelic NPHS1 (nephrin) variants.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Nelson Ch. 573 (p. 3255) explicitly states it is important to perform bilateral native nephrectomy or ureteral ligation in patients with primary FSGS producing significant native urine protein so that any post-transplant proteinuria immediately signals recurrent FSGS (which recurs in 30–60% and requires urgent intervention, e.g., plasmapheresis/cyclosporine). Option A is false: during cyclophosphamide therapy, WBC must be checked WEEKLY and held if WBC <5,000/mm³, and male oligospermia/azoospermia threshold is >250 mg/kg! Option C is false (rituximab achieves up to 80% 1-year remission in SDNS, but is much LESS effective in CNI/multidrug-resistant SRNS). Option D is false (most relapse upon CNI withdrawal). Option E is false (AD juvenile/adult FSGS involves ACTN4, TRPC6, INF2, LMX1B; NPHS1 is AR congenital NS).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 567.1, p. 3230 & Ch. 573, p. 3255',
  },

  // 24. case_congenital_ns — Congenital Nephrotic Syndrome Finnish Type (Ch. 567.3, p. 3232)
  {
    id: 'sba_cns_1',
    caseId: 'case_congenital_ns',
    topicTag: 'Congenital Nephrotic Syndrome · Genetics & Clinical Sequelae',
    difficulty: 'FELLOWSHIP',
    stem: 'A 3-week-old neonate delivered prematurely with a large placenta weighing 34% of birth weight presents with severe anasarca, serum albumin 0.9 g/dL, massive proteinuria, and elevated prenatal maternal/amniotic α-fetoprotein. Genetic testing identifies biallelic NPHS1 variants. Which statement regarding pathophysiology and management is MOST accurate?',
    options: [
      'A 6-week trial of high-dose oral prednisolone (2 mg/kg/day) plus cyclophosphamide induces remission in ~60% of Finnish-type congenital nephrotic syndrome.',
      'NPHS1 encodes the slit-diaphragm protein nephrin (histology shows radial dilation of proximal tubules); corticosteroids are ineffective, and management centers on daily IV albumin + diuretics, high-protein (3–4 g/kg) high-calorie nutrition, IVIG, levothyroxine (for urinary loss of thyroxine-binding globulin), antiproteinuric ACEi/indomethacin, and eventual nephrectomy/dialysis/transplantation.',
      'Hypothyroidism in congenital nephrotic syndrome results from an associated genetic defect in thyroid peroxidase rather than urinary protein losses.',
      'Denys-Drash syndrome (WT1) presents with congenital microcoria (fixed pinpoint pupils), whereas Pierson syndrome (LAMB2) presents with Wilms tumor and ambiguous genitalia.',
      'Secondary congenital nephrotic syndrome due to congenital syphilis never resolves with antimicrobial therapy and always requires bilateral nephrectomy.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Finnish-type CNS (NPHS1 encoding nephrin, AR; placenta >25% of infant birth weight; elevated prenatal AFP; radial proximal tubular dilation) is a structural slit-diaphragm genetic defect completely unresponsive to corticosteroids/immunosuppression! Management requires intensive supportive care: IV albumin + diuretics, high protein (3–4 g/kg) and high-calorie nutrition, regular IVIG (urinary IgG loss), thyroid hormone replacement (urinary TBG loss), anticoagulation vigilance (urinary antithrombin loss), pharmacological reduction of GFR/proteinuria with ACEi/ARB and indomethacin, or unilateral/bilateral nephrectomy (at age 1–2 yr, weight >7 kg) leading to dialysis and definitive kidney transplantation. Option C is false. Option D swaps Denys-Drash (WT1: DMS, ambiguous genitalia, Wilms tumor -> pre-transplant bilateral nephrectomy!) and Pierson (LAMB2: β2-laminin, bilateral microcoria). Option E is false (secondary CNS from syphilis can resolve with penicillin!).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 567.3, p. 3232 & Table 567.3, p. 3226',
  },
  {
    id: 'sba_cns_2',
    caseId: 'case_congenital_ns',
    topicTag: 'Congenital Nephrotic Syndrome · Syndromic Differentiation & Transplant',
    difficulty: 'BOARD_HARD',
    stem: 'In a European cohort of infants with congenital nephrotic syndrome (onset 0–3 months), 85% carry pathogenic variants in NPHS1, NPHS2, WT1, or LAMB2. Which statement regarding syndromic associations and post-transplant outcomes is MOST accurate?',
    options: [
      'Children with Denys-Drash syndrome (WT1) should retain their native kidneys during renal transplantation to preserve erythropoietin production.',
      'Galloway-Mowat syndrome is characterized by microcephaly, hiatal hernia, and congenital nephrotic syndrome; while Finnish-type CNS rarely recurs after transplant, a minority of NPHS1 recipients can develop de novo anti-nephrin antibodies causing post-transplant nephrotic syndrome.',
      'Congenital nephrotic syndrome is defined as nephrotic syndrome presenting anytime during the first 12 months of life.',
      'Patients with Pierson syndrome (LAMB2) have normal ocular findings because laminin-β2 is expressed exclusively in the glomerulus.',
      'Bilateral nephrectomy in Finnish-type CNS should be delayed until the child reaches 25 kg so adult-size allografts can be placed preemptively.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Galloway-Mowat syndrome pairs microcephaly + hiatal hernia + CNS. After kidney transplantation, Finnish-type CNS rarely recurs, EXCEPT that recipients with complete absence of native nephrin can mount de novo anti-nephrin antibodies against donor nephrin, mimicking recurrent nephrotic syndrome (Ch. 573, p. 3255). Option A is dangerously wrong: Denys-Drash patients MUST undergo bilateral native nephrectomy before transplantation due to extreme Wilms tumor risk! Option C is false: CNS is strictly defined as onset at birth or within the FIRST 3 MONTHS of life. Option D is false (LAMB2 is in glomerular AND ocular basement membranes -> bilateral microcoria). Option E is false (bilateral nephrectomy + PD is commonly performed at age 1–2 years, weight >7 kg; transplant typically once weight ≥8–10 kg).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 567.3, p. 3232 & Ch. 573, pp. 3254–3255',
  },

  // 25. case_prta_cystinosis — Proximal Type II RTA & Cystinosis / Fanconi (Ch. 569.1, pp. 3234–3238)
  {
    id: 'sba_prta_1',
    caseId: 'case_prta_cystinosis',
    topicTag: 'Proximal RTA & Fanconi · Cystinosis Diagnostics & Cysteamine Nuance',
    difficulty: 'FELLOWSHIP',
    stem: 'A 15-month-old fair-skinned, blond child presents with failure to thrive, polyuria, severe rickets, photophobia, serum HCO₃⁻ 12 mEq/L, Cl⁻ 114 mEq/L (anion gap 10), K⁺ 2.8 mEq/L, serum phosphorus 2.1 mg/dL, normoglycemic glycosuria, aminoaciduria, and urine pH 5.2 with a negative urine anion gap. Slit-lamp exam reveals corneal crystals. Which statement regarding diagnosis and therapy is MOST accurate?',
    options: [
      'Urine pH <5.5 excludes proximal (Type II) RTA and indicates distal (Type I) RTA.',
      'Confirmed by elevated leukocyte cystine content and biallelic CTNS variants (encoding lysosomal cystinosin); therapy requires Fanconi electrolyte/phosphate/high-dose bicarbonate replacement (up to 20 mEq/kg/day) PLUS lifelong oral cysteamine AND topical cysteamine eyedrops because oral cysteamine does not achieve adequate ocular tissue levels.',
      'Oral cysteamine alone clears corneal cystine crystals and reverses established Fanconi syndrome within 3 months.',
      'Base requirements in pRTA (2–4 mEq/kg/day) are lower than in dRTA because proximal tubular bicarbonate reclamation is intact.',
      'Vitamin D supplementation should be withheld during oral phosphate therapy in Fanconi rickets to avoid nephrocalcinosis.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Infantile nephropathic cystinosis (AR, CTNS encoding lysosomal cystine transporter cystinosin) is the classic inherited cause of Fanconi syndrome + pRTA. In pRTA, distal acidification is INTACT, so once serum HCO₃⁻ falls below the reduced proximal threshold, urine pH drops to <5.5 and the urine anion gap is NEGATIVE (unlike dRTA: pH >6.0, positive UAG). Diagnosis is confirmed by elevated leukocyte cystine content + CTNS genetics. Lifelong oral cysteamine (converts cystine to cysteine + cysteine-cysteamine heterodimer exiting lysosomes) delays ESKD, AND topical cysteamine eyedrops are REQUIRED because oral drug does not reach the avascular cornea! Option D is backwards: pRTA requires MASSIVE alkali doses (up to 20 mEq/kg/day, with fractional HCO₃⁻ excretion >10–15% on alkali), whereas dRTA needs only 2–4 mEq/kg/day. Option E is wrong: Nelson Ch. 569.4 notes Vitamin D IS required to offset secondary hyperparathyroidism induced by oral phosphate therapy.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 569.1, pp. 3234–3235, 3237–3238 & Table 569.4',
  },
  {
    id: 'sba_prta_2',
    caseId: 'case_prta_cystinosis',
    topicTag: 'Proximal RTA · Isolated Genetic & Acquired Causes',
    difficulty: 'BOARD_HARD',
    stem: 'A 3-year-old boy has persistent hyperchloremic non-anion gap metabolic acidosis (urine pH 5.1, fractional bicarbonate excretion 18% during alkali loading), NO glycosuria or phosphaturia, band keratopathy, congenital cataracts, glaucoma, dental enamel hypoplasia, and basal ganglia calcifications. Which gene and transporter are defective?',
    options: [
      'CTNS encoding the lysosomal cystine transporter cystinosin.',
      'SLC4A4 encoding the basolateral proximal tubular sodium-bicarbonate cotransporter NBC1 (isolated autosomal recessive pRTA with ocular abnormalities).',
      'OCRL1 encoding phosphatidylinositol polyphosphate 5-phosphatase (Lowe syndrome).',
      'ATP6V1B1 encoding the B1 subunit of collecting duct H⁺-ATPase.',
      'SLC4A1 encoding the basolateral Cl⁻/HCO₃⁻ anion exchanger in α-intercalated cells.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Isolated autosomal recessive pRTA (pure bicarbonate wasting WITHOUT Fanconi syndrome) is caused by pathogenic variants in SLC4A4 encoding the basolateral Na⁺-HCO₃⁻ cotransporter NBC1, presenting with severe ocular disease (band keratopathy, cataracts, glaucoma), short stature, dental enamel defects, intellectual impairment, and basal ganglia calcifications. Option A (CTNS) and Option C (OCRL1) cause full Fanconi syndrome (glycosuria, phosphaturia, aminoaciduria), which is absent here. Options D and E cause distal (Type I) RTA (urine pH >5.5, nephrocalcinosis, ± sensorineural deafness).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 569.1, pp. 3234–3235 & Table 569.1',
  },

  // 26. case_drta_nephrocalcinosis — Classic Distal Type I RTA (Ch. 569.2, pp. 3235–3238)
  {
    id: 'sba_drta_1',
    caseId: 'case_drta_nephrocalcinosis',
    topicTag: 'Distal (Type I) RTA · Pathophysiology of Nephrocalcinosis & UAG',
    difficulty: 'FELLOWSHIP',
    stem: 'A 2-year-old girl presents with severe failure to thrive, vomiting, polyuria, sensorineural hearing loss, and medullary nephrocalcinosis on renal ultrasound. Labs show serum Na⁺ 138, K⁺ 2.7, Cl⁻ 116, HCO₃⁻ 11 mEq/L, blood pH 7.21, urine pH 6.8, and urine electrolytes Na⁺ 48, K⁺ 32, Cl⁻ 50 mEq/L. Which mechanism explains her nephrocalcinosis and what genetic defect is MOST likely?',
    options: [
      'Urine anion gap is -30 mEq/L (negative), excluding dRTA; hypercalciuria results from primary proximal phosphate wasting.',
      'Urine anion gap is +30 mEq/L (positive, reflecting impaired distal NH₄⁺ excretion); chronic acidosis mobilizes bone calcium carbonate and impairs urinary citrate excretion (causing BOTH hypercalciuria and hypocitraturia in alkaline urine), and autosomal recessive dRTA with deafness is caused by ATP6V1B1 pathogenic variants.',
      'Because serum potassium is low, Type IV RTA (hypoaldosteronism) is the primary diagnosis.',
      'Nephrocalcinosis in dRTA is worsened by alkali replacement, so bicarbonate therapy must be avoided.',
      'Fractional bicarbonate excretion during alkali loading exceeds 15%, requiring 20 mEq/kg/day of sodium bicarbonate.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Urine anion gap = (UNa + UK) − UCl = (48 + 32) − 50 = +30 mEq/L (POSITIVE -> deficient ammoniagenesis/distal H⁺ excretion, confirming dRTA alongside urine pH >6.0 during severe acidosis). Chronic acid retention dissolves bone calcium carbonate (hypercalciuria + osteopenia) AND reduces urinary citrate (hypocitraturia), creating a perfect storm for calcium phosphate precipitation in alkaline urine (medullary nephrocalcinosis). Autosomal recessive dRTA WITH sensorineural deafness maps to ATP6V1B1 (rdRTA1; without deafness = ATP6V0A4; AD = SLC4A1). Option D is opposite: adequate bicarbonate (2–4 mEq/kg/day) REVERSES bone dissolution and hypercalciuria! Option E describes pRTA (in dRTA, FE_HCO3 is only 2–5%).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 569.2, pp. 3236–3238 & Tables 569.2, 569.4',
  },
  {
    id: 'sba_drta_2',
    caseId: 'case_drta_nephrocalcinosis',
    topicTag: 'RTA Differential · Type IV RTA vs Diarrheal Acidosis Pitfall',
    difficulty: 'BOARD_HARD',
    stem: 'A 4-month-old boy with a history of posterior urethral valves and recent acute pyelonephritis has serum Na⁺ 131, K⁺ 6.5, Cl⁻ 112, HCO₃⁻ 13 mEq/L, normal serum creatinine (0.4 mg/dL), and elevated urinary Na⁺ with inappropriately low urinary K⁺. Which diagnosis and mechanism explain these findings?',
    options: [
      'Classic distal (Type I) RTA caused by medullary sponge kidney.',
      'Hyperkalemic (Type IV) RTA caused by acquired renal tubular aldosterone unresponsiveness (secondary pseudohypoaldosteronism) from obstructive uropathy/pyelonephritis, where hyperkalemia further suppresses ammoniagenesis and H⁺ excretion.',
      'Proximal (Type II) RTA secondary to transient infantile bicarbonate wasting.',
      'Bartter syndrome Type II presenting with late-onset metabolic acidosis.',
      'Traumatic heel-stick artifact—no evaluation is warranted because creatinine is normal.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Nelson Ch. 569.3 highlights that in children, aldosterone UNRESPONSIVENESS (pseudohypoaldosteronism) is a more common cause of Type IV RTA than adrenal insufficiency—occurring transiently during acute pyelonephritis or urinary obstruction, or chronically in obstructive uropathy (e.g., PUV), even when serum creatinine/GFR is normal! Lack of aldosterone effect impairs collecting duct K⁺ secretion (hyperkalemia) and H⁺-ATPase function, and hyperkalemia itself inhibits renal ammoniagenesis. Urine shows salt wasting (high UNa) and inappropriately low UK. Option E notes a real pre-analytic pitfall (traumatic heel-stick can artifactually raise K⁺/lower HCO₃⁻), but here clinical context (PUV + UTI) and urine salt wasting confirm true Type IV RTA.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 569.3, pp. 3236–3238',
  },

  // 27. case_xlinked_ndi — X-Linked Congenital NDI (Ch. 570, pp. 3238–3239)
  {
    id: 'sba_ndi_1',
    caseId: 'case_xlinked_ndi',
    topicTag: 'Congenital NDI · Diagnostic Thresholds & Water Deprivation Safety',
    difficulty: 'FELLOWSHIP',
    stem: 'A 3-month-old male infant presents with recurrent unexplained fevers, irritability, constipation, massive wet diapers, and failure to thrive. Simultaneous labs reveal serum Na⁺ 156 mEq/L, serum osmolality 322 mOsm/kg, and urine osmolality 95 mOsm/kg. What is the NEXT most appropriate diagnostic step?',
    options: [
      'Perform a formal 8-hour inpatient water-deprivation test before giving vasopressin to confirm complete inability to concentrate urine.',
      'Do NOT perform a water-deprivation test (serum osmolality is already ≥290 mOsm/kg with dilute urine <290 mOsm/kg); administer intranasal vasopressin (10–20 μg) with hourly serum/urine osmolality checks for 4 hours to distinguish NDI from central DI, and assess for AVPR2 (X-linked, 90% of congenital NDI) variants.',
      'Administer a 20 mL/kg bolus of 3% hypertonic saline to stimulate hypothalamic osmoreceptors.',
      'A finding of bilateral hydronephrosis on renal ultrasound excludes congenital NDI and confirms posterior urethral valves.',
      'Obtain a kidney biopsy immediately to stain for aquaporin-1 in the proximal convoluted tubule.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Nelson Ch. 570 gives an explicit clinical rule: if simultaneous serum osmolality is already ≥290 mOsm/kg while urine osmolality is <290 mOsm/kg, a formal water-deprivation test is NOT necessary (and would be dangerously dehydrating!). Instead, proceed directly to vasopressin challenge (10–20 μg intranasally, monitoring urine/serum osmolality hourly × 4 hr) to distinguish central DI (responds) from NDI (no response). X-linked recessive AVPR2 variants account for 90% of congenital NDI (10% are AD/AR AQP2). Option D is a classic trap: massive lifelong polyuria in congenital NDI frequently produces NONOBSTRUCTIVE hydronephrosis on renal USG!',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 570, pp. 3238–3239',
  },
  {
    id: 'sba_ndi_2',
    caseId: 'case_xlinked_ndi',
    topicTag: 'Congenital NDI · Paradoxical Thiazide Therapy & Pharmacology',
    difficulty: 'BOARD_HARD',
    stem: 'Which long-term pharmacologic and nutritional regimen is MOST effective in reducing urine output and protecting neurodevelopment in a 6-month-old infant with X-linked congenital NDI?',
    options: [
      'High-protein, high-sodium formula plus loop diuretics (furosemide) to lower medullary osmolality.',
      'Unrestricted free water access (often requiring NG/G-tube night feedings), low-solute/low-sodium diet (human milk or Similac PM 60/40; Na⁺ <0.7 mEq/kg/day in older children), hydrochlorothiazide (2–3 mg/kg/day, inducing mild sodium depletion to boost proximal tubular water reabsorption) combined with amiloride (0.3 mg/kg/day), and indomethacin (2 mg/kg/day) if response is inadequate (monitoring eGFR closely).',
      'High-dose intranasal desmopressin (DDAVP) titrated upward until urine osmolality exceeds 600 mOsm/kg.',
      'Oral lithium carbonate to upregulate collecting duct aquaporin-2 trafficking.',
      'Strict free-water restriction overnight to prevent daytime and nighttime enuresis.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Treating NDI minimizes renal solute load (human milk or low-solute Similac PM 60/40; Na⁺ <0.7 mEq/kg/day) while guaranteeing abundant free water (often via NG/G-tube overnight to prevent hypernatremic brain injury). Paradoxically, THIAZIDE diuretics (HCTZ 2–3 mg/kg/day) + AMILORIDE (0.3 mg/kg/day, preventing hypokalemia and also blocking ENaC lithium entry in lithium-NDI!) reduce urine output by inducing mild ECF sodium contraction, enhancing proximal Na⁺/water reabsorption and decreasing distal water delivery. Indomethacin (2 mg/kg/day) provides additive antidiuresis via prostaglandin inhibition, but chronic NSAID use risks CKD and mandates close eGFR monitoring. Option C fails in V2R-defective X-linked NDI. Option D (lithium) CAUSES secondary NDI. Option E causes catastrophic hypernatremia.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 570, p. 3239',
  },

  // 28. case_bartter_syndrome — Bartter Syndrome Type I (Ch. 571.1, pp. 3240–3241)
  {
    id: 'sba_bartter_1',
    caseId: 'case_bartter_syndrome',
    topicTag: 'Bartter Syndrome · Subtype Genetics & Diagnostic Distinction',
    difficulty: 'FELLOWSHIP',
    stem: 'A 2-month-old former 31-week preterm infant (pregnancy complicated by severe maternal polyhydramnios) presents with recurrent dehydration, failure to thrive, BP 68/40 mm Hg, serum K⁺ 2.1 mEq/L, Cl⁻ 86 mEq/L, HCO₃⁻ 34 mEq/L, normal serum Mg²⁺, markedly elevated renin/aldosterone/prostaglandin E, hypercalciuria with medullary nephrocalcinosis, and HIGH urinary chloride (68 mEq/L). Which statement regarding Bartter subtypes and differential diagnosis is MOST accurate?',
    options: [
      'A high urinary chloride (>40 mEq/L) favors chronic surreptitious vomiting or cystic fibrosis rather than Bartter syndrome.',
      'Antenatal Bartter Type I (SLC12A1 / NKCC2, the furosemide-sensitive transporter) causes this classic hyperprostaglandin E phenotype; uniquely, Bartter Type II (KCNJ1 / ROMK) initially presents with transient neonatal HYPERKALEMIA and acidosis before transitioning to hypokalemic alkalosis, and Type IV (BSND / barttin) causes sensorineural deafness.',
      'Bartter syndrome is always accompanied by severe systemic hypertension due to markedly elevated renin and aldosterone.',
      'Pathogenic variants in the calcium-sensing receptor (CaSR) cause hypercalcemia and markedly elevated PTH.',
      'Renal biopsy demonstrating juxtaglomerular apparatus hyperplasia is mandatory before initiating electrolyte replacement.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Antenatal Bartter Type I (SLC12A1, NKCC2) mimics chronic loop-diuretic toxicity with polyhydramnios, prematurity, severe salt wasting, hypokalemic hypochloremic metabolic alkalosis, hypercalciuria/nephrocalcinosis, high urinary Cl⁻, and high PGE₂. Nelson Tables 571.1–571.2 emphasize two high-yield exam distinctions: Type II (KCNJ1/ROMK1) uniquely manifests with TRANSIENT HYPERKALEMIA and acidosis in the newborn period before evolving into hypokalemic alkalosis, and Type IV (BSND or CLCNKA+CLCNKB) features sensorineural deafness! Option A is reversed: chronic vomiting and cystic fibrosis have LOW urinary Cl⁻, whereas Bartter syndrome (and loop diuretic abuse) have HIGH urinary Cl⁻. Option C is false (BP is normal or low despite high renin/aldosterone). Option D is false (activating CaSR variants cause hypocalcemic hypercalciuria with SUPPRESSED PTH). Option E is false (biopsy is rarely required).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 571.1, pp. 3240–3241 & Tables 571.1–571.2',
  },
  {
    id: 'sba_bartter_2',
    caseId: 'case_bartter_syndrome',
    topicTag: 'Bartter Syndrome · Pharmacotherapy & Chronic Toxicity',
    difficulty: 'BOARD_HARD',
    stem: 'Which therapeutic principle and long-term renal hazard BEST characterize the medical management of infantile Bartter syndrome?',
    options: [
      'Potassium citrate is preferred over potassium chloride because chloride supplementation worsens metabolic alkalosis.',
      'High-dose potassium chloride (to correct concomitant Cl⁻ depletion), sodium supplementation, potassium-sparing diuretics (spironolactone), and prostaglandin inhibition (indomethacin) form the mainstay of care; however, chronic hypokalemia, nephrocalcinosis, and long-term indomethacin can lead to chronic interstitial nephritis and CKD in a minority of patients.',
      'Strict sodium restriction (<0.5 mEq/kg/day) is required to minimize distal potassium wasting.',
      'Oral loop diuretics should be added to reverse medullary nephrocalcinosis.',
      'Even with optimal therapy, normalization of serum potassium to >4.5 mEq/L is mandatory before hospital discharge in neonatal Bartter syndrome.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Treatment of Bartter syndrome centers on preventing dehydration and correcting hypokalemia with POTASSIUM CHLORIDE (specifically KCl—not citrate—to replenish chloride depletion!), high-sodium diet/supplements in infants, spironolactone, and indomethacin (prostaglandin synthetase inhibitor). Long-term, chronic hypokalemia, nephrocalcinosis, and chronic indomethacin can induce chronic tubulointerstitial nephritis and CKD. Option A is wrong (chloride is required to break alkalosis). Option C is dangerous in salt-wasting infants. Option D worsens the defect. Option E is false: Nelson explicitly notes that even with appropriate therapy, serum K⁺ may NOT fully normalize in neonatal Bartter syndrome.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 571.1, p. 3241',
  },

  // 29. case_gitelman_syndrome — Gitelman Syndrome (Ch. 571.2, pp. 3241–3242)
  {
    id: 'sba_gitelman_1',
    caseId: 'case_gitelman_syndrome',
    topicTag: 'Gitelman Syndrome · Transporter Defect & Biochemical Differentiation',
    difficulty: 'FELLOWSHIP',
    stem: 'A 15-year-old girl presents with chronic salt craving, nocturnal muscle cramps, carpopedal spasm, and intermittent dizziness, with no history of neonatal polyhydramnios or severe dehydration. Blood pressure is 98/62 mm Hg. Labs show K⁺ 2.6 mEq/L, Cl⁻ 92 mEq/L, HCO₃⁻ 32 mEq/L, Mg²⁺ 1.1 mg/dL, elevated urine Mg²⁺, and a very low spot urine Ca:Cr ratio of 0.02 mg/mg. Which defect and biochemical profile BEST explain her disorder?',
    options: [
      'Loss-of-function of NKCC2 in the thick ascending limb (furosemide-like), causing marked hypercalciuria and high prostaglandin E₂ excretion.',
      'Autosomal recessive loss-of-function in SLC12A3 encoding the thiazide-sensitive Na⁺-Cl⁻ cotransporter (NCCT) in the distal convoluted tubule—biochemically mimicking chronic thiazide use with hypokalemic alkalosis, hypomagnesemia (hypermagnesuria), and HYPOCALCIURIA.',
      'Gain-of-function in WNK1/WNK4 activating NCCT (Gordon syndrome), causing hypertension, hyperkalemia, and metabolic acidosis.',
      'Gain-of-function of ENaC in the collecting duct (Liddle syndrome), causing hypertension, hypokalemia, and suppressed aldosterone.',
      'Autosomal recessive CLDN10 variant, which uniquely causes hypokalemic alkalosis with normal-to-elevated serum magnesium.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Gitelman syndrome (AR, SLC12A3 encoding the thiazide-sensitive Na⁺-Cl⁻ cotransporter NCCT in the DCT) typically presents in late childhood/adolescence or adulthood with salt craving, cramps/tetany, and occasional hypotension. Unlike Bartter syndrome (loop-diuretic phenotype with hypercalciuria), Gitelman mimics CHRONIC THIAZIDE USE: hypokalemic hypochloremic metabolic alkalosis + HYPOMAGNESEMIA (from renal Mg²⁺ wasting) + HYPOCALCIURIA, with less prominent growth failure and normal PGE₂ excretion. Option C (Gordon/PHA-2) causes hypertension + hyperkalemic acidosis (treated with thiazides!). Option D (Liddle) causes hypertension + suppressed renin/aldosterone (treated with amiloride!). Option E (CLDN10) has normal/high serum Mg²⁺ rather than hypomagnesemia.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 571.2 & 571.3, pp. 3241–3242 & Tables 571.1–571.2',
  },
  {
    id: 'sba_gitelman_2',
    caseId: 'case_gitelman_syndrome',
    topicTag: 'Gitelman Syndrome · Management & EAST/SeSAME Differential',
    difficulty: 'BOARD_HARD',
    stem: 'How does the standard pharmacologic management of Gitelman syndrome differ from infantile Bartter syndrome, and which related syndrome shares the exact Gitelman electrolyte triad PLUS epilepsy, ataxia, and sensorineural deafness?',
    options: [
      'Gitelman requires mandatory high-dose indomethacin and IV sodium boluses; Dent disease adds epilepsy and ataxia.',
      'Gitelman therapy focuses on oral potassium and magnesium supplementation (sodium supplements and prostaglandin inhibitors/indomethacin are generally NOT necessary because volume depletion and PGE₂ elevation are absent); EAST/SeSAME syndrome (KCNJ10 / Kir4.1) pairs the Gitelman tubulopathy with epilepsy, ataxia, and sensorineural deafness.',
      'Gitelman is definitively cured by thiazide diuretics; Liddle syndrome adds epilepsy and sensorineural deafness.',
      'Magnesium supplementation is contraindicated in Gitelman syndrome because it suppresses renal potassium reabsorption.',
      'Indomethacin is first-line in Gitelman syndrome because urinary prostaglandin E levels are higher than in antenatal Bartter syndrome.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: In Gitelman syndrome, management centers on lifelong oral K⁺ and Mg²⁺ replacement (with SGLT2 inhibitors recently explored in adults for refractory hypomagnesemia); unlike antenatal Bartter syndrome, sodium supplementation and indomethacin are generally NOT required because severe volume depletion and PGE₂ overproduction are absent. EAST (Epilepsy, Ataxia, Sensorineural deafness, Tubulopathy) / SeSAME syndrome (AR KCNJ10 / Kir4.1) produces the identical hypokalemic, hypomagnesemic, hypocalciuric alkalosis plus neuro-otologic deficits (Tables 571.1–571.2). Option C is backwards (thiazides mimic Gitelman; thiazides treat Gordon syndrome). Option D is opposite (correcting Mg²⁺ is essential to correct refractory hypokalemia!).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 571.2, pp. 3241–3242 & Tables 571.1–571.2',
  },

  // 30. case_pediatric_ckd_mbd — Pediatric Stage 4 CKD with CKD-MBD & Anemia (Ch. 572.2 & 572.3)
  {
    id: 'sba_ckd_1',
    caseId: 'case_pediatric_ckd_mbd',
    topicTag: 'Pediatric CKD-MBD · Earliest Biomarker & ESCAPE BP Target',
    difficulty: 'FELLOWSHIP',
    stem: 'A 10-year-old boy with Stage 4 CKD (eGFR 22 mL/min/1.73 m² from congenital renal dysplasia) has height at −2.6 SD, hemoglobin 9.6 g/dL (TSAT 14%, ferritin 65 ng/mL), Ca²⁺ 8.2 mg/dL, PO₄³⁻ 6.8 mg/dL, intact PTH 410 pg/mL, 25-OH vitamin D 18 ng/mL, and HCO₃⁻ 17 mEq/L. Office BP is at the 85th percentile, while 24-hour ABPM MAP is at the 92nd percentile. Which statement is MOST accurate?',
    options: [
      'Serum phosphorus elevation in CKD Stage 4 is the earliest biochemical abnormality of CKD-MBD, preceding any change in FGF-23.',
      'Elevated FGF-23 is the earliest sign of altered osteocyte function (beginning as early as CKD Stage 2 despite normal Ca/PO₄/PTH); 24-hr ABPM is the gold standard to detect masked hypertension (present in up to 35% of predialysis CKD with 4-fold higher LVH risk), and per the ESCAPE trial, targeting 24-hr MAP <50th percentile using ACEi/ARB significantly slows CKD progression.',
      'Aluminum hydroxide phosphate binders and dietary protein restriction to 50% of DRI are recommended to protect bone growth and slow GFR decline in pediatric CKD.',
      'Erythropoiesis-stimulating agents (ESAs) should be started WITHOUT iron supplementation when TSAT is 14% and ferritin is 65 ng/mL.',
      'Recombinant human growth hormone (rHuGH) should be started immediately before correcting metabolic acidosis, malnutrition, and renal osteodystrophy.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Nelson Ch. 572.2 highlights three core fellowship pearls: (1) Elevated FGF-23 (suppressing 1α-hydroxylase) is the FIRST biochemical sign of CKD-MBD, appearing as early as Stage 2 even while Ca, PO₄, PTH, and 1,25(OH)₂D are still normal; (2) 24-hr ABPM is the gold standard, detecting masked hypertension in up to 35% of pediatric predialysis CKD (4× LVH risk); and (3) the ESCAPE trial proved targeting 24-hr MAP <50th percentile with ACEi/ARB lowers progression risk by 35%. Option C is doubly harmful: aluminum binders cause aluminum bone/neuro toxicity and MUST be avoided (use calcium-based or sevelamer), AND dietary protein restriction is NOT recommended in children with CKD (target ≥100% DRI for growth!). Option D is false: iron supplementation is required whenever TSAT ≤20% and ferritin ≤100 ng/mL, and ALL patients on ESAs require iron. Option E is false: rHuGH is initiated only if height <−2 SD or velocity <25% persists despite optimizing nutrition, acidosis (HCO₃⁻ ≥22), anemia, and CKD-MBD.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 572.2, pp. 3249–3252',
  },
  {
    id: 'sba_ckd_2',
    caseId: 'case_pediatric_ckd_mbd',
    topicTag: 'Pediatric ESKD · Dialysis Timing, Vascular Access & Immunizations',
    difficulty: 'BOARD_HARD',
    stem: 'As this child’s CKD approaches Stage 5 (eGFR 14 mL/min/1.73 m²), his family asks about planning for kidney replacement therapy, dialysis access, and vaccinations. Which counseling point is MOST accurate according to Nelson?',
    options: [
      'Initiating maintenance dialysis preemptively at a higher eGFR (~20 mL/min/1.73 m²) reduces mortality compared with maximizing medical management until eGFR <10–15 or uremic/fluid indications arise.',
      'The subclavian vein is the preferred central venous site for pediatric hemodialysis catheters to preserve internal jugular patency.',
      'Preemptive kidney transplantation (without prior dialysis, ~25% of pediatric transplants) offers the best long-term survival; when HD catheter access is required, the internal jugular vein is preferred over the subclavian vein (which causes subclavian stenosis preventing future ipsilateral AVF/AVG), and ALL live virus vaccines (MMR, varicella) must be completed BEFORE transplantation.',
      'Children ages 0–5 years with ESKD initiate maintenance dialysis predominantly with in-center hemodialysis (>85%) rather than peritoneal dialysis.',
      'Non-glomerular CKD (CAKUT) progresses faster than glomerular CKD (4.3 vs 1.5 mL/min/1.73 m²/year).',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Preemptive kidney transplantation is the preferred modality because every year on dialysis incrementally reduces patient and graft survival. For hemodialysis catheters, the INTERNAL JUGULAR vein is preferred because subclavian lines cause central venous stenosis that ruins future ipsilateral AV fistula/graft access. Live virus vaccines (MMR, varicella) MUST be given before transplantation (contraindicated post-transplant under immunosuppression). Option A is false: multiple studies show HIGHER mortality when initiating dialysis at higher eGFR; maximize conservative care until clinical indications/uremia/growth failure occur. Option D is reversed: 85% of infants/children 0–5 yr start with PERITONEAL DIALYSIS (while 50% of ≥13 yr start with HD). Option E is reversed: in CKiD, glomerular CKD progresses faster (4.3 vs 1.5 mL/min/1.73 m²/yr).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 572.2–572.3, pp. 3252–3253 & Ch. 573, pp. 3254–3256',
  },

  // 31. case_transplant_tcmr — Acute T-Cell-Mediated Kidney Allograft Rejection (Ch. 573, pp. 3253–3259)
  {
    id: 'sba_tcmr_1',
    caseId: 'case_transplant_tcmr',
    topicTag: 'Kidney Transplantation · TCMR Detection, Treatment & Drug Interactions',
    difficulty: 'FELLOWSHIP',
    stem: 'A 15-year-old boy (18 months post–deceased-donor kidney transplant on tacrolimus and MMF) admits to missing evening medication doses. His tacrolimus trough is 2.1 ng/mL, BP is 146/94 mm Hg, and creatinine rose from 0.9 to 1.9 mg/dL. Allograft biopsy confirms acute Banff Grade IIA T-cell–mediated rejection (TCMR) without C4d deposition or donor-specific antibodies. Which statement regarding pediatric rejection and post-rejection care is MOST accurate?',
    options: [
      'In very young children who received an adult-sized kidney, serum creatinine rises earlier and more dramatically than in adults, making hypertension and proteinuria unhelpful clues.',
      'Adolescents and young adults have the highest graft failure rates (peaking at 6.3 per 100 person-years at age 19, with up to 43% nonadherence); acute TCMR is treated with 3–5 days of high-dose IV steroids (10–30 mg/kg) plus optimized immunosuppression (thymoglobulin for steroid-resistant/high-grade TCMR), followed by 3–12 months of PJP (TMP-SMX), CMV (valganciclovir), and candidiasis prophylaxis—monitoring tacrolimus troughs closely if fluconazole is used.',
      'Plasmapheresis, IVIG, and bortezomib are required first-line for isolated C4d-negative TCMR rather than IV pulse corticosteroids.',
      'If plasma BK polyomavirus PCR rises rapidly during rejection follow-up, immunosuppression should be ESCALATED immediately to prevent BK nephropathy.',
      'Inhaled live-attenuated influenza vaccine is preferred over injectable inactivated influenza vaccine in kidney transplant recipients and their household contacts.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Adolescents/young adults have the worst graft survival (peaking at 6.3 failures/100 person-years at age 19; children <10 yr have the best!), driven largely by up to 43% medication nonadherence. Early acute TCMR is treated with 3–5 days of IV pulse steroids (10–30 mg/kg) + oral taper + adherence/regimen optimization (and rATG/thymoglobulin 1.5 mg/kg/day × 7–14 days if steroid-resistant/high-grade), followed by 3–12 months of TMP-SMX (PJP), valganciclovir (CMV), and nystatin/fluconazole prophylaxis—noting Nelson’s crucial warning that fluconazole inhibits CYP3A4 and spikes calcineurin inhibitor (tacrolimus) levels! Option A is backwards: small children with adult-sized kidneys have huge renal reserve, so severe TCMR can occur with LITTLE OR NO creatinine rise (making new HTN or proteinuria vital red flags!). Option C describes AMR therapy, not isolated TCMR. Option D is catastrophic: BK nephropathy is treated by REDUCING immunosuppression. Option E is strictly contraindicated (live inhaled flu vaccine must NOT be given to transplant recipients OR their household contacts/providers).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 573, pp. 3256–3259',
  },
  {
    id: 'sba_tcmr_2',
    caseId: 'case_transplant_tcmr',
    topicTag: 'Kidney Transplantation · Immunosuppression Pharmacogenetics & PTLD',
    difficulty: 'FELLOWSHIP',
    stem: 'Which statement regarding pediatric kidney transplant immunosuppression pharmacology, pharmacogenetics, and malignancy risk is MOST accurate according to Nelson?',
    options: [
      'Patients expressing CYP3A5 (80–90% of patients of African ancestry vs 20–30% of Caucasian ancestry) metabolize tacrolimus faster and often require nearly TWICE the standard tacrolimus dose; belatacept is avoided in EBV-naïve pediatric recipients due to an unacceptably high risk of PTLD (the most common cancer within 10 years post-transplant).',
      'Cyclosporine causes more new-onset diabetes after transplant (NODAT) and alopecia than tacrolimus, whereas tacrolimus causes more gingival hyperplasia and hypertrichosis.',
      'Mycophenolate mofetil (MMF) is safe in pregnancy and preferred over azathioprine in pregnant transplant recipients.',
      'MMF metabolism is accelerated by tacrolimus compared with cyclosporine, requiring higher MMF doses (900 mg/m²) when paired with tacrolimus.',
      'Within the first 10 years after pediatric kidney transplantation, cutaneous squamous cell carcinoma is more common than PTLD.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: Nelson Ch. 573 details that CYP3A5 expressers (80–90% of African descent vs 20–30% Caucasian) rapidly clear tacrolimus and often need nearly 2× higher doses. Belatacept (CTLA-4 Ig) carries an unacceptably high risk of post-transplant lymphoproliferative disorder (PTLD) in EBV-seronegative recipients (most children!), and PTLD (occurring in 1–5% of pediatric kidney recipients) is the MOST common malignancy within the first 10 years post-transplant. Option B swaps side-effect profiles (tacrolimus -> NODAT, tremor, alopecia; cyclosporine -> hypertrichosis, gingival hyperplasia, dyslipidemia). Option C is backwards (MMF is highly teratogenic requiring two forms of contraception; azathioprine is the pregnancy-safe alternative!). Option D is backwards (MMF clearance is SLOWER with tacrolimus, allowing LOWER dosing: 450 mg/m² vs 600 mg/m² with cyclosporine). Option E is wrong: PTLD dominates the first 10 years, while skin cancers (~15% by 15 years) dominate long-term adulthood.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 573, pp. 3256–3259',
  },
];
