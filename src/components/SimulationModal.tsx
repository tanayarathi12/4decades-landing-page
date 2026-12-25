import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { CAREERS, type CareerId } from '../data/careersData';
import { SIMULATIONS, type SimChoice } from '../data/simulationsData';

export interface SimCompletionResult {
  careerId: CareerId;
  score: number;
  affinityBoosts: Partial<Record<CareerId, number>>;
  echoFeeling: string;
}

interface SimulationModalProps {
  careerId: CareerId | null;
  onClose: () => void;
  onComplete: (result: SimCompletionResult) => void;
  onSwitchCareer: (careerId: CareerId) => void;
}

export const SimulationModal: React.FC<SimulationModalProps> = ({
  careerId,
  onClose,
  onComplete,
  onSwitchCareer,
}) => {
  const [stageIndex, setStageIndex] = useState<number>(-1);
  const [metricState, setMetricState] = useState<Record<string, number>>({});
  const [lastDeltas, setLastDeltas] = useState<Record<string, number>>({});
  const [selectedChoice, setSelectedChoice] = useState<SimChoice | null>(null);
  const [history, setHistory] = useState<SimChoice[]>([]);
  const [echoFeeling, setEchoFeeling] = useState<string>('Excited by figuring it out');

  const sim = careerId ? SIMULATIONS[careerId] : null;
  const career = careerId ? CAREERS[careerId] : null;

  const currentMetrics = useMemo(() => {
    if (!sim) return [];
    return sim.initialMetrics.map((m) => ({
      ...m,
      currentValue: metricState[m.key] ?? m.value,
      delta: lastDeltas[m.key] ?? 0,
    }));
  }, [sim, metricState, lastDeltas]);

  if (!careerId || !sim || !career) return null;

  const resetAndStart = (startIndex = 0) => {
    const init: Record<string, number> = {};
    sim.initialMetrics.forEach((m) => {
      init[m.key] = m.value;
    });
    setMetricState(init);
    setLastDeltas({});
    setSelectedChoice(null);
    setHistory([]);
    setStageIndex(startIndex);
  };

  const handleSelectChoice = (choice: SimChoice) => {
    if (selectedChoice) return;
    setSelectedChoice(choice);
    const updated: Record<string, number> = { ...metricState };
    sim.initialMetrics.forEach((m) => {
      const base = updated[m.key] ?? m.value;
      const d = choice.metricDeltas[m.key] ?? 0;
      updated[m.key] = Number((base + d).toFixed(1));
    });
    setMetricState(updated);
    setLastDeltas(choice.metricDeltas);
    setHistory((prev) => [...prev, choice]);
  };

  const handleNextStage = () => {
    setSelectedChoice(null);
    if (stageIndex + 1 < sim.stages.length) {
      setStageIndex(stageIndex + 1);
    } else {
      setStageIndex(sim.stages.length);
    }
  };

  const sharpCount = history.filter((h) => h.signalStrength === 'sharp').length;
  const totalScore = Math.min(
    98,
    58 + sharpCount * 13 + history.filter((h) => h.signalStrength === 'balanced').length * 6
  );

  const handleFinishAndSave = () => {
    const boosts: Partial<Record<CareerId, number>> = {};
    history.forEach((h) => {
      (Object.keys(h.careerAffinityBoost) as CareerId[]).forEach((k) => {
        boosts[k] = (boosts[k] ?? 0) + (h.careerAffinityBoost[k] ?? 0);
      });
    });
    onComplete({
      careerId,
      score: totalScore,
      affinityBoosts: boosts,
      echoFeeling,
    });
    onClose();
  };

  const formatMetric = (val: number, unit: string, format?: string) => {
    if (format === 'currencyM') return `$${val.toFixed(0)}`;
    if (format === 'currencyCr') return `₹${val.toFixed(1)} Cr`;
    return `${val}${unit}`;
  };

  const currentStage =
    stageIndex >= 0 && stageIndex < sim.stages.length ? sim.stages[stageIndex] : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#141824]/60 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-4xl rounded-3xl border border-[#E7E2D8] bg-[#FAF8F3] shadow-2xl overflow-hidden my-auto">
        {/* Top Bar */}
        <div className="px-5 py-4 border-b border-[#E7E2D8] bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: career.accentHex }}
            >
              {career.name}
            </span>
            <span className="text-xs font-medium text-[#64748B] hidden sm:inline">
              {sim.yourRole}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {(['vc', 'ib', 'er', 'pw'] as CareerId[]).map((id) => (
              <button
                key={id}
                onClick={() => {
                  onSwitchCareer(id);
                  setStageIndex(-1);
                  setMetricState({});
                  setLastDeltas({});
                  setSelectedChoice(null);
                  setHistory([]);
                }}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase cursor-pointer border transition-all ${
                  id === careerId
                    ? 'text-white'
                    : 'bg-white text-[#64748B] border-[#E7E2D8] hover:text-[#141824]'
                }`}
                style={
                  id === careerId
                    ? { backgroundColor: CAREERS[id].accentHex, borderColor: CAREERS[id].accentHex }
                    : undefined
                }
              >
                {id}
              </button>
            ))}
            <button
              onClick={onClose}
              className="ml-2 p-1.5 rounded-full border border-[#E7E2D8] text-[#64748B] hover:text-[#141824] bg-white cursor-pointer"
              aria-label="Close Simulation"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Scoreboard Gauges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#E7E2D8] bg-white/70">
          {currentMetrics.map((m) => (
            <div key={m.key} className="px-4 py-3 border-r border-b sm:border-b-0 border-[#E7E2D8] last:border-r-0">
              <div className="text-[11px] font-semibold text-[#64748B]">{m.label}</div>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="font-serif text-xl font-bold text-[#141824]">
                  {formatMetric(m.currentValue, m.unit, m.format)}
                </span>
                {m.delta !== 0 && (
                  <span
                    className={`text-xs font-bold ${
                      m.delta > 0 ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {m.delta > 0 ? `+${m.delta}` : m.delta}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Main Body */}
        <div className="p-6 sm:p-8">
          {/* BRIEFING */}
          {stageIndex === -1 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 rounded-2xl overflow-hidden border border-[#E7E2D8]">
                <img src={career.image} alt={career.name} className="w-full h-56 object-cover" />
              </div>
              <div className="md:col-span-7 space-y-4">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: career.accentHex }}
                >
                  Your Mission
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#141824]">{sim.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{sim.storySetup}</p>
                <button
                  onClick={() => resetAndStart(0)}
                  className="px-6 py-3.5 rounded-full text-sm font-bold text-white shadow-lg cursor-pointer inline-flex items-center gap-2 hover:brightness-110"
                  style={{ backgroundColor: career.accentHex }}
                >
                  Start Step 1 of 3
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ACTIVE STAGE */}
          {currentStage && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span
                    className="text-xs font-bold px-3 py-1 rounded-full text-white"
                    style={{ backgroundColor: career.accentHex }}
                  >
                    Step {currentStage.stageNumber} of {sim.stages.length}
                  </span>
                  <span className="text-xs font-semibold text-[#64748B]">{currentStage.timeLabel}</span>
                </div>
                <button
                  onClick={() => resetAndStart(0)}
                  className="text-xs font-semibold text-[#64748B] hover:text-[#141824] flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Restart
                </button>
              </div>

              <div>
                <h4 className="font-serif text-2xl sm:text-3xl text-[#141824]">
                  {currentStage.stageTitle}
                </h4>
                <p className="text-sm sm:text-base text-[#334155] mt-2 leading-relaxed">
                  {currentStage.situation}
                </p>
              </div>

              <div className="px-4 py-3 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-2.5 text-xs font-semibold text-amber-900">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{currentStage.quickClue}</span>
              </div>

              <div className="space-y-3">
                {currentStage.choices.map((choice) => {
                  const isPicked = selectedChoice?.id === choice.id;
                  const dimmed = selectedChoice !== null && !isPicked;
                  return (
                    <button
                      key={choice.id}
                      onClick={() => handleSelectChoice(choice)}
                      disabled={selectedChoice !== null}
                      className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all ${
                        isPicked
                          ? 'bg-white border-[#141824] shadow-md'
                          : dimmed
                          ? 'opacity-45 bg-white/60 border-[#E7E2D8]'
                          : 'bg-white border-[#E7E2D8] hover:border-[#141824]/40 hover:shadow-sm cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-bold text-sm sm:text-base text-[#141824]">
                          {choice.title}
                        </span>
                        <span
                          className="text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0"
                          style={{ backgroundColor: career.softBgHex, color: career.accentHex }}
                        >
                          {choice.tag}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B]">{choice.explanation}</p>
                    </button>
                  );
                })}
              </div>

              {selectedChoice && (
                <div className="p-5 rounded-2xl bg-white border-2 border-[#141824]/15 shadow-md space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      What Happened Next
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        selectedChoice.signalStrength === 'sharp'
                          ? 'bg-emerald-100 text-emerald-800'
                          : selectedChoice.signalStrength === 'balanced'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {selectedChoice.signalStrength === 'sharp'
                        ? 'Great Instinct!'
                        : selectedChoice.signalStrength === 'balanced'
                        ? 'Solid Choice'
                        : 'Tough Lesson'}
                    </span>
                  </div>
                  <p className="text-sm text-[#141824] leading-relaxed">
                    {selectedChoice.whatHappened}
                  </p>
                  <div className="flex justify-end">
                    <button
                      onClick={handleNextStage}
                      className="px-5 py-2.5 rounded-full text-xs font-bold text-white cursor-pointer flex items-center gap-2"
                      style={{ backgroundColor: career.accentHex }}
                    >
                      {stageIndex + 1 < sim.stages.length ? 'Next Step' : 'See Your Result'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* OUTCOME */}
          {stageIndex >= sim.stages.length && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase">
                  <CheckCircle2 className="w-4 h-4" />
                  Simulation Complete · {career.name}
                </div>
                <span className="font-serif text-2xl font-bold" style={{ color: career.accentHex }}>
                  Score: {totalScore} / 100
                </span>
              </div>

              <div>
                <h3 className="font-serif text-3xl text-[#141824]">
                  {totalScore >= 85
                    ? sim.outcomeSummary.highTitle
                    : totalScore >= 70
                    ? sim.outcomeSummary.midTitle
                    : sim.outcomeSummary.lowTitle}
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                  {totalScore >= 85
                    ? sim.outcomeSummary.highNote
                    : totalScore >= 70
                    ? sim.outcomeSummary.midNote
                    : sim.outcomeSummary.lowNote}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#E7E2D8] space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#7C3AED]">
                  <Sparkles className="w-4 h-4" />
                  Mind Echo — How did this work actually feel to you?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    'Excited by figuring it out',
                    'Loved the fast pressure',
                    'Felt stressed by the conflict',
                    'Curious to learn more',
                  ].map((feeling) => (
                    <button
                      key={feeling}
                      onClick={() => setEchoFeeling(feeling)}
                      className={`p-3 rounded-xl text-left text-xs font-semibold border cursor-pointer transition-all ${
                        echoFeeling === feeling
                          ? 'bg-[#F7F3FF] border-[#7C3AED] text-[#141824]'
                          : 'bg-[#FAF8F3] border-[#E7E2D8] text-[#475569]'
                      }`}
                    >
                      {feeling}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => resetAndStart(0)}
                  className="px-4 py-2.5 rounded-full text-xs font-semibold border border-[#E7E2D8] bg-white text-[#475569] hover:text-[#141824] cursor-pointer"
                >
                  Play Again
                </button>
                <button
                  onClick={handleFinishAndSave}
                  className="px-6 py-3 rounded-full text-sm font-bold text-white cursor-pointer flex items-center gap-2 shadow-md"
                  style={{ backgroundColor: career.accentHex }}
                >
                  Save to My Career Fit Report
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
