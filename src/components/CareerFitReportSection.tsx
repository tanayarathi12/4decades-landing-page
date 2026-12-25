import { Award, CheckCircle2, FileText, Play, Sparkles, TrendingUp } from 'lucide-react';
import { CAREERS, type CareerId } from '../data/careersData';
import type { SimCompletionResult } from './SimulationModal';

interface CareerFitReportSectionProps {
  fitScores: Record<CareerId, number>;
  completedResults: Partial<Record<CareerId, SimCompletionResult>>;
  onOpenSimulation: (careerId: CareerId) => void;
  onOpenCohortModal: () => void;
}

export const CareerFitReportSection: React.FC<CareerFitReportSectionProps> = ({
  fitScores,
  completedResults,
  onOpenSimulation,
  onOpenCohortModal,
}) => {
  const sortedIds = (Object.keys(fitScores) as CareerId[]).sort(
    (a, b) => fitScores[b] - fitScores[a]
  );
  const topId = sortedIds[0];
  const secondId = sortedIds[1];
  const topCareer = CAREERS[topId];
  const secondCareer = CAREERS[secondId];
  const completedCount = Object.keys(completedResults).length;

  return (
    <section id="fit-report" className="py-18 lg:py-24 bg-[#FAF8F3] border-b border-[#E7E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
              {completedCount > 0 ? 'Your Live Career Fit Report' : 'Interactive Sample Report'}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#141824] mt-1">
              Know which career fits—and why.
            </h2>
          </div>
          <div className="text-xs font-bold px-3.5 py-2 rounded-full bg-white border border-[#E7E2D8] text-[#475569]">
            Simulations Completed: <span className="text-[#141824]">{completedCount} / 4</span>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E7E2D8] bg-white p-6 sm:p-10 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E7E2D8] mb-8">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-white"
                style={{ backgroundColor: topCareer.accentHex }}
              >
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#64748B]">
                  4Decades Personal Career Report
                </div>
                <div className="font-serif text-2xl text-[#141824]">
                  {completedCount > 0 ? 'Your Live Match Profile' : 'Sample Student Report (Live Preview)'}
                </div>
              </div>
            </div>

            <span
              className="text-xs font-bold px-4 py-1.5 rounded-full text-white"
              style={{ backgroundColor: topCareer.accentHex }}
            >
              #1 Match: {topCareer.name} ({fitScores[topId]}%)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              {sortedIds.map((id, rank) => {
                const c = CAREERS[id];
                const score = fitScores[id];
                const simRes = completedResults[id];
                return (
                  <div
                    key={id}
                    className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E7E2D8] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold text-[#64748B]">#{rank + 1}</span>
                        <span className="font-bold text-[#141824]">{c.name}</span>
                        {simRes && (
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            Score: {simRes.score}/100
                          </span>
                        )}
                      </div>
                      <span className="font-serif text-xl font-bold" style={{ color: c.accentHex }}>
                        {score}%
                      </span>
                    </div>

                    <div className="h-2.5 rounded-full bg-white border border-[#E7E2D8] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${score}%`, backgroundColor: c.accentHex }}
                      />
                    </div>

                    {simRes ? (
                      <div className="text-xs text-[#475569]">
                        Mind Echo: “{simRes.echoFeeling}”
                      </div>
                    ) : (
                      <div className="flex items-center justify-between text-xs text-[#64748B]">
                        <span>Try this simulation to personalize your score</span>
                        <button
                          onClick={() => onOpenSimulation(id)}
                          className="font-bold hover:underline cursor-pointer flex items-center gap-1"
                          style={{ color: c.accentHex }}
                        >
                          <Play className="w-3 h-3 fill-current" /> Play {c.shortName}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div
                className="p-6 rounded-2xl border space-y-3"
                style={{ backgroundColor: topCareer.softBgHex, borderColor: topCareer.borderHex }}
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase" style={{ color: topCareer.accentHex }}>
                  <Award className="w-4 h-4" />
                  Why {topCareer.name} Fits You Best
                </div>
                <p className="text-sm text-[#141824] leading-relaxed">
                  {topCareer.simpleSummary}
                </p>
                <div className="pt-2 border-t border-black/10 space-y-1.5 text-xs text-[#334155]">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5 text-[#D97706]" />
                    <span>
                      Strong #2 Option: <strong>{secondCareer.name}</strong> ({fitScores[secondId]}%)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Superpower: {topCareer.superpower}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#141824] text-white space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
                  Ready for the Full 4Decades Experience?
                </div>
                <h4 className="font-serif text-2xl leading-snug">
                  Unlock all Mind Compass insights, full simulations & your personalized report.
                </h4>
                <button
                  onClick={onOpenCohortModal}
                  className="w-full py-3.5 rounded-full text-sm font-bold bg-[#FF5A36] text-white hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Start Your Free Diagnostic
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
