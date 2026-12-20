import React from 'react';
import { EcgPattern } from '../types/clinical';

interface EcgVisualizerProps {
  pattern: EcgPattern;
  hr: number;
}

/**
 * Generates medically representative single-lead / precordial ECG SVG path segments
 * on standard 1mm/5mm clinical ECG graph paper for educational waveform recognition.
 */
function buildEcgPath(pattern: EcgPattern): string {
  const baseline = 58;
  const beats = pattern === 'ATRIAL_FIBRILLATION_RVR' ? 5 : pattern === 'SINUS_TACHYCARDIA' || pattern === 'SINUS_TACHY_S1Q3T3' ? 5 : 4;
  let d = `M 0 ${baseline}`;
  let x = 8;

  for (let b = 0; b < beats; b++) {
    const rrSpacing =
      pattern === 'ATRIAL_FIBRILLATION_RVR'
        ? [52, 74, 48, 86, 62][b % 5]
        : pattern === 'SINUS_TACHYCARDIA' || pattern === 'SINUS_TACHY_S1Q3T3'
          ? 70
          : 92;

    if (pattern === 'ATRIAL_FIBRILLATION_RVR') {
      // Irregularly irregular fibrillatory f-waves, absent P wave
      for (let fx = 0; fx < 16; fx += 4) {
        d += ` L ${x + fx} ${baseline + (fx % 8 === 0 ? -2.2 : 2.2)}`;
      }
      x += 16;
      // Narrow QRS
      d += ` L ${x + 3} ${baseline + 5} L ${x + 7} ${baseline - 34} L ${x + 11} ${baseline + 8} L ${x + 15} ${baseline}`;
      // T wave
      d += ` Q ${x + 25} ${baseline - 11} ${x + 34} ${baseline}`;
      x += rrSpacing - 16;
      d += ` L ${x} ${baseline}`;
      continue;
    }

    // Standard P wave
    d += ` L ${x + 4} ${baseline} Q ${x + 9} ${baseline - 7} ${x + 14} ${baseline} L ${x + 20} ${baseline}`;

    if (pattern === 'ANTERIOR_STEMI') {
      // Tombstone convex ST-segment elevation merging into broad T wave (Lead V2/V3)
      d += ` L ${x + 23} ${baseline + 4} L ${x + 27} ${baseline - 32} L ${x + 31} ${baseline - 16}`;
      d += ` Q ${x + 44} ${baseline - 25} ${x + 56} ${baseline}`;
    } else if (pattern === 'ELECTRICAL_ALTERNANS') {
      // Alternating beat-to-beat QRS amplitude
      const amp = b % 2 === 0 ? 34 : 15;
      d += ` L ${x + 23} ${baseline + 3} L ${x + 27} ${baseline - amp} L ${x + 31} ${baseline + 6} L ${x + 35} ${baseline}`;
      d += ` Q ${x + 46} ${baseline - 8} ${x + 56} ${baseline}`;
    } else if (pattern === 'PEAKED_T_HYPERKALEMIA') {
      // Tall narrow tented peaked T waves
      d += ` L ${x + 23} ${baseline + 4} L ${x + 27} ${baseline - 30} L ${x + 32} ${baseline + 7} L ${x + 37} ${baseline}`;
      d += ` L ${x + 44} ${baseline - 26} L ${x + 51} ${baseline}`;
    } else if (pattern === 'SINUS_TACHY_S1Q3T3') {
      // Prominent Q wave, narrow R, inverted T wave (Lead III)
      d += ` L ${x + 24} ${baseline + 12} L ${x + 28} ${baseline - 22} L ${x + 32} ${baseline + 4} L ${x + 36} ${baseline}`;
      d += ` Q ${x + 45} ${baseline + 14} ${x + 54} ${baseline}`;
    } else {
      // Normal sinus / Sinus tachycardia
      d += ` L ${x + 23} ${baseline + 4} L ${x + 27} ${baseline - 34} L ${x + 31} ${baseline + 7} L ${x + 35} ${baseline}`;
      d += ` Q ${x + 47} ${baseline - 11} ${x + 58} ${baseline}`;
    }

    x += rrSpacing;
    d += ` L ${x} ${baseline}`;
  }

  return d;
}

const LEAD_LABEL: Record<EcgPattern, string> = {
  NORMAL_SINUS: 'Lead II · 25 mm/s · 10 mm/mV',
  ANTERIOR_STEMI: 'Lead V3 · 25 mm/s · ST Elevation',
  SINUS_TACHY_S1Q3T3: 'Lead III · 25 mm/s · S1Q3T3 / RV Strain',
  ELECTRICAL_ALTERNANS: 'Lead II · 25 mm/s · Low Voltage + Alternans',
  ATRIAL_FIBRILLATION_RVR: 'Lead II · 25 mm/s · Irregularly Irregular',
  PEAKED_T_HYPERKALEMIA: 'Lead V4 · 25 mm/s · Tented T Waves',
  SINUS_TACHYCARDIA: 'Lead II · 25 mm/s · Sinus Tachycardia',
};

export const EcgVisualizer: React.FC<EcgVisualizerProps> = ({ pattern, hr }) => {
  const path = buildEcgPath(pattern);

  return (
    <div className="rounded-lg border border-[#FECDD3] bg-[#FFF5F5] overflow-hidden">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#FECDD3] text-[11px] font-mono text-[#9F1239]">
        <span>{LEAD_LABEL[pattern]}</span>
        <span className="tabular-nums font-semibold">HR {hr} bpm</span>
      </div>
      <div className="relative h-24 w-full">
        <svg viewBox="0 0 400 96" className="w-full h-full block" preserveAspectRatio="none">
          <defs>
            <pattern id="ecgSmallGrid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#FECDD3" strokeWidth="0.5" />
            </pattern>
            <pattern id="ecgBigGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="url(#ecgSmallGrid)" />
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FDA4AF" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect width="400" height="96" fill="url(#ecgBigGrid)" />
          <path
            d={path}
            fill="none"
            stroke="#0F172A"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
