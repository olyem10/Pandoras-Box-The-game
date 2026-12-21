import { ClinicalCase, InvestigationResultData } from '../types/clinical';
import { GLOMERULAR_CASES } from './casesGlomerular';
import { TUBULAR_RENAL_CASES } from './casesTubularRenal';
import { RHEUM_ARTHRITIS_CTD_CASES } from './casesRheumArthritisCtd';
import { RHEUM_VASCULITIS_SYSTEMIC_CASES } from './casesRheumVasculitisSystemic';

export const CLINICAL_CASES: ClinicalCase[] = [
  ...GLOMERULAR_CASES,
  ...TUBULAR_RENAL_CASES,
  ...RHEUM_ARTHRITIS_CTD_CASES,
  ...RHEUM_VASCULITIS_SYSTEMIC_CASES,
];

export function getCaseById(id: string): ClinicalCase | undefined {
  return CLINICAL_CASES.find((c) => c.id === id);
}

export function getFallbackInvestigationResult(invId: string): InvestigationResultData {
  switch (invId) {
    case 'ua_microscopy':
      return {
        summary: 'Routine urinalysis unremarkable: specific gravity 1.016, pH 6.0, negative blood, negative protein, no cellular casts.',
        metrics: [
          { label: 'Urine Dipstick Blood / Protein', value: 'Negative / Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
          { label: 'Spot uPr:uCr Ratio', value: '0.11', unit: 'mg/mg', reference: '<0.2 (>2 yr)', flag: 'NORMAL' },
        ],
      };
    case 'renal_panel_electrolytes':
      return {
        summary: 'Age-appropriate serum creatinine, BUN, electrolytes, albumin, calcium, phosphorus, and lipid profile within pediatric reference limits.',
        metrics: [
          { label: 'Serum Creatinine', value: '0.52', unit: 'mg/dL', reference: '0.3–0.8', flag: 'NORMAL' },
          { label: 'Serum K+ / HCO3-', value: '4.1 / 23', unit: 'mEq/L', reference: '3.5–5.0 / 20–26', flag: 'NORMAL' },
          { label: 'Serum Albumin', value: '4.1', unit: 'g/dL', reference: '3.5–5.0', flag: 'NORMAL' },
        ],
      };
    case 'cbc_smear_coombs':
      return {
        summary: 'Age-normal hemoglobin, WBC differential, and platelets; peripheral blood smear shows no schistocytes, spherocytes, or eosinophilia; direct Coombs negative.',
        metrics: [
          { label: 'Hemoglobin / Platelets', value: '12.4 / 285k', unit: 'g/dL | /mm³', reference: 'Normal for age', flag: 'NORMAL' },
          { label: 'Peripheral Smear & Coombs', value: 'No schistocytes / Neg', unit: '', reference: 'Normal', flag: 'NORMAL' },
        ],
      };
    case 'complement_serology':
      return {
        summary: 'Normal serum complement C3, C4, and CH50; ASO and anti-DNase B streptococcal titers within normal limits.',
        metrics: [
          { label: 'Serum C3', value: '118', unit: 'mg/dL', reference: '90–180', flag: 'NORMAL' },
          { label: 'Serum C4', value: '27', unit: 'mg/dL', reference: '15–45', flag: 'NORMAL' },
          { label: 'ASO / Anti-DNase B', value: 'Normal', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      };
    case 'autoimmune_panel':
      return {
        summary: 'ANA, anti-dsDNA, c-ANCA/PR3, p-ANCA/MPO, anti-GBM, and anti-PLA2R antibodies all negative.',
        metrics: [
          { label: 'ANA / Anti-dsDNA', value: 'Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
          { label: 'ANCA / Anti-GBM / PLA2R', value: 'Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      };
    case 'urine_indices_acidbase':
      return {
        summary: 'Venous blood gas, blood anion gap, urinary sodium/chloride/osmolality, and plasma renin/aldosterone are unremarkable for age.',
        metrics: [
          { label: 'Venous pH / Blood AG', value: '7.39 / 10', unit: '| mEq/L', reference: '7.35–7.45 / <12', flag: 'NORMAL' },
          { label: 'Urine Osmolality', value: '520', unit: 'mOsm/kg', reference: '300–900', flag: 'NORMAL' },
        ],
      };
    case 'urine_culture_stool':
      return {
        summary: 'Urine bacterial culture, blood culture, stool STEC assay, TB IGRA, and viral PCR studies show no active pathogen.',
        metrics: [
          { label: 'Microbiology / Viral PCR', value: 'Negative / No growth', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      };
    case 'renal_usg_doppler':
      return {
        summary: 'Age-appropriate bilateral renal size and cortical echogenicity; normal corticomedullary differentiation; no cysts, stones, hydronephrosis, or venous thrombus.',
        imagingModality: 'USG',
        imagingFindings: [
          'Normal bilateral renal parenchymal echogenicity and length for age.',
          'Patent renal arteries and veins on Doppler; normal bladder wall.',
        ],
      };
    case 'ct_mri_nuclear':
      return {
        summary: 'Cross-sectional / nuclear study demonstrates no focal parenchymal necrosis, obstruction, interstitial lung disease, or intracranial signal abnormality.',
        imagingModality: 'CT_ABD',
        imagingFindings: [
          'No papillary/cortical necrosis, hydronephrosis, ILD, or intracranial PRES/sinus thrombosis.',
        ],
      };
    case 'cxr_cardiac':
      return {
        summary: 'Clear pediatric lung fields, normal cardiothoracic ratio, and normal sinus rhythm on 12-lead ECG without AV block or hyperkalemic T-wave changes.',
        ecgPattern: 'NORMAL_SINUS',
        imagingModality: 'CXR',
        imagingFindings: [
          'Clear bilateral lungs with no hilar adenopathy, pulmonary edema, or alveolar hemorrhage.',
          '12-Lead ECG: Normal sinus rhythm for age; normal PR, QTc, and T-wave morphology.',
        ],
      };
    case 'renal_biopsy':
      return {
        summary: 'Biopsy not clinically indicated or demonstrates nonspecific mild reactive changes without crescents, immune deposits, or basement membrane splitting.',
        imagingModality: 'BIOPSY',
        imagingFindings: [
          'No diagnostic glomerular crescentic, immune-complex, or ultrastructural lesion identified.',
        ],
      };
    case 'genetics_audiology_eye':
      return {
        summary: 'Targeted pediatric genetic panel, formal audiogram, and slit-lamp ophthalmologic exam reveal no syndromic mutation, hearing loss, uveitis, or ocular crystal/lenticonus abnormality.',
        imagingModality: 'GENETICS',
        imagingFindings: [
          'No pathogenic variants detected on targeted pediatric nephrology/rheumatology gene panel.',
          'Normal slit-lamp ocular examination (no anterior chamber cells/flare or uveitis) and age-normal audiometry.',
        ],
      };
    case 'rheum_inflammatory_markers':
      return {
        summary: 'Acute-phase reactants (ESR, CRP), ferritin, fibrinogen, triglycerides, muscle enzymes (CK, aldolase, LDH), liver transaminases, and serum ACE/calcitriol are within normal pediatric limits.',
        metrics: [
          { label: 'ESR / CRP', value: '8 / 1.4', unit: 'mm/hr | mg/L', reference: '<15 / <5.0', flag: 'NORMAL' },
          { label: 'Ferritin / Fibrinogen', value: '42 / 285', unit: 'ng/mL | mg/dL', reference: '15–140 / 200–400', flag: 'NORMAL' },
          { label: 'CK / Aldolase / AST', value: '88 / 4.8 / 26', unit: 'U/L', reference: 'Normal for age', flag: 'NORMAL' },
        ],
      };
    case 'rheum_autoantibodies_hla':
      return {
        summary: 'Rheumatology autoantibody & HLA profile unremarkable: ANA, RF, anti-CCP, anti-Ro/SSA, anti-La/SSB, anti-Scl-70, myositis-specific autoantibodies (MSA), aPL, and HLA-B27/B51 are all negative.',
        metrics: [
          { label: 'ANA / RF / Anti-CCP', value: 'All Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
          { label: 'Ro/La / Scl-70 / MSA / HLA-B27', value: 'All Negative', unit: '', reference: 'Negative', flag: 'NORMAL' },
        ],
      };
    case 'echo_angiography_msk':
      return {
        summary: '2D Echocardiography demonstrates normal intracardiac anatomy, normal coronary artery z-scores (<+1.0), no pericardial effusion, and preserved ventricular function; targeted MSK/vascular imaging shows no active myositis, sacroiliitis, or arteritis.',
        imagingModality: 'ECHO',
        imagingFindings: [
          'Normal coronary artery dimensions and preserved biventricular systolic function (LVEF 64%).',
          'No sacroiliac marrow edema, inflammatory myopathy, or large/medium-vessel arterial stenosis or microaneurysm.',
        ],
      };
    case 'tissue_biopsy_pathology':
      return {
        summary: 'Targeted extrarenal tissue biopsy not indicated or reveals benign reactive tissue without leukocytoclastic/necrotizing vasculitis, hemophagocytosis, lymphocytic sialadenitis, noncaseating granulomas, or Congo red amyloid birefringence.',
        imagingModality: 'BIOPSY',
        imagingFindings: [
          'No vasculitis, granulomatous inflammation, hemophagocytosis, or amyloid deposition identified.',
        ],
      };
    default:
      return {
        summary: 'Study completed within normal pediatric reference limits.',
      };
  }
}
