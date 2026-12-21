import React from 'react';
import { DEPARTMENTS } from '../data/departments';
import { ActivePatient, DepartmentId, LanguageCode } from '../types/clinical';
import { t } from '../utils/i18n';
import { formatTaka } from '../utils/currency';
import { MapPin, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface DepartmentsPanelProps {
  patients: ActivePatient[];
  budget: number;
  installedUpgrades: string[];
  lang: LanguageCode;
  onPurchaseUpgrade: (upgradeId: string, cost: number) => void;
  onJumpToDepartment: (deptId: DepartmentId) => void;
}

export const DepartmentsPanel: React.FC<DepartmentsPanelProps> = ({
  patients,
  budget,
  installedUpgrades,
  lang,
  onPurchaseUpgrade,
  onJumpToDepartment,
}) => {
  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE4EC] pb-4 sm:pb-5">
        <div>
          <div className="text-xs font-medium text-[#64748B] mb-1">
            Pandoras Box The Game · Victoria Pediatric Hospital · 10 Pediatric Wings
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F2537] tracking-tight">
            Pediatric Wings &amp; Clinical Facilities
          </h1>
          <p className="text-xs sm:text-sm text-[#475569] mt-1 max-w-2xl">
            Every pediatric nephrology, critical care, dialysis, biopsy pathology, genetics, and transplant unit operates in its own wing with dedicated equipment and attending pediatric specialists.
          </p>
        </div>
        <div className="text-left sm:text-right shrink-0">
          <div className="text-xs text-[#64748B]">{t(lang, 'budget')}</div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-[#0D7A6F] tabular-nums">
            {formatTaka(budget)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {DEPARTMENTS.map((dept) => {
          const activeInDept = patients.filter(
            (p) => p.currentDepartment === dept.id && p.status !== 'DISCHARGED' && p.status !== 'DECEASED'
          );
          const totalCapacity = dept.rooms.reduce((sum, r) => sum + r.capacity, 0);

          return (
            <section
              key={dept.id}
              className="bg-white border border-[#DCE4EC] rounded-xl p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5"
            >
              <div className="space-y-3.5 sm:space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B] mb-1">
                      <span className="font-mono font-semibold" style={{ color: dept.accentHex }}>
                        {dept.shortCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{dept.chiefTitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {activeInDept.length}/{totalCapacity} Occupied
                      </span>
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-[#0F2537]">
                      {lang === 'bn' ? dept.nameBn : dept.name}
                    </h2>
                    <p className="text-xs text-[#475569] mt-1 leading-relaxed">{dept.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToDepartment(dept.id)}
                    className="self-start min-h-[40px] px-3.5 py-2 text-xs font-semibold text-[#0F2537] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>View Wing</span>
                  </button>
                </div>

                {/* Rooms & Staffing Table */}
                <div className="border-t border-[#E2E8F0] pt-3">
                  <div className="text-xs font-semibold text-[#0F2537] mb-2">
                    Rooms &amp; Assigned Facilities ({dept.rooms.length})
                  </div>
                  <div className="divide-y divide-[#F1F5F9]">
                    {dept.rooms.map((room) => (
                      <div
                        key={room.id}
                        className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-[#0F2537]">{room.name}</span>
                          <span className="text-[#64748B] block sm:inline sm:ml-2">
                            {room.staffName} · {room.staffRole}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] sm:text-xs text-[#475569] tabular-nums shrink-0">
                          {room.equipment.length} units · Cap {room.capacity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Equipment Upgrade Row */}
              {dept.upgrades.map((upg) => {
                const isInstalled = installedUpgrades.includes(upg.id);
                const canAfford = budget >= upg.cost;
                return (
                  <div
                    key={upg.id}
                    className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#0F2537] flex items-center gap-1.5">
                        {isInstalled && <CheckCircle2 className="w-3.5 h-3.5 text-[#047857]" />}
                        <span>Facility Upgrade: {upg.name}</span>
                      </div>
                      <p className="text-xs text-[#64748B] mt-0.5">{upg.clinicalBenefit}</p>
                    </div>
                    {isInstalled ? (
                      <span className="text-xs font-mono font-semibold text-[#047857] shrink-0">
                        {t(lang, 'installed')}
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => onPurchaseUpgrade(upg.id, upg.cost)}
                        className="w-full sm:w-auto min-h-[44px] px-3.5 py-2 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B665D] disabled:opacity-40 rounded-lg transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        <span>
                          {t(lang, 'upgradeFacility')} · {formatTaka(upg.cost)}
                        </span>
                      </button>
                    )}
                  </div>
                );
              })}
            </section>
          );
        })}
      </div>
    </div>
  );
};
