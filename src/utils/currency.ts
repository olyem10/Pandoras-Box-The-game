import { ClinicalCase } from '../types/clinical';
import { getInvestigationById } from '../data/investigations';

/**
 * Formats an integer/number as Bangladeshi Taka (৳).
 */
export function formatTaka(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `৳${safe.toLocaleString('en-US')}`;
}

/**
 * Calculates a fair yet disciplined minimum diagnostic investigation budget (in BDT ৳)
 * tailored to each clinical case's essential workup plus a tight stewardship margin.
 */
export function calculateCaseDiagnosticBudget(caseData: ClinicalCase): number {
  const keyCost = caseData.keyInvestigations.reduce((sum, invId) => {
    const def = getInvestigationById(invId);
    return sum + (def ? def.cost : 0);
  }, 0);

  if (keyCost <= 0) {
    return 2000;
  }

  // Exact essential tests + ৳1,500 clinical differential margin, rounded up to nearest ৳500
  return Math.ceil((keyCost + 1500) / 500) * 500;
}

/**
 * Unbiased Fisher-Yates shuffle returning a new array.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
