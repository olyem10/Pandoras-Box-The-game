import { SbaQuestion } from '../types/clinical';

export const SBA_QUESTIONS_GLOMERULAR: SbaQuestion[] = [
  // 1. case_apsgn — Acute Poststreptococcal Glomerulonephritis (Ch. 559.4, pp. 3189–3192)
  {
    id: 'sba_apsgn_1',
    caseId: 'case_apsgn',
    topicTag: 'APSGN · Serology & Biopsy Kinetics',
    difficulty: 'FELLOWSHIP',
    stem: 'An 8-year-old boy develops cola-colored urine, periorbital edema, and blood pressure of 142/94 mm Hg 4 weeks after crusted impetigo on his shins. Serum C3 is 24 mg/dL, C4 is normal, and ASO titer is within normal limits. Which statement is MOST accurate regarding his diagnostic workup and follow-up?',
    options: [
      'A normal ASO titer excludes poststreptococcal etiology and mandates immediate renal biopsy for C3 glomerulopathy.',
      'Anti-DNase B is the single most sensitive serologic test for cutaneous streptococcal infection, and renal biopsy is deferred unless low C3 persists beyond 8–10 weeks.',
      'Prompt administration of a 10-day course of oral penicillin V accelerates glomerular healing and shortens the duration of hypocomplementemia.',
      'Persistence of isolated microscopic hematuria at 9 months post-onset is an absolute indication for renal biopsy to exclude chronic glomerulonephritis.',
      'Depression of both C3 and C4 is required to diagnose acute poststreptococcal glomerulonephritis because immune injury proceeds exclusively via the classical pathway.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Following streptococcal pyoderma (impetigo), the ASO titer rarely rises because skin lipids inhibit streptolysin O; anti-deoxyribonuclease B (anti-DNase B) is the single best antibody titer for cutaneous GAS infection. Serum C3 is depressed in >90% of APSGN cases (while C4 is typically normal or only mildly depressed, reflecting predominantly alternative pathway activation) and returns to normal within 8–10 weeks; persistent hypocomplementemia beyond 2 months is a key indication for biopsy (to exclude MPGN/C3GN or lupus). Option A is false because a negative ASO is expected after impetigo. Option C is false because systemic penicillin limits community spread of nephritogenic strains (e.g., M49) but does not alter the natural history of APSGN. Option D is false because microscopic hematuria commonly persists for 1–2 years despite complete recovery (>95% of children). Option E is false because C4 is typically normal in APSGN.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.4, pp. 3189–3192',
  },
  {
    id: 'sba_apsgn_2',
    caseId: 'case_apsgn',
    topicTag: 'APSGN · Severe Neurologic Complication',
    difficulty: 'BOARD_HARD',
    stem: 'A 7-year-old girl hospitalized on day 3 of acute poststreptococcal glomerulonephritis suddenly develops severe occipital headache, cortical blindness, and a generalized tonic-clonic seizure. Her blood pressure is 162/108 mm Hg (baseline 96/60 mm Hg), serum sodium is 137 mEq/L, and serum creatinine is 1.4 mg/dL. Which pathophysiology and imaging finding BEST explain this presentation?',
    options: [
      'Immune-complex cerebral vasculitis causing bilateral frontal lobe ischemic infarctions on diffusion-weighted MRI.',
      'Posterior reversible encephalopathy syndrome (PRES) driven by acute relative hypertension, showing hyperintense parieto-occipital T2/FLAIR white matter lesions.',
      'Dilutional hyponatremic cerebral edema causing diffuse transtentorial herniation visible on non-contrast head CT.',
      'Uremic encephalopathy triggered by rapid retention of urea nitrogen requiring emergent hemodialysis before antihypertensive therapy.',
      'Hypercoagulable superior sagittal sinus thrombosis resulting from urinary loss of antithrombin III.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Hypertensive encephalopathy occurs in up to 10% of children with APSGN and depends not only on absolute blood pressure but on the magnitude and rapidity of rise above baseline. Brain MRI demonstrates posterior reversible encephalopathy syndrome (PRES) with characteristic T2/FLAIR hyperintensities in the parieto-occipital regions. Option A is incorrect because APSGN does not cause CNS vasculitis. Option C is excluded by the normal serum sodium (137 mEq/L). Option D is wrong because mild creatinine elevation (1.4 mg/dL) does not produce uremic seizures, and immediate BP reduction (IV nicardipine/labetalol plus loop diuretics) is urgent. Option E describes a complication of nephrotic syndrome, which occurs in <5% of APSGN cases.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.4, pp. 3190–3192',
  },

  // 2. case_iga_nephropathy — IgA Nephropathy (Ch. 559.1, pp. 3187–3188)
  {
    id: 'sba_igan_1',
    caseId: 'case_iga_nephropathy',
    topicTag: 'IgA Nephropathy · Pathogenesis & Biomarkers',
    difficulty: 'FELLOWSHIP',
    stem: 'A 13-year-old boy presents with his third episode of painless tea-colored urine starting 36 hours after a viral coryza. Serum C3 and C4 are normal, BP is 128/82 mm Hg, eGFR is 78 mL/min/1.73 m², and 24-hour urine protein is 1.6 g/day. Serum total IgA level is normal. Which statement BEST reflects the pathogenesis and clinical evaluation of his condition?',
    options: [
      'A normal serum total IgA concentration rules out IgA nephropathy and points instead toward X-linked Alport syndrome.',
      'The disease is initiated by excessive circulating poorly galactosylated IgA1 recognized by autoantibodies, and serum total IgA is elevated in only ~50% of pediatric cases.',
      'Routine tonsillectomy is recommended as first-line disease-modifying therapy in all children with recurrent synpharyngitic gross hematuria regardless of tonsillar infection.',
      'Addition of cyclophosphamide or azathioprine to ACE inhibitor therapy is proven to prevent progression in non-crescentic childhood IgA nephropathy.',
      'If end-stage kidney disease eventually develops, kidney transplantation is contraindicated because allograft loss from recurrent IgA nephropathy exceeds 80%.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: IgA nephropathy is initiated by galactose-deficient (poorly galactosylated) IgA1 forming immune complexes with IgG/IgA autoantibodies that deposit in the glomerular mesangium with C3. Crucially, serum total IgA is elevated in only ~50% of children, so a normal level never rules out the diagnosis—renal biopsy showing dominant mesangial IgA on IF is required. Option A is false for this reason. Option C is false because Nelson explicitly states tonsillectomy is NOT recommended in the absence of significant recurrent tonsillitis. Option D is false because cyclophosphamide and azathioprine have not proven effective in standard IgA nephropathy (RAS blockade is first-line, with corticosteroids added if proteinuria persists with GFR >60). Option E is false because although histologic recurrence after transplant is common (~50%), actual allograft loss occurs in only 15–30%.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.1, pp. 3187–3188',
  },
  {
    id: 'sba_igan_2',
    caseId: 'case_iga_nephropathy',
    topicTag: 'IgA Nephropathy · Prognostic Stratification',
    difficulty: 'BOARD_HARD',
    stem: 'Which combination of clinicopathologic findings at presentation carries the HIGHEST risk of progression to chronic kidney disease in a pediatric patient with biopsy-proven IgA nephropathy?',
    options: [
      'Recurrent episodes of gross hematuria within 24 hours of viral URI with normal blood pressure and proteinuria <500 mg/day.',
      'Elevated serum total IgA level with focal segmental mesangial proliferation and absence of interstitial fibrosis.',
      'Persistent hypertension, declining eGFR, persistent proteinuria >1 g/day, diffuse mesangial proliferation, and tubulointerstitial fibrosis.',
      'Isolated microscopic hematuria detected on school screening with normal C3 and mild segmental IgA mesangial staining.',
      'Co-deposition of C3 alongside mesangial IgA on immunofluorescence microscopy in a 9-year-old boy.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Poor prognostic indicators in childhood IgA nephropathy include persistent hypertension, diminished renal function (low eGFR), persistent/increasing significant proteinuria, and severe histologic lesions—specifically diffuse mesangial proliferation, extensive crescents, glomerulosclerosis, and diffuse tubulointerstitial inflammation/fibrosis. Option A (isolated synpharyngitic gross hematuria without proteinuria/HTN) actually correlates with a relatively favorable prognosis in children. Option B (serum IgA level) does not predict severity. Option D represents benign asymptomatic presentation. Option E (mesangial C3 co-deposition) is a routine diagnostic feature present in most IgA nephropathy biopsies and is not independently predictive of end-stage failure.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.1, pp. 3187–3188',
  },

  // 3. case_alport_syndrome — X-Linked Alport Syndrome (Ch. 559.2, pp. 3188–3189)
  {
    id: 'sba_alport_1',
    caseId: 'case_alport_syndrome',
    topicTag: 'Alport Syndrome · Genetics & Skin Biopsy Diagnostics',
    difficulty: 'FELLOWSHIP',
    stem: 'A 10-year-old boy has persistent microscopic hematuria, mild proteinuria (650 mg/day), bilateral high-frequency sensorineural hearing loss, and anterior lenticonus. His mother has intermittent microscopic hematuria and normal hearing. Which diagnostic statement is MOST accurate?',
    options: [
      'Congenital sensorineural hearing loss at birth is required to fulfill clinical criteria for X-linked Alport syndrome.',
      'Complete absence of type IV collagen α5-chain staining in epidermal basement membrane on skin biopsy in this boy—and mosaic/discontinuous staining in his mother—is pathognomonic for X-linked Alport syndrome and can preclude renal biopsy.',
      'Because his mother is a heterozygous carrier of a COL4A5 variant, her lifetime risk of end-stage kidney disease is negligible (<1%).',
      'Electron microscopy of the kidney in early childhood always demonstrates classic basket-weave GBM splitting and is never normal or uniformly thinned.',
      'Alport syndrome with diffuse esophageal leiomyomatosis is caused by biallelic pathogenic variants in COL4A3 and COL4A4 on chromosome 2.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: X-linked Alport syndrome (70–80% of cases, COL4A5) shows complete absence of α5(IV) collagen in the epidermal basement membrane of hemizygous males and a discontinuous (mosaic, due to lyonization) pattern in heterozygous females—a pathognomonic finding that can eliminate the need for renal biopsy. Anterior lenticonus is also pathognomonic. Option A is false because sensorineural hearing loss in Alport syndrome is NEVER congenital (it develops progressively, starting in high frequencies). Option C is false because female X-linked heterozygotes carry a significant risk of ESKD: 12% by age 40 and 30% by age 60, warranting routine screening. Option D is false because early pediatric renal biopsies can show completely normal GBM or uniform thinning alone, confounding differentiation from TBMD. Option E is false because Alport + diffuse leiomyomatosis results from contiguous deletion of COL4A5 and COL4A6 on the X chromosome.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.2, pp. 3188–3189',
  },
  {
    id: 'sba_alport_2',
    caseId: 'case_alport_syndrome',
    topicTag: 'Alport Syndrome · Post-Transplant Complication',
    difficulty: 'BOARD_HARD',
    stem: 'A 19-year-old male with X-linked Alport syndrome (COL4A5 truncating variant) who progressed to ESKD undergoes living-donor kidney transplantation. Four months post-transplant he develops abrupt gross hematuria, rapidly rising serum creatinine, and crescentic glomerulonephritis on allograft biopsy. What immunofluorescence finding and immunologic mechanism explain this complication?',
    options: [
      'Granular mesangial IgA deposition caused by recurrent primary Alport collagenopathy in the donor kidney.',
      'Continuous linear IgG staining along the allograft GBM due to de novo anti-GBM antibodies against wild-type α5(IV) collagen epitopes.',
      'Full-house granular capillary wall staining for IgG, IgA, IgM, C3, and C1q caused by tacrolimus-induced lupus.',
      'Pauci-immune necrotizing crescentic glomerulonephritis driven by PR3-ANCA autoantibodies.',
      'Isolated C3 ribbon-like intramembranous dense deposits from unmasking of C3 nephritic factor.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Alport syndrome itself does NOT recur in a kidney allograft because the donor kidney synthesizes normal type IV collagen. However, ~3–5% of transplant recipients—primarily males with X-linked Alport syndrome who reach ESKD before age 30 (often large COL4A5 deletions)—develop de novo anti-GBM glomerulonephritis because their immune system recognizes the normal α5(IV) collagen chain in the donor GBM as a foreign neoantigen, producing linear IgG deposition and rapid graft loss. Options A, C, D, and E describe unrelated glomerular diseases.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.2, p. 3189 & Ch. 573, p. 3255',
  },

  // 4. case_tbmd — Thin Basement Membrane Disease (Ch. 559.3, p. 3189)
  {
    id: 'sba_tbmd_1',
    caseId: 'case_tbmd',
    topicTag: 'TBMD · Collagen IV Genetics & Prognosis',
    difficulty: 'FELLOWSHIP',
    stem: 'A 9-year-old girl has persistent isolated microscopic hematuria on four urinalyses over 6 months. Her father and paternal aunt also have asymptomatic microscopic hematuria with normal renal function and normal hearing. Electron microscopy in her aunt previously showed isolated uniform thinning of the GBM. Which genetic counseling and follow-up statement is MOST accurate?',
    options: [
      'Thin basement membrane disease is exclusively caused by COL4A1 variants and guarantees lifelong benign renal function without monitoring.',
      'TBMD is most commonly caused by heterozygous pathogenic variants in COL4A3 or COL4A4; homozygous variants in these same genes cause autosomal recessive Alport syndrome, so periodic monitoring for proteinuria, hypertension, and eGFR decline remains necessary.',
      'Because there is no family history of deafness or kidney failure, autosomal recessive Alport syndrome is completely excluded in this child.',
      'Renal biopsy should be performed immediately in all asymptomatic children with benign familial hematuria to initiate early corticosteroid therapy.',
      'Normal audiometry at age 9 rules out both autosomal dominant and autosomal recessive collagen IV nephropathies.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: TBMD (benign familial hematuria) is caused by heterozygous pathogenic variants in COL4A3 or COL4A4 (encoding the α3 and α4 chains of type IV collagen). Homozygous or compound heterozygous variants in these exact same genes cause autosomal recessive Alport syndrome. Moreover, rare TBMD cases progress to significant proteinuria, hypertension, or CKD, so longitudinal monitoring of BP, urine protein, and creatinine throughout childhood and young adulthood is essential. Option A is false (COL4A1 causes HANAC syndrome, not TBMD). Option C is false because autosomal recessive Alport patients frequently lack a positive family history of renal failure or deafness! Option D is false (biopsy is usually not required in benign familial hematuria, and steroids are not indicated). Option E is false because Alport hearing loss can appear later in adolescence.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.3, p. 3189',
  },
  {
    id: 'sba_tbmd_2',
    caseId: 'case_tbmd',
    topicTag: 'Hematuria Evaluation · Stepwise Algorithm',
    difficulty: 'BOARD_HARD',
    stem: 'An asymptomatic 7-year-old boy has persistent isolated microscopic hematuria (>15 RBCs/hpf, no proteinuria, normal BP) on three urinalyses over 3 weeks. Urine culture is sterile, spot urine calcium:creatinine ratio is 0.11 mg/mg, and sickle screen is negative. Per Nelson’s diagnostic algorithm for persistent asymptomatic isolated microscopic hematuria, what is the NEXT most appropriate step?',
    options: [
      'Proceed directly to diagnostic cystoscopy under general anesthesia to exclude a subtle bladder hemangioma.',
      'Perform a voiding cystourethrogram (VCUG) to screen for occult vesicoureteral reflux.',
      'Screen first-degree relatives (parents and siblings) with urinalysis and consider renal/bladder ultrasonography.',
      'Obtain a 24-hour urine collection for oxalate and cystine before checking parental urinalyses.',
      'Perform percutaneous renal biopsy immediately because microscopic hematuria persisted >2 weeks.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: In Nelson Ch. 558 (Fig. 558.1), after confirming sterile urine culture, normal spot urine Ca:Cr ratio, and negative sickle prep (when indicated) in asymptomatic isolated microscopic hematuria, the next step is screening urinalyses of first-degree relatives (identifying benign familial hematuria/TBMD or Alport syndrome) alongside renal/bladder ultrasound and baseline serum creatinine/electrolytes. Option A is wrong because cystoscopy is unnecessary and costly in most pediatric hematuria unless a bladder mass or trauma/PUV is seen on ultrasound. Option B (VCUG) is reserved for UTI, renal scarring, hydroureter, or pyelocaliectasis. Option D is only indicated if crystalluria, stones, or nephrocalcinosis are present. Option E is premature; referral to pediatric nephrology is considered after >1 year of persistent isolated asymptomatic hematuria (earlier if proteinuria, HTN, or reduced eGFR develops).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 558, pp. 3185–3186',
  },

  // 5. case_membranous_nephropathy — Membranous Nephropathy (Ch. 559.5, pp. 3192–3193)
  {
    id: 'sba_mn_1',
    caseId: 'case_membranous_nephropathy',
    topicTag: 'Membranous Nephropathy · Antigens & Secondary Etiologies',
    difficulty: 'FELLOWSHIP',
    stem: 'A 14-year-old adolescent presents with nephrotic syndrome (UPCR 6.4, albumin 1.9 g/dL), microscopic hematuria, and normal serum C3 and C4. Kidney biopsy shows diffuse GBM thickening without cellular proliferation and subepithelial granular IgG and C3 deposits. Which statement regarding pediatric membranous nephropathy is MOST accurate?',
    options: [
      'In children, primary (idiopathic) membranous nephropathy is far more common than secondary membranous nephropathy.',
      'Positive serum anti-PLA2R autoantibodies noninvasively support primary idiopathic MN, whereas neonatal-onset MN is uniquely linked to maternal antibodies against neutral endopeptidase.',
      'Depression of serum C3 and CH50 is expected in primary anti-PLA2R-positive membranous nephropathy because of massive subepithelial immune complex formation.',
      'Thromboembolism—specifically renal vein thrombosis—is distinctly less common in membranous nephropathy than in minimal change nephrotic syndrome.',
      'Routine empiric prednisone without evaluating for hepatitis B, SLE, syphilis, or culprit drugs is the standard first step in pediatric membranous nephropathy.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Anti-phospholipase A2 receptor (PLA2R) antibodies provide a noninvasive marker differentiating primary idiopathic MN from secondary MN; in addition, childhood MN may involve anti-cationic bovine serum albumin antibodies, and neonatal MN is mediated by maternal antibodies against podocyte neutral endopeptidase. Option A is false: unlike adults, SECONDARY MN (SLE, chronic hepatitis B, congenital syphilis, malaria, penicillamine, gold) is far more common than primary MN in children. Option C is false: serum C3 and CH50 are NORMAL in primary MN (depressed C3 suggests secondary MN such as Class V lupus nephritis). Option D is false: renal vein thrombosis is PARTICULARLY common in membranous nephropathy. Option E is false: identifying and treating secondary causes is critical before immunosuppression.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.5, pp. 3192–3193',
  },
  {
    id: 'sba_mn_2',
    caseId: 'case_membranous_nephropathy',
    topicTag: 'Membranous Nephropathy · Pathogenesis & Natural History',
    difficulty: 'BOARD_HARD',
    stem: 'Which immunopathologic mechanism and expected long-term outcome (1–15 years after diagnosis) accurately characterize idiopathic membranous nephropathy in children?',
    options: [
      'Circulating immune complex trapping in the subendothelial space; >95% achieve spontaneous remission within 8 weeks.',
      'In situ immune complex formation on the subepithelial aspect of the GBM; approximately 40% achieve complete remission, 40% have persistent active disease, and 20% progress to chronic renal failure.',
      'Direct T-cell–mediated podocyte foot process effacement without immune deposits; 90% respond within 4 weeks of prednisone.',
      'Alternative complement pathway dysregulation with dense lamina densa transformation; 90% progress to ESKD within 5 years.',
      'Anti-GBM α3(IV) linear antibody binding; 75% stabilize only with emergent plasmapheresis.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: MN results from IN SITU immune complex formation on the subepithelial side of the GBM (provoking spike-like membrane thickening without proliferation). Retrospective pediatric series (1–15 years follow-up) report ~40% complete remission, ~40% ongoing active disease, and ~20% progression to chronic renal failure. Option A describes immune-complex MPGN and APSGN outcomes. Option C describes MCNS. Option D describes Dense Deposit Disease (MPGN Type II). Option E describes Goodpasture disease.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 557.3, p. 3182 & Ch. 559.5, p. 3193',
  },

  // 6. case_mpgn_c3gn — MPGN / C3 Glomerulopathy / DDD (Ch. 559.6, pp. 3193–3194)
  {
    id: 'sba_mpgn_1',
    caseId: 'case_mpgn_c3gn',
    topicTag: 'MPGN / C3 Glomerulopathy · Immunofluorescence & Complement',
    difficulty: 'FELLOWSHIP',
    stem: 'A 12-year-old girl presents with nephrotic-range proteinuria, microscopic hematuria, hypertension, and a serum C3 of 16 mg/dL that remains severely depressed 14 weeks after presentation, while serum C4 is normal. She has loss of subcutaneous fat over her face and upper trunk. Kidney biopsy shows a lobular MPGN pattern. Which combination of immunofluorescence, electron microscopy, and serologic factor is MOST likely?',
    options: [
      'IgG and C3 granular subendothelial deposits; classic mesangial interposition; positive anti-dsDNA antibody.',
      'Prominent C3 immunofluorescence with little or no immunoglobulin; ribbon-like electron-dense transformation of the lamina densa; positive C3 nephritic factor (anti-C3 convertase autoantibody).',
      'Dominant mesangial IgA and C3; subepithelial humps on EM; elevated anti-DNase B titer.',
      'Linear IgG along the GBM; absent electron-dense deposits; circulating anti-GBM antibody.',
      'Pauci-immune IF with fibrinoid necrosis and cellular crescents; normal C3; positive MPO-ANCA.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Partial lipodystrophy (loss of upper-body adipose tissue) combined with persistently low C3, normal C4, and MPGN histology is a classic Nelson association for Dense Deposit Disease (MPGN Type II, part of the C3 glomerulopathy spectrum). IF demonstrates prominent C3 with absent/minimal immunoglobulin (distinguishing C3GN/DDD from immune-complex MPGN Type I), EM shows dense intramembranous transformation of the lamina densa without discrete immune-complex deposits, and C3 nephritic factor (an autoantibody stabilizing C3 convertase of the alternative pathway) is frequently detected. Option A describes immune-complex MPGN/lupus (which lowers both C3 and C4 via the classical pathway). Options C, D, and E do not produce persistent isolated low C3 or lipodystrophy.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.6, pp. 3193–3194',
  },
  {
    id: 'sba_mpgn_2',
    caseId: 'case_mpgn_c3gn',
    topicTag: 'C3 Glomerulopathy · Prognosis & Targeted Management',
    difficulty: 'BOARD_HARD',
    stem: 'In a 13-year-old boy whose kidney biopsy reveals an MPGN pattern with isolated C3 deposition (no immunoglobulin) on immunofluorescence, which statement regarding further evaluation, prognosis, and therapy is MOST accurate?',
    options: [
      'Because immunoglobulin is absent, genetic and functional testing of alternative complement pathway regulators is unnecessary.',
      'Untreated idiopathic MPGN has a poor prognosis (~50% reach ESKD by 10 years and up to 90% by 20 years), and isolated C3 deposition warrants complement genetic/functional workup with potential consideration of terminal complement blockade (eculizumab).',
      'A short 4-week daily course of prednisone induces permanent remission in >85% of children with C3 glomerulopathy.',
      'Disease recurrence after kidney transplantation is exceedingly rare (<5%) in primary MPGN/C3G.',
      'Secondary causes such as ventriculoatrial shunt infection or hepatitis C produce isolated C3 deposition without immunoglobulin.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Nelson emphasizes that untreated idiopathic MPGN has a grim natural history—50% progress to ESKD by 10 years and up to 90% by 20 years. When IF shows C3 without immunoglobulin (C3GN/DDD), genetic and functional assays of the alternative complement pathway should be pursued, and complement-targeted therapies (e.g., Factor H replacement or anti-C5 antibody eculizumab) may help halt progression; prolonged alternate-day prednisone has also preserved renal function in classic MPGN trials. Option A is false. Option C describes MCNS, not MPGN (which requires years of alternate-day therapy if steroids are used). Option D is false because primary MPGN carries a >50% post-transplant recurrence rate (Ch. 573, p. 3255). Option E is false because shunt nephritis and HCV cause immune-complex MPGN (both Ig and C3 positive).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.6, p. 3194 & Ch. 573, p. 3255',
  },

  // 7. case_anca_rpgn — ANCA-Associated RPGN / GPA (Ch. 559.7, pp. 3194–3195)
  {
    id: 'sba_anca_1',
    caseId: 'case_anca_rpgn',
    topicTag: 'RPGN · Pathology & Immunopathologic Classification',
    difficulty: 'FELLOWSHIP',
    stem: 'A 15-year-old girl presents with chronic hemorrhagic sinusitis, cavitary pulmonary nodules, hemoptysis, and serum creatinine rising from 0.8 to 4.9 mg/dL over 10 days. Serum C3 and C4 are normal, and c-ANCA (anti-PR3) is strongly positive. What kidney biopsy profile confirms this diagnosis and best predicts response to immunosuppression?',
    options: [
      'Fibrous crescents in >80% of glomeruli with granular IgG and C3 deposits—predicting rapid complete renal recovery with steroids alone.',
      'Cellular epithelial crescents in ≥50% of glomeruli with paucity of immunoglobulin and complement staining on IF and EM—where cellular (rather than fibrous) crescents predict better response to emergent IV methylprednisolone plus cyclophosphamide.',
      'Linear IgG deposition along the GBM with normal serum anti-GBM antibody titers.',
      'Subepithelial humps on EM with focal crescents in 15% of glomeruli—requiring only supportive blood pressure control.',
      'Full-house immunofluorescence (IgG, IgM, IgA, C3, C1q) with wire-loop lesions.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: The histopathologic hallmark of rapidly progressive (crescentic) glomerulonephritis (RPGN) is epithelial crescents in ≥50% of glomeruli (formed by proliferation of parietal epithelial cells in Bowman’s space following fibrin deposition). ANCA-associated GN (GPA, MPA) is classically PAUCI-IMMUNE (rare or absent IF and EM deposits) with normal serum complement. Crucially, predominance of acute CELLULAR crescents responds best to emergent high-dose IV corticosteroids + cyclophosphamide (plus plasmapheresis in severe renal failure or pulmonary hemorrhage), whereas predominantly FIBROUS crescents indicate irreversible glomerular obsolescence and poor prognosis. Options A, C, D, and E describe fibrous/irreversible injury, Goodpasture, APSGN, and lupus nephritis respectively.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.7, pp. 3194–3195 & Fig. 559.7, p. 3192',
  },
  {
    id: 'sba_anca_2',
    caseId: 'case_anca_rpgn',
    topicTag: 'RPGN · Role of Plasmapheresis Across Etiologies',
    difficulty: 'BOARD_HARD',
    stem: 'According to Nelson’s pediatric guidelines on crescentic glomerulonephritis, in which clinical scenario does the addition of plasmapheresis to high-dose corticosteroids and cyclophosphamide have the STRONGEST indication in ANCA-associated RPGN?',
    options: [
      'Asymptomatic isolated microscopic hematuria with preserved eGFR >90 mL/min/1.73 m² and low-titer MPO-ANCA.',
      'Severe renal dysfunction at presentation and/or concomitant diffuse alveolar (pulmonary) hemorrhage.',
      'Chronic kidney disease with >90% global glomerulosclerosis and fibrous crescents on renal biopsy.',
      'Poststreptococcal glomerulonephritis with transient oliguria and cellular crescents in 20% of glomeruli.',
      'Lupus nephritis WHO Class IV without thrombotic thrombocytopenic purpura or ANCA positivity.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Nelson Ch. 559.7 specifically notes that in combination with high-dose corticosteroids and cyclophosphamide, plasmapheresis benefits patients with Goodpasture disease AND patients with ANCA-associated crescentic GN—in particular those presenting with the most severe renal dysfunction and pulmonary hemorrhage. Option A does not warrant apheresis. Option C represents irreversible scarring. Option D rarely requires apheresis and is not ANCA-associated. Option E is explicitly noted in Ch. 560.2 (p. 3197): plasmapheresis is INEFFECTIVE in lupus nephritis unless accompanied by TTP or ANCA-associated disease.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 559.7, p. 3195 & Ch. 560.2, p. 3197',
  },

  // 8. case_sle_lupus_nephritis — SLE Lupus Nephritis Class IV (Ch. 560.2, pp. 3196–3198)
  {
    id: 'sba_sle_1',
    caseId: 'case_sle_lupus_nephritis',
    topicTag: 'Lupus Nephritis · WHO Classification & Biopsy Principles',
    difficulty: 'FELLOWSHIP',
    stem: 'A 15-year-old girl with newly diagnosed SLE (ANA 1:1280, elevated anti-dsDNA, low C3 and C4) has microscopic hematuria, mild proteinuria (0.6 g/day), and normal serum creatinine (0.7 mg/dL). Which statement regarding renal biopsy and pathology in pediatric SLE is MOST accurate?',
    options: [
      'Kidney biopsy should be deferred until serum creatinine doubles or nephrotic-range proteinuria develops, because urinary findings reliably correlate with WHO class.',
      'Kidney biopsy is indicated in all children with SLE who exhibit even minor urinary abnormalities because clinical features correlate poorly with histologic severity; WHO Class IV involves ≥50% of glomeruli with subendothelial wire-loop lesions and full-house IF.',
      'Immunofluorescence showing dominant IgG and C3 without IgA, IgM, or C1q is required to establish the diagnosis of lupus nephritis.',
      'Histologic class in lupus nephritis is fixed at presentation and rarely transforms to a higher class if inadequately treated.',
      'WHO Class V (membranous) lupus nephritis is characterized by subendothelial deposits and always presents with normal urine protein.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Nelson Ch. 560.2 emphasizes that because clinical manifestations correlate poorly with histologic severity (and even proliferative lupus nephritis can rarely present with a normal urinalysis), kidney biopsy should be performed in ALL SLE patients displaying even minor urinary abnormalities. WHO Class IV (diffuse proliferative LN) involves ≥50% of glomeruli with active subendothelial deposits ("wire-loop" lesions), necrosis/crescents, and pathognomonic "full-house" IF staining (IgG, IgM, IgA, C3, C4, C1q). Option A is dangerous and false. Option C misses the full-house triad + C1q/C3/C4 signature. Option D is false because histologic transformation between classes is common when undertreated. Option E is false because Class V has SUBEPITHELIAL deposits and typically causes nephrotic syndrome.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 560.2, pp. 3196–3197',
  },
  {
    id: 'sba_sle_2',
    caseId: 'case_sle_lupus_nephritis',
    topicTag: 'Lupus Nephritis · Induction Therapy & Toxicity Tradeoffs',
    difficulty: 'BOARD_HARD',
    stem: 'A 14-year-old Black adolescent female is diagnosed with biopsy-proven WHO Class IV-G(A) active diffuse proliferative lupus nephritis. Which statement regarding induction/maintenance immunosuppression and adjunctive therapy is MOST accurate?',
    options: [
      'Oral prednisone monotherapy (1–2 mg/kg/day) for 6 months is sufficient to achieve both clinical and serologic remission in WHO Class IV nephritis.',
      'Mycophenolate mofetil (600 mg/m² twice daily) is an effective induction alternative to IV cyclophosphamide—with particular efficacy in Black patients and no gonadal failure risk—though teratogenicity counseling is mandatory.',
      'Plasmapheresis should be added routinely to induction therapy in all WHO Class IV lupus nephritis patients to accelerate anti-dsDNA clearance.',
      'Hydroxychloroquine should be discontinued once lupus nephritis is diagnosed because it accelerates podocyte injury.',
      'Risk of infertility and future malignancy from cyclophosphamide is unaffected by cumulative dose.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: In WHO Class III/IV lupus nephritis, corticosteroids alone are insufficient. Both IV cyclophosphamide (500–1,000 mg/m² monthly × 6) and mycophenolate mofetil (600 mg/m² BID) are proven induction regimens; Nelson highlights that MMF is particularly more efficacious than cyclophosphamide in Black patients and avoids hemorrhagic cystitis and gonadal failure, though leukopenia, diarrhea, and severe teratogenicity require contraception counseling. Option A is false (steroid monotherapy fails in Class III/IV). Option C is false (plasmapheresis is ineffective in LN unless concurrent TTP or ANCA disease exists). Option D is false (hydroxychloroquine helps maintain LN remission). Option E is false (cumulative cyclophosphamide >20 g significantly raises malignancy and infertility risk).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 560.2, pp. 3197–3198',
  },

  // 9. case_igav_nephritis — IgA Vasculitis (HSP) Nephritis (Ch. 560.3, pp. 3198–3199)
  {
    id: 'sba_igav_1',
    caseId: 'case_igav_nephritis',
    topicTag: 'IgA Vasculitis · Surveillance & Prevention Evidence',
    difficulty: 'FELLOWSHIP',
    stem: 'A 9-year-old boy develops palpable purpura over his buttocks and legs, ankle arthritis, and colicky abdominal pain 10 days after a viral URI. His initial urinalysis and blood pressure are completely normal. Which management and surveillance recommendation is MOST evidence-based?',
    options: [
      'Initiate a 2-week course of oral prednisone (1 mg/kg/day) immediately because randomized trials prove early steroids prevent the subsequent development of IgA vasculitis nephritis.',
      'Reassure the family that normal urinalysis at onset rules out future nephritis and no further urine monitoring is needed once the rash fades.',
      'Perform weekly urinalysis and blood pressure checks during active disease (first 4 weeks), then monthly for up to 6 months, noting that age >8 years confers a threefold higher risk of nephritis and early steroids do NOT prevent nephritis.',
      'Recommend elective tonsillectomy within 1 month because it significantly reduces progression to chronic kidney disease in IgA vasculitis.',
      'Because systemic purpura and abdominal pain are severe, severe crescentic nephritis is guaranteed to develop within 72 hours.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Nephritis occurs in ~50% of IgA vasculitis cases—with age >8 years conferring a 3-fold greater risk—and typically appears AFTER rash onset (most by 1 month, nearly all by 3–6 months). Therefore, UA and BP should be checked weekly during the first 4 weeks (active phase), then monthly for up to 6 months. Crucially, Nelson states NO controlled studies show that short courses of early oral steroids prevent nephritis or reduce subsequent renal severity. Option A is a classic exam trap (steroids may ease severe abdominal pain/arthralgia, NOT prevent nephritis). Option B misses delayed nephritis. Option D is false (tonsillectomy has no measurable benefit). Option E is false because severity of extrarenal manifestations does NOT correlate with severity of nephritis.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 560.3, pp. 3198–3199',
  },
  {
    id: 'sba_igav_2',
    caseId: 'case_igav_nephritis',
    topicTag: 'IgA Vasculitis Nephritis · Biopsy Indications & Histology',
    difficulty: 'BOARD_HARD',
    stem: 'Six weeks after onset of IgA vasculitis, a 10-year-old girl develops gross hematuria, BP 136/88 mm Hg, UPCR 2.8 mg/mg, and serum creatinine 1.5 mg/dL. Which statement regarding her renal biopsy and prognosis is MOST accurate?',
    options: [
      'Kidney biopsy is contraindicated because skin biopsy showing leukocytoclastic vasculitis with IgA already establishes the renal histologic grade.',
      'Kidney biopsy is clearly indicated (UPCR >1.0, hypertension, elevated creatinine); glomerular histology is nearly indistinguishable from IgA nephropathy, and >50% crescents carries up to ~50% risk of CKD/ESKD if untreated and warrants IV pulse methylprednisolone plus extended immunosuppression.',
      'Serum C3 is universally depressed (<30 mg/dL) in severe crescentic IgA vasculitis nephritis.',
      'If ESKD develops, renal transplantation is avoided because subclinical mesangial IgA deposition causes rapid graft failure in >70% of recipients.',
      'Children with isolated microscopic hematuria and UPCR <0.2 should receive 3 months of high-dose prednisone plus azathioprine.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Biopsy indications in IgA vasculitis nephritis are significant proteinuria (>1 g/day or UPCR >1.0), significant hypertension, or elevated serum creatinine. Histology mirrors IgA nephropathy (dominant mesangial polymeric IgA1), and while overall ESKD risk is 2–5%, it approaches 50% in untreated patients with severe nephritic/nephrotic features and >50% crescents—where IV methylprednisolone pulses followed by oral prednisone + azathioprine/MMF (and plasmapheresis if >75% crescents) are considered. Option A is false (skin biopsy cannot grade crescents). Option C is false (serum C3 is typically normal). Option D is false (allograft survival is similar to other causes despite frequent subclinical IgA deposits). Option E is false (mild IgAV nephritis resolves spontaneously without immunosuppression).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 560.3, pp. 3198–3199',
  },

  // 10. case_goodpasture — Goodpasture Disease (Ch. 560.4, pp. 3199–3200)
  {
    id: 'sba_goodpasture_1',
    caseId: 'case_goodpasture',
    topicTag: 'Goodpasture Disease · Molecular Epitope & Double Positivity',
    difficulty: 'FELLOWSHIP',
    stem: 'A 16-year-old boy presents with acute frank hemoptysis, bilateral alveolar infiltrates, iron-deficiency anemia, gross hematuria, and serum creatinine 3.8 mg/dL. Serum C3 is normal. Which statement regarding the immunopathogenesis and serology of Goodpasture disease is MOST accurate?',
    options: [
      'Autoantibodies target the noncollagenous 1 (NC1) domain of the α3-chain of type IV collagen in alveolar and glomerular basement membranes, and 10–40% of patients are also ANCA-positive with more severe presenting disease.',
      'Autoantibodies target the α5-chain of type IV collagen, producing granular subepithelial IgG deposits and profoundly depressed serum C3.',
      'A negative serum anti-GBM assay definitively excludes Goodpasture disease, making kidney biopsy unnecessary.',
      'Prominent systemic arthralgias, malar rash, and generalized malaise are classic early hallmarks of isolated Goodpasture disease.',
      'Disease relapse and recurrence after kidney transplantation occur in >60% of Goodpasture recipients.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: Goodpasture autoantibodies target a conformational epitope in the NC1 domain of the α3 chain of type IV collagen shared by alveolar and glomerular basement membranes, producing pathognomonic continuous LINEAR IgG IF staining and normal serum C3. Notably, 10–40% of anti-GBM patients are "double-positive" with ANCA and present with more severe disease. Option B is false (α5 is Alport; deposits in Goodpasture are linear, not granular, and C3 is normal). Option C is false: Nelson states anti-GBM serologic accuracy is variable, so kidney biopsy should be performed unless contraindicated. Option D is false: systemic complaints like arthralgias/malaise are usually ABSENT in Goodpasture and should instead point toward SLE or ANCA vasculitis. Option E is false: both relapse and post-transplant recurrence are UNCOMMON in Goodpasture disease.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 560.4, pp. 3199–3200',
  },
  {
    id: 'sba_goodpasture_2',
    caseId: 'case_goodpasture',
    topicTag: 'Goodpasture Disease · Emergent Triple Therapy',
    difficulty: 'BOARD_HARD',
    stem: 'In a 15-year-old with suspected Goodpasture disease presenting with life-threatening hemoptysis and rapidly declining GFR (creatinine 4.4 mg/dL, non-oliguric), what is the MOST appropriate emergent initial therapeutic strategy?',
    options: [
      'Await formal kidney biopsy electron microscopy results (5–7 days) before starting immunosuppression to prevent false-negative histology.',
      'Immediate initiation of plasmapheresis (to remove circulating anti-GBM antibodies) combined with high-dose IV methylprednisolone and cyclophosphamide (to halt ongoing antibody synthesis).',
      'High-dose oral prednisone monotherapy with serial hemoglobin monitoring and packed RBC transfusions.',
      'Intravenous immunoglobulin (IVIG) plus eculizumab without plasmapheresis.',
      'Emergent bilateral nephrectomy to eliminate the antigenic source of pulmonary hemorrhage.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Untreated Goodpasture disease has an abysmal prognosis; therapy MUST be initiated emergently as soon as suspected. Plasmapheresis rapidly clears circulating pathogenic anti-GBM IgG, while high-dose IV methylprednisolone + cyclophosphamide (or rituximab if cyclophosphamide toxicity occurs) suppresses new autoantibody production, guided by serial anti-GBM titers and followed by 6–9 months of maintenance low-dose prednisone + azathioprine/MMF. Presenting with oligoanuria, extensive crescents, or dialysis dependence predicts worse survival. Options A, C, D, and E are all suboptimal or harmful delays.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 560.4, p. 3199',
  },

  // 11. case_stec_hus — Typical STEC-HUS (Ch. 560.5, pp. 3200–3203)
  {
    id: 'sba_stec_hus_1',
    caseId: 'case_stec_hus',
    topicTag: 'STEC-HUS · Contraindications & Clinical Pitfalls',
    difficulty: 'FELLOWSHIP',
    stem: 'A 3-year-old boy develops pallor, oliguria, and petechiae 6 days after bloody diarrhea. Labs show Hb 6.4 g/dL with schistocytes, platelets 26,000/mm³, LDH 2,400 U/L, negative direct Coombs test, normal PT/aPTT, K⁺ 6.1 mEq/L, and creatinine 3.2 mg/dL. Stool culture is negative for E. coli O157:H7. Which management statement is MOST accurate?',
    options: [
      'A negative stool culture excludes STEC-HUS and mandates immediate empiric eculizumab therapy for atypical HUS.',
      'Because platelet count is <30,000/mm³, immediate prophylactic platelet transfusion is required to prevent spontaneous intracranial hemorrhage.',
      'Antibiotics, anticoagulants, antiplatelet agents, and routine platelet transfusions are contraindicated in pediatric O157:H7 STEC-HUS; management centers on meticulous fluid/electrolyte care, packed RBC transfusion for severe anemia, and timely dialysis.',
      'Systemic trimethoprim-sulfamethoxazole or ciprofloxacin should be started immediately to eradicate residual colonic Shiga toxin–producing organisms.',
      'Systematic reviews demonstrate that early plasmapheresis plus eculizumab significantly reduces dialysis duration in diarrhea-associated STEC-HUS.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: In pediatric E. coli O157:H7 STEC-HUS, antibiotics are contraindicated (they lyse bacteria and trigger increased Shiga toxin release), anticoagulants/antiplatelet/fibrinolytic agents are contraindicated (hemorrhage risk without benefit), and platelet transfusions should generally NOT be given regardless of platelet count because platelets are rapidly consumed in active microvascular thrombosis and can worsen organ ischemia (serious bleeding is rare despite low platelets). Supportive care (early nephroprotective IV volume expansion prior to oliguria, careful fluid/electrolyte balance, PRBCs, BP control, and early dialysis in ~50% of cases) yields <5% mortality. Option A is false because organisms clear rapidly and stool cultures are often negative by HUS onset. Option E is false because systematic analyses show no proven benefit of plasma exchange or eculizumab in typical STEC-HUS.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 560.5, pp. 3202–3203',
  },
  {
    id: 'sba_stec_hus_2',
    caseId: 'case_stec_hus',
    topicTag: 'HUS · Sp-HUS vs STEC-HUS Transfusion Distinction',
    difficulty: 'FELLOWSHIP',
    stem: 'How does neuraminidase-producing Streptococcus pneumoniae–associated HUS (Sp-HUS) critically differ from typical STEC-HUS in pathogenesis, laboratory testing, and blood product management?',
    options: [
      'Sp-HUS is Coombs-negative and responds rapidly to fresh frozen plasma infusion to replace ADAMTS13.',
      'Bacterial neuraminidase cleaves sialic acid to expose the cryptic Thomsen-Friedenreich (T) antigen on RBCs/endothelium, yielding a POSITIVE direct Coombs test; any transfused RBCs must be WASHED and plasma infusion/plasmapheresis is specifically CONTRAINDICATED.',
      'Antibiotic therapy is strictly contraindicated in Sp-HUS just as in STEC-HUS because penicillin increases neuraminidase release.',
      'Sp-HUS has a milder course than STEC-HUS with <10% requiring dialysis and mortality <1%.',
      'Recovery in STEC-HUS typically shows anemia resolving first, followed 5 days later by platelet recovery.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: In Sp-HUS (typically complicating pneumococcal pneumonia with empyema), pneumococcal neuraminidase exposes the cryptic Thomsen-Friedenreich (T) antigen; endogenous anti-T IgM antibodies bind and trigger hemolysis, producing a POSITIVE direct Coombs test (unlike Coombs-negative STEC-HUS). Consequently, transfused RBCs MUST be WASHED to remove donor plasma containing anti-T IgM, and plasma infusion/plasmapheresis is CONTRAINDICATED! Option C is false (prompt antibiotic treatment of the causative pneumococcal infection is critical). Option D is false (Sp-HUS is far more severe: >80% require dialysis and mortality is ~20%). Option E is reversed: in STEC-HUS, platelet counts recover FIRST, followed by renal recovery ~5 days later, and resolution of anemia last.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 560.5, pp. 3201–3202',
  },

  // 12. case_atypical_hus — Atypical HUS (Ch. 560.5, pp. 3200–3203)
  {
    id: 'sba_ahus_1',
    caseId: 'case_atypical_hus',
    topicTag: 'Atypical HUS · Complement Genetics & Eculizumab Safety',
    difficulty: 'FELLOWSHIP',
    stem: 'A 4-year-old girl presents with recurrent microangiopathic hemolytic anemia (Hb 6.8 g/dL, schistocytes, negative Coombs), thrombocytopenia (34,000/mm³), and acute kidney injury (creatinine 3.6 mg/dL) triggered by a mild viral URI with NO diarrheal prodrome. ADAMTS13 activity is 78%, and serum C3 is low with normal C4. Which mechanism and mandatory pre-treatment safety measure apply to definitive FDA-approved therapy?',
    options: [
      'Classic complement pathway C1q deficiency; administer pneumococcal polysaccharide vaccine prior to rituximab.',
      'Dysregulation of the alternative complement pathway (e.g., CFH, CFI, MCP, C3, CFB, THBD, or anti-CFH antibodies); administer eculizumab (anti-C5 monoclonal antibody) with meningococcal vaccination (and antimicrobial prophylaxis if unimmunized) due to terminal complement blockade.',
      'Inherited ADAMTS13 deficiency; treat with eculizumab and avoid plasma therapy permanently.',
      'Thomsen-Friedenreich antigen exposure; treat exclusively with washed RBCs and avoid meningococcal immunization.',
      'Diarrhea-triggered verotoxin endothelial injury; eculizumab is contraindicated because it worsens hemolysis.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Atypical HUS (aHUS) is driven by uncontrolled activation of the alternative complement pathway (loss-of-function variants in CFH, CFI, MCP/CD46, THBD; gain-of-function in C3 or CFB; or anti-CFH autoantibodies), with preserved ADAMTS13 activity (>10%, excluding TTP). Eculizumab—a monoclonal anti-C5 antibody blocking terminal MAC formation—is FDA-approved for aHUS (including post-transplant recurrence). Because terminal complement blockade markedly increases susceptibility to Neisseria meningitidis, meningococcal vaccination (and prophylactic antibiotics until immunity develops) is mandatory. Option C confuses TTP (ADAMTS13 <10%, treated with plasma therapy) with aHUS. Options A, D, and E are mechanistically incorrect.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 560.5, pp. 3200–3203 & Fig. 560.2',
  },
  {
    id: 'sba_ahus_2',
    caseId: 'case_atypical_hus',
    topicTag: 'Atypical HUS · Prodrome Trap & Transplant Recurrence',
    difficulty: 'BOARD_HARD',
    stem: 'Which statement regarding the clinical presentation and kidney transplantation considerations in complement-mediated atypical HUS is MOST accurate?',
    options: [
      'The presence of a preceding diarrheal illness definitively excludes genetic/complement-mediated atypical HUS.',
      'A specific pathogenic genetic variant is currently identified in 100% of familial atypical HUS kindreds.',
      'Although absence of a diarrheal prodrome is characteristic, diarrhea does NOT rule out aHUS (infections frequently trigger episodes), and pre-transplant genetic/complement evaluation is mandatory because post-transplant recurrence can cause devastating allograft loss preventable with complement inhibition.',
      'Once an initial episode of CFH-mutated aHUS resolves, recurrence is exceedingly rare (<2%) and lifelong monitoring is unnecessary.',
      'Cobalamin C (methylmalonic aciduria/homocystinuria) defect and DGKE variants are excluded from the pediatric TMA differential.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Nelson specifically cautions that while aHUS classically lacks a diarrheal prodrome, the presence of diarrhea (or a mild URI) does NOT rule out aHUS because minor infections often trigger flares in genetically predisposed hosts. Before kidney transplantation, full genetic and complement analysis is mandatory because defects in circulating regulators (e.g., CFH, CFI, C3, CFB) carry devastating post-transplant recurrence risk that can be prevented with eculizumab. Option A is the classic clinical trap. Option B is false (~50% of familial cases still lack an identified variant). Option D is false (aHUS is frequently relapsing/unremitting). Option E is false (both cobalamin C deficiency and DGKE variants are explicitly listed in Nelson Fig. 560.2 and Table 560.2 as pediatric TMA etiologies).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 560.5, pp. 3200–3203 & Ch. 573, p. 3255',
  },

  // 13. case_acute_tin — Drug-Induced Acute TIN (Ch. 561.2, pp. 3205–3206)
  {
    id: 'sba_tin_1',
    caseId: 'case_acute_tin',
    topicTag: 'Acute TIN · Diagnostic Traps & Urinalysis Nuances',
    difficulty: 'FELLOWSHIP',
    stem: 'An 11-year-old boy treated for 10 days with oral cephalexin and high-dose ibuprofen develops low-grade fever, a transient maculopapular rash, flank ache, and a serum creatinine rise from 0.6 to 2.7 mg/dL. Urine output is 1.6 mL/kg/hr, blood pressure is normal, and urine shows sterile pyuria, WBC casts, and 1+ protein. Urine eosinophils are absent. Which statement is MOST accurate?',
    options: [
      'Absence of urine eosinophils effectively excludes drug-induced acute tubulointerstitial nephritis.',
      'Preserved urine output (nonoliguric AKI) and normal blood pressure argue strongly against acute TIN in favor of poststreptococcal GN.',
      'Urine eosinophils are neither sensitive nor specific (present in only ~25% of cases), 30–40% of children with acute TIN are nonoliguric without hypertension, and immediate withdrawal of offending drugs—with oral prednisone if creatinine fails to improve within 1–2 weeks—is the cornerstone of therapy.',
      'Presence of red blood cell casts is expected in acute TIN and confirms severe interstitial eosinophilia.',
      'NSAID-induced acute TIN never produces heavy proteinuria or nephrotic syndrome.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Acute TIN accounts for ~5% of pediatric AKI and typically appears 1–2 weeks after drug exposure (NSAIDs, penicillins, cephalosporins, sulfonamides). Unlike glomerular AKI, 30–40% of acute TIN cases are NONOLIGURIC and normotensive. Crucially, urine eosinophils are neither sensitive nor specific (detected in only ~25% of cases), so their absence never excludes acute TIN. Prompt withdrawal of the culprit drug is primary therapy, and corticosteroid administration within 2 weeks hastens recovery and improves long-term prognosis if kidney function does not promptly rebound. Option D is false (WBC/granular casts occur, whereas RBC casts indicate glomerular disease). Option E is false: Nelson specifically notes NSAID-induced TIN as the classic exception that CAN present with full nephrotic syndrome.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 561.2, pp. 3205–3206',
  },
  {
    id: 'sba_tin_2',
    caseId: 'case_acute_tin',
    topicTag: 'TIN Variants · TINU Syndrome & Nephronophthisis',
    difficulty: 'BOARD_HARD',
    stem: 'A 14-year-old girl with unexplained chronic tubulointerstitial nephritis (sterile pyuria, low-grade tubular proteinuria, elevated creatinine, and normal glomeruli on biopsy) develops bilateral ocular redness, photophobia, eye pain, and reduced visual acuity. Bone marrow biopsy shows non-caseating granulomas. Which diagnosis and chronic TIN principle BEST apply?',
    options: [
      'Senior-Løken syndrome caused by NPHP5 pathogenic variants; characterized by retinitis pigmentosa rather than anterior uveitis.',
      'Tubulointerstitial nephritis and uveitis (TINU) syndrome—a rare autoimmune disorder predominantly affecting adolescent girls with bilateral anterior uveitis—and across all chronic kidney diseases, severity of interstitial fibrosis is the single strongest histologic predictor of progression to ESKD.',
      'Lowe syndrome caused by OCRL1 variants; characterized by congenital cataracts and X-linked male predominance.',
      'Calcineurin inhibitor chronic nephrotoxicity; characterized exclusively by glomerular wire-loop lesions.',
      'Medullary sponge kidney; characterized by hyperkalemic hypertension without interstitial inflammation.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: TINU syndrome is an autoimmune syndrome of TIN with bilateral anterior uveitis and bone marrow granulomas occurring primarily in adolescent girls (manifesting with photophobia, ocular pain/redness, visual impairment). Furthermore, Nelson highlights a fundamental nephrology principle: regardless of primary renal etiology, the severity of tubulointerstitial fibrosis is the SINGLE most important determinant predicting progression to ESKD. Option A (Senior-Løken) causes retinitis pigmentosa + nephronophthisis (ciliopathy). Option C (Lowe) is X-linked in infant boys with congenital cataracts and Fanconi syndrome. Option D (CNI chronic TIN) causes "stripe" interstitial fibrosis and tubular atrophy, not wire loops. Option E causes medullary nephrocalcinosis and dRTA.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 561.2, p. 3208',
  },

  // 14. case_papillary_necrosis_scd — Renal Papillary Necrosis / Sickle Cell Nephropathy (Ch. 561.3 & 562.3)
  {
    id: 'sba_rpn_1',
    caseId: 'case_papillary_necrosis_scd',
    topicTag: 'Renal Papillary Necrosis · Medullary Physiology & Imaging',
    difficulty: 'FELLOWSHIP',
    stem: 'A 12-year-old boy with homozygous sickle cell disease (HbSS) presents with acute right flank colic, gross hematuria containing blood clots and grey tissue fragments, and fever after a dehydration episode. He had been taking ibuprofen for bone pain. Which statement regarding the pathophysiology, imaging, and therapy of renal papillary necrosis (RPN) is MOST accurate?',
    options: [
      'The renal cortex is uniquely vulnerable to sickling because cortical blood flow is the lowest and most hypertonic region of the kidney.',
      'The renal medulla operates on a hypoxic, acidotic, hypertonic precipice due to low vasa recta flow and countercurrent oxygen exchange; contrast-enhanced CT is the imaging modality of choice (if not contraindicated), and management requires IV hydration, immediate cessation of NSAIDs, treating sickle crisis/infection, and urologic relief if sloughed papillae cause obstruction.',
      'Intravenous urography (IVU) remains superior to CT scanning as the modern imaging modality of choice for acute papillary necrosis.',
      'Renal medullary carcinoma occurs far more commonly in homozygous HbSS disease than in sickle cell trait (HbAS).',
      'Prophylactic high-dose NSAIDs are recommended during acute RPN to reduce papillary edema and ureteral spasm.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Normally the renal medulla exists in a hypoxic, hypertonic, acidic environment with low countercurrent blood flow—maximally predisposing HbS erythrocytes to sickling and microthrombosis (15–30% of SCD patients experience RPN). Contrast-enhanced CT is the current imaging modality of choice (showing medullary clefts, pelvic filling defects, nonenhanced papillae with rings of excreted contrast, and obstruction; non-contrast CT or renal USG if contrast is contraindicated). Treatment centers on IV hydration to ameliorate medullary ischemia, stopping all NSAIDs/analgesics, treating infection/SCD, and surgical/urologic intervention for acute ureteral obstruction by sloughed papillae. Option A is wrong (the medulla, not cortex, is hypoxic/hypertonic). Option C is outdated (CT/USG replaced IVU). Option D is backwards: Nelson Ch. 562.3 explicitly notes renal cell/medullary carcinoma is MORE common in sickle cell TRAIT than SCD! Option E is directly contraindicated.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 561.3, p. 3209 & Ch. 562.3, pp. 3211–3212',
  },
  {
    id: 'sba_rpn_2',
    caseId: 'case_papillary_necrosis_scd',
    topicTag: 'Sickle Cell Nephropathy · Glomerular Lesions & Therapy',
    difficulty: 'BOARD_HARD',
    stem: 'A 15-year-old girl with HbSS sickle cell disease develops progressive proteinuria (820 mg/24 hr) and hyposthenuria. Which statement accurately describes the glomerular pathology and evidence-based management of sickle cell nephropathy (SCN)?',
    options: [
      'Glomerular hypoperfusion from low nitric oxide production causes shrunken, ischemic glomeruli with absent proteinuria until adulthood.',
      'Glomerular hyperfiltration (mediated by intrarenal prostaglandins and nitric oxide) causes glomerulomegaly and secondary FSGS/MPGN/TMA; ACE inhibitors or ARBs are indicated when proteinuria exceeds 500 mg/day, and hydroxyurea reduces SCN manifestations.',
      'Refractory gross hematuria from papillary necrosis is strictly unresponsive to desmopressin acetate or ε-aminocaproic acid and always requires nephrectomy.',
      'Nephrotic-range proteinuria in SCN carries a benign self-limited course similar to minimal change disease.',
      'Renal transplantation is contraindicated in sickle cell ESKD because hemoglobin S destroys the allograft within 6 months.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: In SCN, prostaglandin- and nitric oxide–mediated glomerular hyperfiltration drives the specific glomerular lesion of glomerular hypertrophy/glomerulomegaly with distended capillaries, alongside secondary FSGS, MPGN, or TMA. Proteinuria develops in 20–30% of SCD patients; ACE inhibitors or ARBs are recommended when daily proteinuria exceeds 500 mg to slow CKD progression, and hydroxyurea reduces SCN complications. Option A is opposite to the hyperfiltration mechanism. Option C is false: gross hematuria from papillary necrosis may respond to ε-aminocaproic acid or desmopressin acetate (when not obstructed). Option D is false: nephrotic-range proteinuria in SCN heralds progressive CKD. Option E is false: dialysis and kidney transplantation are successful therapies for irreversible SCD kidney failure.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 562.3, p. 3212',
  },
];
