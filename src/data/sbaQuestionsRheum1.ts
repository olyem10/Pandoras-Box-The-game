import { SbaQuestion } from '../types/clinical';

/**
 * Nelson Textbook of Pediatrics (22nd Ed.) — Part XIV: Rheumatic Diseases of Childhood
 * Chapters 196–203 (Juvenile Arthritis, Spondyloarthropathies & Connective Tissue Diseases)
 * Fellowship & Pediatric Board-Standard 5-Option Single Best Answer (SBA) Bank
 */
export const SBA_QUESTIONS_RHEUM_1: SbaQuestion[] = [
  // =========================================================================
  // 1. Oligoarticular JIA with Asymptomatic Anterior Uveitis (Ch. 196)
  // =========================================================================
  {
    id: 'sba_oligo_jia_1',
    caseId: 'case_oligo_jia_uveitis',
    topicTag: 'Oligoarticular JIA · Uveitis Screening (Ch. 196)',
    difficulty: 'BOARD_HARD',
    stem: 'A 3-year-old girl presents with 10 weeks of painless right knee swelling, morning limp, and positive ANA (1:320, speckled). Her parents ask why an ophthalmologist visit is urgently needed when both eyes look completely white and she has no visual complaints. Which statement BEST guides surveillance according to Nelson Textbook of Pediatrics?',
    options: [
      'Anterior uveitis in oligoarticular JIA causes acute painful red eyes, so slit-lamp exams are only required if photophobia develops.',
      'High-titer rheumatoid factor and HLA-B27 positivity are the primary predictors of silent uveitis in toddlers.',
      'ANA-positive oligoarticular JIA starting before age 6 years carries the highest risk of asymptomatic chronic anterior uveitis, mandating slit-lamp exams every 3 months.',
      'Fundoscopic examination with a direct ophthalmoscope during routine pediatric visits reliably detects early anterior chamber cells.',
      'Once knee synovitis enters remission after intra-articular steroid injection, uveitis risk resolves and eye screening may be stopped.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Young girls (<6 years) with oligoarticular JIA who are ANA-positive carry up to a 20–30% risk of chronic nongranulomatous anterior uveitis, which is classically silent (white, painless eye) until synechiae, band keratopathy, cataracts, or glaucoma cause irreversible vision loss. Slit-lamp biomicroscopy is mandatory every 3 months even when joint disease is quiescent (ruling out Option E). Direct ophthalmoscopy (Option D) cannot detect anterior chamber cells/flare. Acute painful red-eye uveitis (Option A) typifies HLA-B27+ ERA, not oligoarticular JIA.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 196 (Juvenile Idiopathic Arthritis — Uveitis Screening)',
  },
  {
    id: 'sba_oligo_jia_2',
    caseId: 'case_oligo_jia_uveitis',
    topicTag: 'Oligoarticular JIA · Local Therapy & Growth (Ch. 196)',
    difficulty: 'FELLOWSHIP',
    stem: 'A 4-year-old with persistent ANA-positive oligoarticular JIA affecting the left knee develops a 1.5-cm leg-length discrepancy with the affected left leg being LONGER than the right. What is the pathophysiologic mechanism and the optimal targeted joint intervention?',
    options: [
      'Chronic synovial hyperemia stimulating accelerated longitudinal growth of the adjacent epiphysis; intra-articular triamcinolone hexacetonide is superior to triamcinolone acetonide.',
      'Premature physeal arrest in the contralateral limb; treat with immediate oral prednisone 2 mg/kg/day.',
      'Chondrolysis of the ipsilateral tibial plateau; intra-articular hyaluronic acid injection.',
      'Reactive osteomyelitis of the distal femur; arthroscopic synovectomy and IV cefazolin.',
      'Compensatory pelvic tilt from hip subluxation; serial casting of the affected knee in extension.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: Chronic synovial hyperemia around an inflamed pediatric knee accelerates epiphyseal ossification and longitudinal bone growth, making the affected leg longer (and causing valgus deformity). Prompt control of synovitis with intra-articular triamcinolone hexacetonide provides significantly longer remission than triamcinolone acetonide and prevents progressive limb-length discrepancy. Systemic high-dose prednisone (Option B) is avoided in uncomplicated oligoarticular JIA.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 196 (Oligoarticular JIA — Complications & Intra-articular Glucocorticoids)',
  },
  {
    id: 'sba_oligo_jia_3',
    caseId: 'case_oligo_jia_uveitis',
    topicTag: 'JIA Mimics · Excluding Malignancy (Ch. 196)',
    difficulty: 'BOARD_HARD',
    stem: 'Before initiating systemic corticosteroids in a 5-year-old boy with 6 weeks of limp, bone pain waking him at night, a swollen knee, ESR 68 mm/hr, hemoglobin 9.6 g/dL, and platelets 138,000/µL, what is the MOST critical diagnostic pitfall to avoid?',
    options: [
      'Failing to measure serum uric acid to rule out juvenile gout.',
      'Delaying oral methotrexate until HLA-B27 genotyping returns.',
      'Performing a synovial fluid cell count before starting oral naproxen.',
      'Administering empiric corticosteroids before excluding acute lymphoblastic leukemia (ALL) via peripheral smear, LDH, uric acid, and bone marrow examination if indicated.',
      'Ordering a slit-lamp examination before confirming ANA positivity.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: Acute lymphoblastic leukemia (ALL) and neuroblastoma frequently masquerade as JIA. Red flags for malignancy include nocturnal bone pain disproportionate to joint swelling, low-normal or falling platelet/WBC counts (JIA normally produces reactive thrombocytosis and leukocytosis), and elevated LDH. Empiric corticosteroids can partially lyse leukemic blasts, delay diagnosis, and worsen ALL prognosis.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 196 (Differential Diagnosis of Juvenile Idiopathic Arthritis)',
  },

  // =========================================================================
  // 2. Systemic Juvenile Idiopathic Arthritis (sJIA) (Ch. 196)
  // =========================================================================
  {
    id: 'sba_sjia_1',
    caseId: 'case_systemic_jia',
    topicTag: 'Systemic JIA · Autoinflammatory Pathogenesis (Ch. 196)',
    difficulty: 'FELLOWSHIP',
    stem: 'Unlike oligoarticular and polyarticular JIA, systemic JIA (sJIA) is classified mechanistically as a polygenic autoinflammatory disorder driven predominantly by innate immunity. Which cytokine pathways and targeted biologic agents represent first-line steroid-sparing therapy for active systemic JIA?',
    options: [
      'B-cell CD20 depletion with rituximab.',
      'T-cell costimulation blockade with abatacept.',
      'Interleukin-17A inhibition with secukinumab.',
      'Calcineurin inhibition with oral tacrolimus monotherapy.',
      'Interleukin-1 (anakinra, canakinumab) or Interleukin-6 receptor (tocilizumab) blockade.',
    ],
    correctIndex: 4,
    explanation:
      'Option E is correct: Systemic JIA is driven by dysregulated innate immune activation with massive overproduction of IL-1β, IL-6, and IL-18 (with negative ANA and RF). Early initiation of IL-1 inhibitors (anakinra, canakinumab) or IL-6 receptor blockade (tocilizumab) induces rapid clinical remission, prevents chronic erosive arthritis, and minimizes glucocorticoid toxicity.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 196 (Systemic JIA — Pathogenesis & Biologic Therapy)',
  },
  {
    id: 'sba_sjia_2',
    caseId: 'case_systemic_jia',
    topicTag: 'Systemic JIA · Clinical Fever & Rash Pattern (Ch. 196)',
    difficulty: 'BOARD_HARD',
    stem: 'A 6-year-old boy has had 3 weeks of daily fever spiking to 40.0°C every evening and dropping completely to 36.7°C each morning. During fever spikes, evanescent salmon-pink macules appear over his trunk and along scratch marks on his forearm, then vanish as the temperature normalizes. He also has pericardial effusion and WBC 24,500/µL with platelets 640,000/µL. Which set of classic signs is demonstrated?',
    options: [
      'Pel-Ebstein fever with erythema marginatum.',
      'Quotidian fever with Koebner-positive evanescent salmon rash and serositis.',
      'Continuous remittent fever with Gottron papules.',
      'Tertian fever with leukocytoclastic palpable purpura.',
      'Double-quotidian fever with heliotrope rash.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Classic sJIA presents with a quotidian (once- or twice-daily) fever spiking ≥39°C and returning to baseline (≤37°C) between spikes, accompanied by an evanescent, nonpruritic salmon-colored macular rash that exhibits the Koebner phenomenon (induced by light stroking/heat), serositis (pericarditis/pleuritis), hepatosplenomegaly, lymphadenopathy, leukocytosis, and marked thrombocytosis.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 196 (Systemic JIA — Clinical Manifestations)',
  },
  {
    id: 'sba_sjia_3',
    caseId: 'case_systemic_jia',
    topicTag: 'Systemic JIA · Contraindicated DMARD (Ch. 196)',
    difficulty: 'FELLOWSHIP',
    stem: 'Which conventional synthetic DMARD is specifically CONTRAINDICATED in systemic JIA because it is poorly tolerated and carries a well-documented risk of triggering severe hypersensitivity reactions and macrophage activation syndrome (MAS)?',
    options: [
      'Methotrexate.',
      'Anakinra.',
      'Sulfasalazine.',
      'Naproxen.',
      'Tocilizumab.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Sulfasalazine is specifically avoided in systemic JIA because patients with sJIA have a high rate of severe toxic reactions, including DRESS-like hypersensitivity and precipitation of life-threatening Macrophage Activation Syndrome (MAS). Sulfasalazine is instead reserved primarily for enthesitis-related arthritis (ERA).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 196 (Systemic JIA — Pharmacologic Pitfalls)',
  },

  // =========================================================================
  // 3. Enthesitis-Related Arthritis / Juvenile Ankylosing Spondylitis (Ch. 197)
  // =========================================================================
  {
    id: 'sba_era_1',
    caseId: 'case_era_jas',
    topicTag: 'ERA / Juvenile AS · Gold Standard Imaging (Ch. 197)',
    difficulty: 'BOARD_HARD',
    stem: 'A 13-year-old HLA-B27–positive boy has 4 months of alternating buttock pain, 60 minutes of morning back stiffness that improves with soccer practice, tender Achilles insertions, and a positive modified Schober test. Plain pelvic radiographs of the sacroiliac joints are completely normal. What is the next BEST imaging modality to confirm early axial disease?',
    options: [
      'Repeat plain pelvic radiographs in 6 weeks.',
      'Technetium-99m bone scan of the lumbosacral spine.',
      'Musculoskeletal ultrasound of the sacroiliac joint space.',
      'Pelvic MRI with STIR (short tau inversion recovery) / T2 fat-suppressed sequences to detect subchondral bone marrow edema.',
      'CT scan of the lumbar spine without contrast.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: Plain radiographs detect late structural damage (erosions, sclerosis, ankylosis) that often takes years to appear in children. MRI of the sacroiliac joints with STIR/T2 fat-suppressed sequences is the gold standard to detect early active sacroiliitis (subchondral bone marrow edema/osteitis) before irreversible structural fusion occurs.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 197 (Ankylosing Spondylitis and Other Spondyloarthropathies)',
  },
  {
    id: 'sba_era_2',
    caseId: 'case_era_jas',
    topicTag: 'ERA · Axial Disease Pharmacology (Ch. 197)',
    difficulty: 'FELLOWSHIP',
    stem: 'Despite 6 weeks of full-dose scheduled naproxen, the 13-year-old boy with MRI-confirmed active bilateral sacroiliitis continues to have severe nocturnal inflammatory back pain and rising CRP. Which systemic therapy is evidence-based and effective for axial sacroiliitis?',
    options: [
      'TNF-alpha inhibitor therapy (e.g., adalimumab or etanercept).',
      'Oral methotrexate monotherapy escalated to 25 mg weekly.',
      'Oral sulfasalazine monotherapy.',
      'Low-dose daily oral prednisone for 12 months.',
      'Hydroxychloroquine 5 mg/kg/day.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: Conventional synthetic DMARDs (methotrexate and sulfasalazine) have poor efficacy for axial/sacroiliac inflammation in spondyloarthropathies (though sulfasalazine may help peripheral arthritis/enthesitis). When NSAIDs fail to control active sacroiliitis, TNF-α inhibitors (adalimumab, etanercept, infliximab) are the treatment of choice.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 197 (ERA/Juvenile AS — Management of Axial Disease)',
  },
  {
    id: 'sba_era_3',
    caseId: 'case_era_jas',
    topicTag: 'ERA vs Oligo-JIA · Uveitis Comparison (Ch. 197)',
    difficulty: 'BOARD_HARD',
    stem: 'How does the ocular inflammation associated with HLA-B27–positive enthesitis-related arthritis (ERA) classically differ from the uveitis of ANA-positive oligoarticular JIA?',
    options: [
      'ERA uveitis is typically bilateral, painless, and chronic with white conjunctivae.',
      'ERA exclusively causes posterior retinal vasculitis sparing the anterior chamber.',
      'ERA uveitis never recurs once a single course of topical corticosteroids is completed.',
      'ERA uveitis is caused by direct bacterial invasion of the aqueous humor.',
      'ERA uveitis presents as acute, symptomatic, unilateral painful red eye with photophobia and tearing.',
    ],
    correctIndex: 4,
    explanation:
      'Option E is correct: In contrast to the silent, chronic, often bilateral anterior uveitis of ANA-positive oligoarticular JIA, HLA-B27–associated spondyloarthropathy (ERA/JAS) produces acute, symptomatic, typically unilateral anterior uveitis with pain, redness, photophobia, and tearing that tends to recur and responds rapidly to urgent topical corticosteroids and mydriatics.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 197 (Extra-articular Manifestations of Spondyloarthropathies)',
  },

  // =========================================================================
  // 4. Post-Enteric Reactive Arthritis (Ch. 198)
  // =========================================================================
  {
    id: 'sba_rea_1',
    caseId: 'case_reactive_arthritis',
    topicTag: 'Reactive Arthritis · Antibiotic Stewardship (Ch. 198)',
    difficulty: 'FELLOWSHIP',
    stem: 'A 15-year-old boy develops asymmetric oligoarthritis of the right knee and left ankle, bilateral sterile conjunctivitis, and painful Achilles enthesitis 3 weeks after a self-limited episode of bloody diarrhea caused by Salmonella enterica. Stool culture is now negative and synovial fluid Gram stain/culture are sterile. What is the role of systemic antibiotics?',
    options: [
      'A 12-week course of oral ciprofloxacin reliably eradicates intra-articular bacterial antigens and shortens arthritis duration.',
      'Prolonged antibiotics do NOT alter the course of post-enteric reactive arthritis once gastroenteritis has resolved, whereas active Chlamydia trachomatis urogenital infection DOES require targeted antibiotic treatment.',
      'Intravenous vancomycin plus ceftriaxone for 4 weeks is mandatory to prevent septic chondrolysis.',
      'Oral penicillin V prophylaxis is required for 5 years to prevent valvular heart disease.',
      'Single-dose intramuscular benzathine penicillin G cures post-enteric reactive arthritis within 72 hours.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: In post-enteric reactive arthritis (triggered by Salmonella, Shigella, Yersinia, or Campylobacter), systemic antibiotics do NOT improve articular outcomes once acute enteritis has resolved. By contrast, sexually acquired reactive arthritis triggered by active Chlamydia trachomatis urethritis/cervicitis requires antimicrobial treatment (azithromycin or doxycycline) of both patient and sexual partners. Benzathine penicillin prophylaxis (Option D) is for acute rheumatic fever, not reactive arthritis.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 198 (Reactive Arthritis — Treatment)',
  },
  {
    id: 'sba_rea_2',
    caseId: 'case_reactive_arthritis',
    topicTag: 'Reactive Arthritis · Mucocutaneous & Synovial Features (Ch. 198)',
    difficulty: 'BOARD_HARD',
    stem: 'Which combination of physical and synovial fluid findings is MOST characteristic of classic reactive arthritis rather than acute bacterial septic arthritis?',
    options: [
      'Purulent synovial fluid with WBC 110,000/µL (96% PMNs), positive Gram stain, and solitary hip joint involvement.',
      'Noninflammatory synovial fluid (WBC <500/µL) with negatively birefringent needle-shaped crystals.',
      'Inflammatory sterile synovial fluid (WBC 20,000–40,000/µL), circinate balanitis, keratoderma blennorrhagica on the soles, and asymmetric lower-extremity oligoarthritis.',
      'Hemarthrosis with normal ESR/CRP and spontaneous knee ecchymoses.',
      'Migratory polyarthritis responding dramatically within 24 hours to aspirin, with elevated ASO titer and erythema marginatum.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Reactive arthritis produces sterile inflammatory synovial fluid (typically 10,000–50,000 WBC/µL), asymmetric lower-extremity oligoarthritis, enthesitis, dactylitis ("sausage digits"), sterile conjunctivitis, circinate balanitis, painless oral ulcers, and hyperkeratotic waxy psoriasiform plaques on the palms/soles termed keratoderma blennorrhagica. Option E describes acute rheumatic fever.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 198 (Reactive Arthritis — Clinical Manifestations)',
  },
  {
    id: 'sba_rea_3',
    caseId: 'case_reactive_arthritis',
    topicTag: 'Reactive Arthritis · HLA-B27 Prognosis (Ch. 198)',
    difficulty: 'FELLOWSHIP',
    stem: 'In a teenager recovering from post-enteric reactive arthritis, which laboratory marker MOST strongly predicts prolonged disease course, recurrent flares, acute anterior uveitis, and eventual progression to chronic spondyloarthropathy (ankylosing spondylitis)?',
    options: [
      'Positive anti-CCP antibody.',
      'Elevated serum IgA concentration.',
      'Positive anti-histone antibody.',
      'Positive HLA-B27 allele.',
      'Low serum C4 complement level.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: Approximately 60–80% of children with reactive arthritis carry HLA-B27. While most episodes resolve within 3–6 months, HLA-B27 positivity is strongly associated with more severe initial disease, recurrent episodes, acute anterior uveitis, sacroiliitis, and evolution into chronic enthesitis-related arthritis / ankylosing spondylitis.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 198 (Reactive Arthritis — Prognosis & Immunogenetics)',
  },

  // =========================================================================
  // 5. Pediatric SLE — Multisystem & Neuropsychiatric Flare (Ch. 199)
  // =========================================================================
  {
    id: 'sba_psle_1',
    caseId: 'case_pediatric_sle_npsle',
    topicTag: 'Pediatric SLE · ESR vs CRP Discordance (Ch. 199)',
    difficulty: 'FELLOWSHIP',
    stem: 'A 14-year-old girl with known pediatric SLE presents to the ward with fever (39.3°C), malaise, and worsening arthralgia. Her labs show ESR 98 mm/hr, low C3 (36 mg/dL), high anti-dsDNA, and a markedly elevated CRP of 185 mg/L (normal <5). What clinical interpretation is MOST crucial before escalating immunosuppression?',
    options: [
      'Marked CRP elevation is typical of uncomplicated lupus nephritis flares and rules out bacterial sepsis.',
      'High CRP specifically confirms neuropsychiatric lupus cerebritis rather than infection.',
      'CRP is suppressed by high anti-dsDNA titers, so this reading must be a laboratory error.',
      'Low C3 and high anti-dsDNA exclude concurrent bacteremia.',
      'Active SLE flares typically elevate ESR while keeping CRP normal or only mildly increased; a markedly elevated CRP strongly warns of superimposed bacterial infection (or severe serositis/arthritis) and requires thorough infectious workup.',
    ],
    correctIndex: 4,
    explanation:
      'Option E is correct: A classic clinical pearl in Nelson Ch. 199 is ESR–CRP discordance in SLE: type I interferons suppress hepatic CRP synthesis during lupus flares, so active SLE typically produces a high ESR with a normal or modestly elevated CRP. A markedly elevated CRP (especially >60–100 mg/L) in a febrile lupus patient must immediately trigger blood cultures and evaluation for serious bacterial infection (or severe serositis/MAS).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 199 (Systemic Lupus Erythematosus — Laboratory Findings)',
  },
  {
    id: 'sba_psle_2',
    caseId: 'case_pediatric_sle_npsle',
    topicTag: 'Pediatric SLE · Hydroxychloroquine & Contraception (Ch. 199)',
    difficulty: 'BOARD_HARD',
    stem: 'Which long-term management strategy applies to virtually ALL adolescents with pediatric SLE, and what critical endocrine/reproductive precaution is required in those with positive antiphospholipid antibodies?',
    options: [
      'Hydroxychloroquine (≤5 mg/kg/day) for all patients regardless of organ involvement; strictly AVOID estrogen-containing oral contraceptives due to thrombosis and flare risk.',
      'Hydroxychloroquine only if skin rash is present; prescribe combined ethinyl-estradiol pills to regulate steroid-induced amenorrhea.',
      'Lifelong daily high-dose prednisone (>1 mg/kg/day) without steroid-sparing agents.',
      'Routine prophylactic splenectomy for Coombs-positive hemolytic anemia.',
      'Routine live attenuated MMR and varicella booster vaccines during cyclophosphamide induction.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: Hydroxychloroquine (≤5 mg/kg/day actual body weight, with annual retinal screening after 5 years or earlier if high risk) is recommended for ALL children with SLE because it reduces flares, prevents organ damage/thrombosis, improves lipid profiles, and increases survival. Estrogen-containing oral contraceptives are contraindicated in SLE patients with antiphospholipid antibodies (and active lupus) due to severe thromboembolic and flare risks; progestin-only methods or IUDs are preferred.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 199 (Pediatric SLE — Long-Term Management & Counseling)',
  },
  {
    id: 'sba_psle_3',
    caseId: 'case_pediatric_sle_npsle',
    topicTag: 'Pediatric SLE · Classification & Cutaneous Clues (Ch. 199)',
    difficulty: 'BOARD_HARD',
    stem: 'Under the 2019 EULAR/ACR classification criteria for SLE, which finding is an obligatory entry criterion, and how does the classic lupus malar rash differ anatomically from dermatomyositis?',
    options: [
      'Positive anti-Smith antibody is the entry criterion; lupus malar rash characteristically crosses the nasolabial folds.',
      'Positive ANA ≥1:80 (on HEp-2 cells) is the entry criterion; lupus malar rash characteristically SPARES the nasolabial folds.',
      'Hypocomplementemia is the entry criterion; lupus oral ulcers are exquisitely painful vesicular lesions on the lips.',
      'Positive Coombs test is the entry criterion; lupus malar rash always heals with deep hypertrophic scarring.',
      'Anti-dsDNA >100 IU/mL is the entry criterion; lupus malar rash is unaffected by ultraviolet light.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: The 2019 EULAR/ACR criteria require ANA ≥1:80 as an obligatory entry criterion, followed by ≥10 weighted clinical/immunologic points. Anatomically, the photosensitive malar ("butterfly") rash of SLE bridges the cheeks and nasal bridge while classically SPARING the nasolabial folds (whereas the facial erythema of juvenile dermatomyositis often involves the nasolabial folds), and lupus palatal ulcers are typically painless.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 199 (SLE Classification Criteria & Clinical Manifestations)',
  },

  // =========================================================================
  // 6. Neonatal Lupus with Congenital Complete Heart Block (Ch. 199.1)
  // =========================================================================
  {
    id: 'sba_nle_1',
    caseId: 'case_neonatal_lupus_cchb',
    topicTag: 'Neonatal Lupus · Transplacental Antibody & Maternal Status (Ch. 199.1)',
    difficulty: 'BOARD_HARD',
    stem: 'A term newborn has a persistent ventricular rate of 52 bpm with complete AV dissociation on ECG and annular erythematous plaques around the eyes. The mother states she is completely healthy and has never been diagnosed with any autoimmune disease. Which autoantibody is MOST directly responsible, and does maternal health argue against neonatal lupus?',
    options: [
      'Maternal anti-dsDNA IgM; a healthy mother excludes neonatal lupus.',
      'Fetal de novo anti-centromere IgA; requires maternal SLE diagnosis to confirm.',
      'Transplacental maternal anti-Ro/SSA (and/or anti-La/SSB) IgG; >50% of mothers of infants with neonatal lupus are completely asymptomatic at delivery.',
      'Maternal anti-cardiolipin IgG; mothers always have active lupus nephritis.',
      'Maternal anti-Jo-1 IgG; infants require lifelong methotrexate.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Neonatal lupus erythematosus (NLE) is caused by passive transplacental transfer of maternal IgG anti-Ro/SSA (present in >90% of cases) and/or anti-La/SSB (rarely anti-U1-RNP) antibodies beginning around 16–20 weeks gestation. Remarkably, more than half of mothers are asymptomatic at the time of delivery, though many later develop Sjögren syndrome or SLE.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 199.1 (Neonatal Lupus Erythematosus — Pathogenesis)',
  },
  {
    id: 'sba_nle_2',
    caseId: 'case_neonatal_lupus_cchb',
    topicTag: 'Neonatal Lupus · Organ Reversibility & Pacing (Ch. 199.1)',
    difficulty: 'FELLOWSHIP',
    stem: 'Which pairing accurately contrasts the natural history and management of the cutaneous/hematologic versus cardiac manifestations of neonatal lupus?',
    options: [
      'Complete 3rd-degree heart block resolves spontaneously by 6–8 months as maternal IgG clears, whereas the photosensitive periorbital rash causes permanent scarring.',
      'Postnatal IVIG and high-dose methylprednisolone reverse established 3rd-degree AV block in >80% of newborns.',
      'Breastfeeding must be permanently forbidden because anti-Ro/SSA IgG in breast milk worsens congenital heart block.',
      'Cutaneous rash, cytopenias, and transaminitis are transient and resolve by 6–8 months as maternal IgG clears (requiring sun protection only), whereas established 3rd-degree congenital heart block is irreversible due to AV-node fibrosis and typically requires permanent pacemaker implantation.',
      'All infants with neonatal lupus develop pediatric SLE by age 5 years.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: Non-cardiac manifestations of NLE (annular "raccoon-eye" photosensitive rash, thrombocytopenia, neutropenia, hepatobiliary transaminitis) are self-limited and resolve by 6–8 months of age as transplacental maternal IgG is catabolized. In contrast, established complete (3rd-degree) congenital heart block reflects permanent immune-mediated fibrosis of the fetal AV node; postnatal steroids/IVIG cannot reverse complete block, and ~65–70% of affected infants require permanent pacemaker placement. Breastfeeding is NOT contraindicated.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 199.1 (Neonatal Lupus — Prognosis & Management)',
  },
  {
    id: 'sba_nle_3',
    caseId: 'case_neonatal_lupus_cchb',
    topicTag: 'Neonatal Lupus · Recurrence & Hydroxychloroquine Prevention (Ch. 199.1)',
    difficulty: 'FELLOWSHIP',
    stem: 'The mother of this newborn with congenital complete heart block asks about the risk of congenital heart block in a future pregnancy and whether any prenatal medication lowers that risk. What is the MOST accurate counseling?',
    options: [
      'Recurrence risk in subsequent pregnancies is ~15–20% (vs ~2% for a first affected child), and maternal hydroxychloroquine initiated before 10 weeks gestation reduces recurrence risk by >50%.',
      'Recurrence risk is <1%, and no prenatal medication is helpful.',
      'Recurrence risk is 100%, so future pregnancies are medically impossible.',
      'Prophylactic maternal cyclophosphamide during the first trimester prevents heart block.',
      'Serial fetal echocardiography is only needed after 34 weeks gestation.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: In an anti-Ro/SSA–positive mother, the baseline risk of fetal congenital heart block is ~2%, but once she has had one affected child, the recurrence risk rises sharply to ~15–20%. Prospective studies (including PATCH) demonstrated that maternal hydroxychloroquine (400 mg/day started before 10 weeks gestation) reduces recurrence by >50%. Weekly fetal echocardiography is performed between 16 and 26 weeks gestation (the peak window of AV-node vulnerability).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 199.1 (Neonatal Lupus — Prevention & Recurrence Counseling)',
  },

  // =========================================================================
  // 7. Juvenile Dermatomyositis (JDM) with Bulbar Involvement (Ch. 200)
  // =========================================================================
  {
    id: 'sba_jdm_1',
    caseId: 'case_juvenile_dermatomyositis',
    topicTag: 'JDM vs Adult Dermatomyositis · Malignancy & Vasculopathy (Ch. 200)',
    difficulty: 'BOARD_HARD',
    stem: 'A 7-year-old girl has violaceous periorbital heliotrope discoloration, Gottron papules over her MCP/PIP joints, proximal muscle weakness (positive Gowers sign), and abnormal nailfold capillary dropout. How does pediatric JDM fundamentally differ from adult dermatomyositis?',
    options: [
      'JDM requires an extensive whole-body CT/PET malignancy screen because >40% harbor occult carcinoma.',
      'JDM exclusively spares the skin and affects only distal hand muscles.',
      'JDM never responds to corticosteroids and requires immediate mycophenolate monotherapy.',
      'Nailfold capillaroscopy is always normal in children with JDM.',
      'Unlike adult dermatomyositis, JDM is NOT associated with occult malignancy, but carries a much higher incidence of systemic vasculopathy (gastrointestinal ulceration/perforation) and dystrophic soft-tissue calcinosis.',
    ],
    correctIndex: 4,
    explanation:
      'Option E is correct: A major board distinction in Nelson Ch. 200 is that juvenile dermatomyositis is NOT associated with occult internal malignancy (unlike adult DM, where cancer screening is mandatory). Instead, JDM is a small-vessel vasculopathy marked by nailfold capillary loop dilatation/dropout, dystrophic calcinosis cutis (up to 20–40% if under-treated), lipodystrophy, and potentially fatal GI vasculitis with bleeding or bowel perforation.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 200 (Juvenile Dermatomyositis — Clinical Distinctions)',
  },
  {
    id: 'sba_jdm_2',
    caseId: 'case_juvenile_dermatomyositis',
    topicTag: 'JDM · Muscle Enzymes & MRI Evaluation (Ch. 200)',
    difficulty: 'FELLOWSHIP',
    stem: 'A 6-year-old girl with classic Gottron papules and progressive difficulty climbing stairs has a completely NORMAL serum creatine kinase (CK = 110 U/L). Which statement BEST explains this finding and guides diagnostic confirmation?',
    options: [
      'A normal CK definitively excludes active JDM and indicates a primary conversion disorder.',
      'Serum CK can be normal in up to 20–30% of active JDM cases; all 5 muscle enzymes (CK, aldolase, AST, ALT, LDH) plus STIR T2-weighted thigh MRI should be evaluated to confirm active myositis.',
      'Elevated AST and ALT with normal CK prove autoimmune hepatitis rather than muscle inflammation.',
      'Open surgical muscle biopsy is mandatory even when pathognomonic heliotrope/Gottron rashes and proximal weakness are present.',
      'Anti-dsDNA and low C3 are required to confirm JDM when CK is normal.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Because CK may be normal in a substantial minority of children with active JDM (especially with chronicity or vasculopathic predominant inflammation), clinicians must measure ALL FIVE muscle-derived enzymes: CK, aldolase, LDH, AST, and ALT. STIR/T2 fat-suppressed MRI of the proximal thighs noninvasively demonstrates patchy symmetrical muscle edema and has largely replaced invasive EMG and muscle biopsy in classic presentations.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 200 (JDM — Laboratory & MRI Evaluation)',
  },
  {
    id: 'sba_jdm_3',
    caseId: 'case_juvenile_dermatomyositis',
    topicTag: 'JDM · Myositis-Specific Antibodies & Bulbar Emergency (Ch. 200)',
    difficulty: 'FELLOWSHIP',
    stem: 'In a child with JDM who develops nasal speech (dysphonia), coughing during liquids (bulbar dysphagia), and cutaneous ulcers, which initial therapeutic regimen and myositis-specific autoantibody (MSA) correlation are MOST accurate?',
    options: [
      'Oral NSAIDs and sunblock alone; anti-Mi-2 predicts the highest mortality from GI perforation.',
      'Oral hydroxychloroquine monotherapy; anti-TIF1γ predicts benign 2-week resolution without relapse.',
      'Urgent swallow precautions, IV pulse methylprednisolone, subcutaneous methotrexate, and high-dose IVIG; anti-NXP2 strongly associates with severe weakness, GI vasculopathy, and calcinosis, while anti-MDA5 associates with cutaneous ulceration and rapidly progressive ILD.',
      'Immediate plasmapheresis without steroids; anti-Jo-1 is the most common MSA in children (>70%).',
      'High-dose oral prednisone alone with oral barium swallow; methotrexate is contraindicated in JDM.',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: Bulbar dysfunction (dysphonia, dysphagia) is a medical emergency in JDM due to aspiration risk and requires NPO/swallow assessment plus aggressive early therapy with IV pulse methylprednisolone, methotrexate (which reduces calcinosis and steroid toxicity), and IVIG. MSA stratification is critical: anti-NXP2 (MJ) correlates with severe weakness, calcinosis, and GI vasculopathy; anti-MDA5 correlates with ulcerative skin lesions, arthritis, and rapidly progressive interstitial lung disease; anti-TIF1γ (p155/140) correlates with severe photosensitive cutaneous disease and chronic course (NOT cancer in children); anti-Mi-2 predicts a milder, steroid-responsive course.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 200 (JDM — Autoantibody Phenotypes & Management)',
  },

  // =========================================================================
  // 8. Juvenile Systemic Sclerosis (JSSc) (Ch. 201)
  // =========================================================================
  {
    id: 'sba_jssc_1',
    caseId: 'case_juvenile_systemic_sclerosis',
    topicTag: 'Juvenile Systemic Sclerosis · Scleroderma Renal Crisis (Ch. 201)',
    difficulty: 'FELLOWSHIP',
    stem: 'A 12-year-old girl with diffuse cutaneous juvenile systemic sclerosis (anti-Scl-70 positive) is started on high-dose oral prednisone (1.5 mg/kg/day) by an outside clinic. Three weeks later she develops severe headache, BP 178/114 mm Hg, rapidly rising serum creatinine, schistocytes, and thrombocytopenia. What is the diagnosis and the life-saving drug of choice?',
    options: [
      'Lupus nephritis class IV; pulse IV cyclophosphamide and double the steroid dose.',
      'Idiopathic TTP; withhold all antihypertensives and give platelet transfusions.',
      'Poststreptococcal glomerulonephritis; furosemide monotherapy.',
      'Scleroderma renal crisis (precipitated by high-dose corticosteroids); immediate ACE inhibitor therapy (e.g., captopril) even if serum creatinine rises transiently.',
      'Methotrexate nephrotoxicity; oral leucovorin rescue.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: High-dose systemic corticosteroids (>0.5 mg/kg/day prednisone equivalent) are a classic trigger of Scleroderma Renal Crisis (SRC)—an acute hyperreninemic hypertensive microangiopathy with abrupt oliguric AKI and MAHA. Immediate initiation and aggressive titration of an ACE inhibitor (classically captopril) is life-saving and must be continued even if serum creatinine briefly worsens.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 201 (Systemic Sclerosis — Renal Crisis & Steroid Precaution)',
  },
  {
    id: 'sba_jssc_2',
    caseId: 'case_juvenile_systemic_sclerosis',
    topicTag: 'Raynaud Phenomenon · Primary vs Secondary JSSc (Ch. 201)',
    difficulty: 'BOARD_HARD',
    stem: 'An adolescent girl presents with triphasic (white → blue → red) color changes of her fingers upon cold exposure. Which bedside and serologic findings reliably distinguish secondary Raynaud phenomenon of juvenile systemic sclerosis from benign primary Raynaud phenomenon?',
    options: [
      'Digital tip pitting scars/ulcers, dilated tortuous nailfold capillary loops with avascular dropout on capillaroscopy, and positive ANA with anti-topoisomerase I (anti-Scl-70) or anti-centromere antibodies.',
      'Symmetric cold sensitivity without digital ulcers, normal nailfold capillaries, and negative ANA.',
      'Unilateral forearm claudication with positive HLA-B27.',
      'Isolated livedo reticularis of the thighs with elevated ASO titer.',
      'Elevated serum uric acid and normal ESR.',
    ],
    correctIndex: 0,
    explanation:
      'Option A is correct: Primary Raynaud phenomenon is symmetric, lacks digital ischemia/ulceration, has normal nailfold capillaroscopy, and is ANA-negative. Secondary Raynaud phenomenon—often the earliest presenting sign of JSSc—shows digital pitting ulcers, abnormal nailfold capillaroscopy (giant dilated loops, microhemorrhages, avascular dropout), and positive ANA with scleroderma-specific autoantibodies (anti-Scl-70/topoisomerase I associated with diffuse cutaneous disease and ILD, or anti-centromere/anti-RNA polymerase III).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 201 (Juvenile Systemic Sclerosis — Raynaud & Capillaroscopy)',
  },
  {
    id: 'sba_jssc_3',
    caseId: 'case_juvenile_systemic_sclerosis',
    topicTag: 'Localized Scleroderma (Morphea) vs Systemic Sclerosis (Ch. 201)',
    difficulty: 'BOARD_HARD',
    stem: 'Parents of an 8-year-old child with a linear sclerotic band extending down the left forehead and scalp (en coup de sabre) ask whether their child will develop pulmonary fibrosis and esophageal dysmotility like systemic sclerosis. What is the MOST accurate response?',
    options: [
      'Over 75% of children with localized scleroderma progress to fatal systemic sclerosis within 5 years.',
      'Localized scleroderma is always positive for anti-Scl-70 and causes pulmonary arterial hypertension.',
      'Linear scleroderma requires no systemic therapy because it never causes limb-length discrepancy or facial hemiatrophy.',
      'Systemic sclerosis is 10 times more common than localized morphea in childhood.',
      'Localized scleroderma (juvenile morphea / linear scleroderma) is ~10 times more common in children than JSSc and does NOT progress to systemic visceral fibrosis, although craniofacial linear lesions require brain MRI and eye exams for local CNS/ocular involvement.',
    ],
    correctIndex: 4,
    explanation:
      'Option E is correct: Juvenile localized scleroderma (linear scleroderma, circumscribed morphea) is ~10-fold more common than JSSc in pediatrics and almost NEVER evolves into systemic sclerosis (visceral ILD, esophageal dysmotility, PAH). However, active linear scleroderma across joints causes contractures/growth arrest, and craniofacial "en coup de sabre" can cause ipsilateral CNS lesions/seizures and uveitis, warranting systemic methotrexate + corticosteroids plus neuroimaging/ophthalmology evaluation.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 201 (Localized Scleroderma vs Juvenile Systemic Sclerosis)',
  },

  // =========================================================================
  // 9. Pediatric Primary Sjögren Syndrome (Ch. 203)
  // =========================================================================
  {
    id: 'sba_sjogren_1',
    caseId: 'case_pediatric_sjogren',
    topicTag: 'Pediatric Sjögren · Recurrent Parotitis Presentation (Ch. 203)',
    difficulty: 'BOARD_HARD',
    stem: 'An 11-year-old immunized girl has experienced 5 discrete episodes of unilateral and bilateral painful parotid gland swelling over the past 18 months, repeatedly diagnosed as "recurrent mumps" despite normal amylase and negative viral PCR. She rarely complains of dry eyes or dry mouth. Which laboratory profile BEST confirms the most likely rheumatologic diagnosis?',
    options: [
      'Elevated serum ACE and noncaseating granulomas only.',
      'Positive ANA, high-titer anti-Ro/SSA and anti-La/SSB antibodies, positive rheumatoid factor, and polyclonal hypergammaglobulinemia.',
      'Positive c-ANCA (anti-PR3) with normal serum immunoglobulins.',
      'Positive anti-dsDNA with undetectable IgG levels.',
      'Elevated IgE with peripheral eosinophilia >2,500/µL.',
    ],
    correctIndex: 1,
    explanation:
      'Option B is correct: Unlike adults who present predominantly with sicca symptoms (xerophthalmia/xerostomia), >70% of children with pediatric primary Sjögren syndrome present with recurrent parotitis (often misdiagnosed as recurrent mumps or bacterial sialadenitis). Classic serology includes positive ANA, high-titer anti-Ro/SSA and anti-La/SSB, positive RF, and marked polyclonal hypergammaglobulinemia (elevated total IgG and ESR).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 203 (Sjögren Syndrome — Pediatric Presentation)',
  },
  {
    id: 'sba_sjogren_2',
    caseId: 'case_pediatric_sjogren',
    topicTag: 'Pediatric Sjögren · Distal RTA & Nephrocalcinosis (Ch. 203)',
    difficulty: 'FELLOWSHIP',
    stem: 'A 13-year-old girl with anti-Ro/SSA–positive primary Sjögren syndrome presents with acute proximal muscle weakness and fatigue. Labs show serum Na 139 mEq/L, K 2.5 mEq/L, Cl 114 mEq/L, HCO3 14 mEq/L (anion gap 11), serum pH 7.26, urine pH 6.8, and a positive urine anion gap. Renal ultrasound reveals medullary nephrocalcinosis. What is the underlying renal pathology?',
    options: [
      'Immune-complex class IV diffuse proliferative glomerulonephritis.',
      'Minimal change nephrotic syndrome with diuretic-induced alkalosis.',
      'Lymphocytic tubulointerstitial nephritis causing classic distal (Type I) renal tubular acidosis.',
      'Hyperkalemic Type IV RTA due to hyporeninemic hypoaldosteronism.',
      'Proximal (Type II) RTA with intact distal urinary acidification (urine pH <5.5).',
    ],
    correctIndex: 2,
    explanation:
      'Option C is correct: The signature renal manifestation of Sjögren syndrome is lymphocytic tubulointerstitial nephritis impairing collecting-duct H+-ATPase secretion, which causes classic distal (Type I) RTA: hyperchloremic normal-anion-gap metabolic acidosis, hypokalemia (which can cause periodic paralysis), inappropriately alkaline urine (pH >6.0 despite acidemia), positive urine anion gap, hypercalciuria, hypocitraturia, and medullary nephrocalcinosis. Treatment requires oral potassium citrate alkali replacement (and steroids/immunosuppression for active TIN).',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 203 (Sjögren Syndrome — Extraglandular Renal Disease) & Ch. 569.2',
  },
  {
    id: 'sba_sjogren_3',
    caseId: 'case_pediatric_sjogren',
    topicTag: 'Pediatric Sjögren · Pathology & Long-Term Surveillance (Ch. 203)',
    difficulty: 'FELLOWSHIP',
    stem: 'Which histopathologic criterion on minor labial salivary gland biopsy confirms Sjögren syndrome, and which TWO long-term risks require lifelong counseling for an adolescent female with anti-Ro/SSA–positive disease?',
    options: [
      'Noncaseating epithelioid granulomas; risk of osteosarcoma and pulmonary fibrosis.',
      'Leukocytoclastic vasculitis with IgA deposition; risk of intussusception and celiac disease.',
      'Amyloid Congo-red apple-green deposits; risk of acute myelogenous leukemia.',
      'Focal lymphocytic sialadenitis with a focus score ≥1 (≥50 lymphocytes per 4 mm² of glandular tissue); lifelong increased risk of B-cell MALT lymphoma (especially with persistent parotid enlargement/cryoglobulinemia) and fetal congenital heart block (neonatal lupus) in future pregnancies.',
      'Neutrophilic microabscesses; risk of chronic osteomyelitis.',
    ],
    correctIndex: 3,
    explanation:
      'Option D is correct: Minor labial salivary gland biopsy demonstrating focal lymphocytic sialadenitis with a focus score ≥1 (≥1 aggregate of ≥50 lymphocytes per 4 mm²) is the histopathologic gold standard (salivary gland ultrasound showing heterogeneous hypoechoic parenchymal lesions is an increasingly used pediatric adjunct). Adolescent females must be counseled regarding: (1) lifelong surveillance for B-cell non-Hodgkin/MALT lymphoma (red flags: persistent firm/asymmetric parotid swelling, falling C4, cryoglobulinemia, lymphadenopathy), and (2) risk of neonatal lupus/congenital heart block in future pregnancies due to transplacental anti-Ro/SSA IgG.',
    nelsonCitation: 'Nelson 22nd Ed., Ch. 203 (Sjögren Syndrome — Diagnosis & Prognosis)',
  },
];
