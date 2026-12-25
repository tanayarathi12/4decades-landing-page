import { useState } from 'react';
import { ArrowLeftRight, Play } from 'lucide-react';
import { CAREER_LIST, CAREERS, type CareerId } from '../data/careersData';

interface CareerComparatorProps {
  onOpenSimulation: (careerId: CareerId) => void;
}

const AXES: { key: keyof typeof CAREERS.vc.comparisonMetrics; label: string; hint: string }[] = [
  { key: 'creativityAndGuesswork', label: 'Creativity & Figuring Things Out', hint: 'Working without a strict rulebook' },
  { key: 'numbersAndSpreadsheets', label: 'Numbers & Deep Analysis', hint: 'Reading reports and checking math' },
  { key: 'talkingWithPeople', label: 'Talking & Building Trust', hint: 'Working closely with founders, CEOs, or families' },
  { key: 'fastDeadlines', label: 'Fast-Paced Deadlines', hint: 'Sprinting to finish big moments on time' },
  { key: 'workLifeBalance', label: 'Predictable Weekly Schedule', hint: 'Having steady evenings and weekends' },
  { key: 'longTermReward', label: 'Long-Term Wealth & Growth', hint: 'How rewards compound over 10+ years' },
];

export const CareerComparator: React.FC<CareerComparatorProps> = ({ onOpenSimulation }) => {
  const [leftId, setLeftId] = useState<CareerId>('vc');
  const [rightId, setRightId] = useState<CareerId>('ib');

  const left = CAREERS[leftId];
  const right = CAREERS[rightId];

  return (
    <section id="compare" className="py-18 lg:py-24 bg-white border-b border-[#E7E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
              Side-by-Side Comparison
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#141824] mt-1">
              Compare any two careers honestly.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={leftId}
              onChange={(e) => setLeftId(e.target.value as CareerId)}
              aria-label="Select first career"
              className="px-4 py-2.5 rounded-full bg-[#FAF8F3] border border-[#E7E2D8] text-sm font-semibold text-[#141824] cursor-pointer"
            >
              {CAREER_LIST.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <ArrowLeftRight className="w-4 h-4 text-[#64748B]" />

            <select
              value={rightId}
              onChange={(e) => setRightId(e.target.value as CareerId)}
              aria-label="Select second career"
              className="px-4 py-2.5 rounded-full bg-[#FAF8F3] border border-[#E7E2D8] text-sm font-semibold text-[#141824] cursor-pointer"
            >
              {CAREER_LIST.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E7E2D8] bg-[#FAF8F3] p-6 sm:p-8 lg:p-10 space-y-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-[#E7E2D8]">
            {[left, right].map((c, idx) => (
              <div key={`${c.id}-${idx}`} className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: c.accentHex }}>
                    {c.badgeLabel}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#141824] mt-0.5">{c.name}</h3>
                  <p className="text-xs text-[#475569] mt-1">{c.salaryAndGrowth}</p>
                </div>
                <button
                  onClick={() => onOpenSimulation(c.id)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-white shrink-0 cursor-pointer flex items-center gap-1.5 shadow-sm"
                  style={{ backgroundColor: c.accentHex }}
                >
                  <Play className="w-3 h-3 fill-current" /> Try {c.shortName}
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-5">
            {AXES.map((axis) => {
              const lVal = left.comparisonMetrics[axis.key];
              const rVal = right.comparisonMetrics[axis.key];
              return (
                <div key={axis.key} className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-sm font-bold text-[#141824]">{axis.label}</span>
                      <span className="text-xs text-[#64748B] ml-2 hidden sm:inline">
                        — {axis.hint}
                      </span>
                    </div>
                    <div className="text-xs font-bold flex items-center gap-4">
                      <span style={{ color: left.accentHex }}>
                        {left.shortName}: {lVal}%
                      </span>
                      <span style={{ color: right.accentHex }}>
                        {right.shortName}: {rVal}%
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="h-3 rounded-full bg-white border border-[#E7E2D8] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${lVal}%`, backgroundColor: left.accentHex }}
                      />
                    </div>
                    <div className="h-3 rounded-full bg-white border border-[#E7E2D8] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${rVal}%`, backgroundColor: right.accentHex }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
