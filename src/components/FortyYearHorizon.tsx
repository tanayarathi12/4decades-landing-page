import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { CareerId } from '../data/careersData';
import { StaggerText } from './StaggerText';

interface FortyYearHorizonProps {
  onOpenSimulation: (careerId: CareerId) => void;
}

const MILESTONES = [
  {
    year: 1,
    label: 'Year 1',
    blindTitle: 'Looks glamorous on LinkedIn',
    blindNote: 'You picked a famous job title without ever testing the daily work.',
    testedTitle: 'Day-1 clarity & confidence',
    testedNote: 'You already experienced the real work in 4Decades before signing an offer.',
  },
  {
    year: 5,
    label: 'Year 5',
    blindTitle: 'Silent burnout & reset #1',
    blindNote: 'You realize you hate the daily rhythm and switch paths—restarting near zero.',
    testedTitle: 'Compounding momentum',
    testedNote: 'Because the daily work fits how you think, you earn trust and promotions faster.',
  },
  {
    year: 15,
    label: 'Year 15',
    blindTitle: 'Playing catch-up',
    blindNote: 'A second switch costs years of specialized network and compounding.',
    testedTitle: 'Leading desks & big decisions',
    testedNote: 'You’re a Partner, VP, or Senior Strategist in a seat that still energizes you.',
  },
  {
    year: 40,
    label: 'Year 40',
    blindTitle: '4 decades of “what if?”',
    blindNote: 'A career built on trial-and-error instead of deliberate fit.',
    testedTitle: '4 decades of mastery',
    testedNote: '2,080 weeks spent doing work that matched your mind from week one.',
  },
];

export const FortyYearHorizon: React.FC<FortyYearHorizonProps> = ({ onOpenSimulation }) => {
  const [selectedYearIdx, setSelectedYearIdx] = useState(1);
  const milestone = MILESTONES[selectedYearIdx];

  return (
    <section className="py-18 lg:py-24 bg-[#0E131F] text-white border-b border-white/10 overflow-hidden relative">
      <div className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#FF5A36]/15 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FFDA00] mb-2">
              <Sparkles className="w-3.5 h-3.5" /> The 40-Year Horizon
            </span>
            <StaggerText
              text="3 weeks of testing vs. 40 years of guessing."
              className="font-display text-3xl sm:text-5xl leading-[1.03] text-white"
              highlightWord="testing"
              highlightClass="bg-[#FFDA00] text-[#0E0E0E]"
            />
          </div>
          <p className="text-sm text-slate-300 max-w-md">
            Click any year along the timeline to see how trying the work early changes your entire 40-year trajectory.
          </p>
        </div>

        {/* Interactive Timeline Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {MILESTONES.map((m, idx) => {
            const active = idx === selectedYearIdx;
            return (
              <button
                key={m.year}
                onClick={() => setSelectedYearIdx(idx)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#0E131F] border-white shadow-xl scale-[1.02]'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="text-xs font-extrabold uppercase tracking-wider opacity-70">
                  {m.label}
                </div>
                <div className="font-serif text-xl font-semibold mt-1">{m.testedTitle}</div>
              </button>
            );
          })}
        </div>

        {/* Interactive Dual-Curve SVG Visualizer */}
        <div className="rounded-3xl border border-white/15 bg-[#141B2D] p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <svg viewBox="0 0 600 260" className="w-full h-auto overflow-visible">
                {/* Grid lines */}
                {[50, 110, 170, 220].map((y) => (
                  <line
                    key={y}
                    x1="20"
                    y1={y}
                    x2="580"
                    y2={y}
                    stroke="rgba(255,255,255,0.08)"
                    strokeDasharray="4 4"
                  />
                ))}

                {/* Path A: Guessing Blindly (dips & resets) */}
                <path
                  d="M 30 210 Q 110 150, 170 165 T 290 190 T 430 140 T 570 135"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                />

                {/* Path B: Tried With 4Decades (smooth exponential compounding) */}
                <path
                  d="M 30 210 C 160 195, 290 120, 570 30"
                  fill="none"
                  stroke="#FFDA00"
                  strokeWidth="4.5"
                />

                {/* Highlighted Year Marker */}
                {(() => {
                  const coords = [
                    { x: 65, yGood: 202, yBlind: 192 },
                    { x: 185, yGood: 162, yBlind: 168 },
                    { x: 350, yGood: 102, yBlind: 162 },
                    { x: 555, yGood: 35, yBlind: 135 },
                  ][selectedYearIdx];
                  return (
                    <g>
                      <line
                        x1={coords.x}
                        y1="20"
                        x2={coords.x}
                        y2="230"
                        stroke="rgba(255,218,0,0.45)"
                        strokeWidth="2"
                      />
                      <circle cx={coords.x} cy={coords.yGood} r="9" fill="#FFDA00" />
                      <circle cx={coords.x} cy={coords.yBlind} r="7" fill="#94A3B8" />
                    </g>
                  );
                })()}

                <text x="30" y="246" fill="#94A3B8" fontSize="11" fontWeight="600">
                  YEAR 1
                </text>
                <text x="175" y="246" fill="#94A3B8" fontSize="11" fontWeight="600">
                  YEAR 5
                </text>
                <text x="340" y="246" fill="#94A3B8" fontSize="11" fontWeight="600">
                  YEAR 15
                </text>
                <text x="530" y="246" fill="#FFDA00" fontSize="11" fontWeight="700">
                  YEAR 40
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-2xl bg-[#FFDA00]/10 border border-[#FFDA00]/40 space-y-1.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#FFDA00]">
                  With 4Decades ({milestone.label})
                </div>
                <div className="font-serif text-xl text-white">{milestone.testedTitle}</div>
                <p className="text-xs text-slate-200 leading-relaxed">{milestone.testedNote}</p>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Guessing Blindly ({milestone.label})
                </div>
                <div className="font-serif text-xl text-slate-200">{milestone.blindTitle}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{milestone.blindNote}</p>
              </div>

              <button
                onClick={() => onOpenSimulation('vc')}
                className="btn-kinetic text-[#0E0E0E] w-full"
                style={{ ['--btn-bg' as string]: '#FFDA00' }}
              >
                Try Your First Simulation Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
