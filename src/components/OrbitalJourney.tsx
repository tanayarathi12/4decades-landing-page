import { useState } from 'react';
import {
  ArrowRight,
  Compass,
  FileBarChart2,
  Gamepad2,
  HeartHandshake,
  Layers,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  CAREER_LIST,
  CAREERS,
  type CareerId,
  MIND_COMPASS_QUESTIONS,
} from '../data/careersData';
import { StaggerText } from './StaggerText';

interface OrbitalJourneyProps {
  compassValues: Record<string, number>;
  onUpdateCompass: (id: string, value: number) => void;
  echoFeelings: Record<string, number>;
  onUpdateEcho: (id: string, value: number) => void;
  onOpenSimulation: (careerId: CareerId) => void;
  completedSims: CareerId[];
  fitScores: Record<CareerId, number>;
}

const STATIONS = [
  { num: 1, id: 'compass', title: 'Mind Compass', desc: 'How you think', icon: Compass, accent: '#FF5A36' },
  { num: 2, id: 'insights', title: 'Career Insights', desc: 'What pros do', icon: Layers, accent: '#3730A3' },
  { num: 3, id: 'simulations', title: 'Simulations', desc: 'Try the work', icon: Gamepad2, accent: '#0D9488' },
  { num: 4, id: 'echo', title: 'Mind Echo', desc: 'How it felt', icon: HeartHandshake, accent: '#7C3AED' },
  { num: 5, id: 'report', title: 'Fit Report', desc: 'Your best match', icon: FileBarChart2, accent: '#D97706' },
];

export const OrbitalJourney: React.FC<OrbitalJourneyProps> = ({
  compassValues,
  onUpdateCompass,
  echoFeelings,
  onUpdateEcho,
  onOpenSimulation,
  completedSims,
  fitScores,
}) => {
  const [activeStation, setActiveStation] = useState(0);
  const [insightDesk, setInsightDesk] = useState<CareerId>('vc');
  const [showTruth, setShowTruth] = useState(true);

  const radarPoints = [
    { angle: -90, val: compassValues.ambiguity ?? 70 },
    { angle: 0, val: compassValues.conviction ?? 72 },
    { angle: 90, val: compassValues.human ?? 64 },
    { angle: 180, val: compassValues.horizon ?? 66 },
  ]
    .map((p) => {
      const r = 20 + (p.val / 100) * 70;
      const rad = (p.angle * Math.PI) / 180;
      return `${110 + r * Math.cos(rad)},${110 + r * Math.sin(rad)}`;
    })
    .join(' ');

  const topCareerId = (Object.keys(fitScores) as CareerId[]).reduce((a, b) =>
    fitScores[a] >= fitScores[b] ? a : b
  );
  const topCareer = CAREERS[topCareerId];
  const current = STATIONS[activeStation];

  return (
    <section id="journey" className="py-18 lg:py-24 bg-white border-b border-[#0E0E0E]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFDA00] text-[#0E0E0E] text-xs font-extrabold uppercase tracking-wider mb-3">
              The 5-Station Discovery Loop
            </span>
            <StaggerText
              text="Turn the dial. Explore every stage."
              className="font-display text-3xl sm:text-5xl text-[#0E0E0E] leading-[1.03]"
              highlightWord="dial"
              highlightClass="bg-[#00CCE8]/35 text-[#0E0E0E]"
            />
          </div>
          <p className="text-sm text-[#475569] max-w-md">
            Click any station around the loop below. Everything updates your live Career Fit Report in real time.
          </p>
        </div>

        {/* Interactive Orbital Dial + Station Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Circular Orbital Dial */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-[300px] h-[300px] sm:w-[320px] sm:h-[320px] flex items-center justify-center">
              {/* Outer track */}
              <div className="absolute inset-6 rounded-full border-2 border-dashed border-[#CBD5E1]" />

              {/* Rotating indicator ring */}
              <div
                className="absolute inset-6 rounded-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
                style={{ transform: `rotate(${activeStation * 72}deg)` }}
              >
                <div
                  className="w-4 h-4 rounded-full absolute -top-2 left-1/2 -translate-x-1/2 shadow-md transition-colors duration-500"
                  style={{ backgroundColor: current.accent }}
                />
              </div>

              {/* Center Hub */}
              <div className="w-36 h-36 rounded-full bg-[#FAF8F3] border-2 border-[#0E0E0E]/12 shadow-inner flex flex-col items-center justify-center text-center p-4 z-10">
                <span className="text-[10px] font-extrabold uppercase tracking-wider" style={{ color: current.accent }}>
                  Step {current.num} of 5
                </span>
                <div className="font-display text-lg text-[#0E0E0E] leading-tight mt-0.5">
                  {current.title}
                </div>
                <div className="text-[11px] text-[#64748B] mt-0.5">{current.desc}</div>
              </div>

              {/* 5 Orbital Station Buttons */}
              {STATIONS.map((st, idx) => {
                const Icon = st.icon;
                const angleDeg = idx * 72 - 90;
                const angleRad = (angleDeg * Math.PI) / 180;
                const radius = 128;
                const x = Math.cos(angleRad) * radius;
                const y = Math.sin(angleRad) * radius;
                const isActive = idx === activeStation;

                return (
                  <button
                    key={st.id}
                    onClick={() => setActiveStation(idx)}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      backgroundColor: isActive ? st.accent : '#FFFFFF',
                      borderColor: isActive ? st.accent : 'rgba(14,14,14,0.15)',
                    }}
                    className={`absolute w-14 h-14 rounded-2xl border-2 shadow-lg flex flex-col items-center justify-center transition-all duration-300 cursor-pointer z-20 hover:scale-110 ${
                      isActive ? 'text-white scale-110' : 'text-[#0E0E0E]'
                    }`}
                    title={st.title}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[9px] font-extrabold mt-0.5">0{st.num}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile-friendly pill strip */}
            <div className="flex flex-wrap justify-center gap-1.5 mt-4">
              {STATIONS.map((st, idx) => (
                <button
                  key={st.id}
                  onClick={() => setActiveStation(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer border transition-all ${
                    idx === activeStation
                      ? 'text-white'
                      : 'bg-[#FAF8F3] text-[#475569] border-black/10'
                  }`}
                  style={
                    idx === activeStation
                      ? { backgroundColor: st.accent, borderColor: st.accent }
                      : undefined
                  }
                >
                  {st.num}. {st.title}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Interactive Station Workspace */}
          <div
            className="lg:col-span-8 rounded-3xl border-2 bg-[#FAF8F3] p-6 sm:p-8 shadow-lg transition-colors duration-500"
            style={{ borderColor: current.accent }}
          >
            {activeStation === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7 space-y-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF5A36]">
                    Station 01 · Mind Compass
                  </span>
                  <h3 className="font-display text-2xl text-[#0E0E0E]">
                    Discover how you naturally decide
                  </h3>
                  {MIND_COMPASS_QUESTIONS.map((q) => {
                    const val = compassValues[q.id] ?? q.defaultValue;
                    return (
                      <div key={q.id} className="p-3.5 rounded-2xl bg-white border border-black/10">
                        <div className="text-xs font-bold text-[#0E0E0E]">{q.question}</div>
                        <input
                          type="range"
                          min={10}
                          max={95}
                          value={val}
                          onChange={(e) => onUpdateCompass(q.id, Number(e.target.value))}
                          className="w-full accent-[#FF5A36] cursor-pointer my-1.5"
                        />
                        <div className="flex justify-between text-[11px] font-semibold text-[#64748B]">
                          <span>{q.leftPole}</span>
                          <span>{q.rightPole}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="md:col-span-5 flex flex-col items-center p-5 rounded-2xl bg-white border border-black/10">
                  <svg viewBox="0 0 220 220" className="w-48 h-48 overflow-visible">
                    {[35, 60, 85].map((r) => (
                      <circle key={r} cx="110" cy="110" r={r} fill="none" stroke="#CBD5E1" strokeDasharray="4 4" />
                    ))}
                    <line x1="110" y1="18" x2="110" y2="202" stroke="#CBD5E1" />
                    <line x1="18" y1="110" x2="202" y2="110" stroke="#CBD5E1" />
                    <polygon points={radarPoints} fill={`${topCareer.accentHex}30`} stroke={topCareer.accentHex} strokeWidth="3" />
                    <text x="110" y="10" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700">CURIOSITY</text>
                    <text x="208" y="114" textAnchor="start" fill="#475569" fontSize="9" fontWeight="700">BOLDNESS</text>
                    <text x="110" y="216" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700">PEOPLE</text>
                    <text x="12" y="114" textAnchor="end" fill="#475569" fontSize="9" fontWeight="700">PATIENCE</text>
                  </svg>
                  <div className="mt-3 text-center">
                    <div className="text-[11px] font-bold text-[#64748B]">Current Top Pull</div>
                    <div className="font-display text-xl text-[#0E0E0E]">{topCareer.name}</div>
                    <div className="text-xs font-extrabold" style={{ color: topCareer.accentHex }}>
                      {fitScores[topCareerId]}% Match
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeStation === 1 && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#3730A3]">
                      Station 02 · Career Insights
                    </span>
                    <h3 className="font-display text-2xl text-[#0E0E0E]">What a real day looks like</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CAREER_LIST.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setInsightDesk(c.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer border ${
                          insightDesk === c.id ? 'text-white' : 'bg-white text-[#475569] border-black/10'
                        }`}
                        style={insightDesk === c.id ? { backgroundColor: c.accentHex, borderColor: c.accentHex } : undefined}
                      >
                        {c.shortName}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2.5">
                    {CAREERS[insightDesk].dayTimeline.map((slot) => (
                      <div key={slot.time} className="p-3.5 rounded-2xl bg-white border border-black/10">
                        <span className="text-[11px] font-extrabold" style={{ color: CAREERS[insightDesk].accentHex }}>
                          {slot.time}
                        </span>
                        <div className="text-xs font-semibold text-[#0E0E0E] mt-0.5">{slot.activity}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <button
                      onClick={() => setShowTruth(!showTruth)}
                      className="px-3 py-1.5 rounded-full text-xs font-bold bg-white border border-black/15 cursor-pointer"
                    >
                      Toggle: {showTruth ? 'Showing Real Truth' : 'Showing Common Myth'}
                    </button>
                    {CAREERS[insightDesk].mythVsTruth.map((m, i) => (
                      <div key={i} className="p-4 rounded-2xl bg-white border border-black/10 space-y-1">
                        <div className="text-[11px] font-extrabold uppercase" style={{ color: showTruth ? CAREERS[insightDesk].accentHex : '#EF4444' }}>
                          {showTruth ? '✓ Real Truth' : '✕ Common Myth'}
                        </div>
                        <p className="text-xs text-[#334155] leading-relaxed">{showTruth ? m.truth : m.myth}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeStation === 2 && (
              <div className="space-y-5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#0D9488]">
                    Station 03 · Career Simulations
                  </span>
                  <h3 className="font-display text-2xl text-[#0E0E0E]">Step into any seat and make the call</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {CAREER_LIST.map((c) => {
                    const done = completedSims.includes(c.id);
                    return (
                      <div key={c.id} className="p-4 rounded-2xl bg-white border border-black/10 flex items-center gap-4">
                        <img src={c.image} alt={c.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-display text-lg text-[#0E0E0E] truncate">{c.name}</div>
                          <div className="text-[11px] text-[#64748B] truncate">{c.superpower}</div>
                          <button
                            onClick={() => onOpenSimulation(c.id)}
                            className="mt-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold text-white cursor-pointer inline-flex items-center gap-1"
                            style={{ backgroundColor: c.accentHex }}
                          >
                            <Play className="w-3 h-3 fill-current" />
                            {done ? 'Replay' : 'Play Now'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeStation === 3 && (
              <div className="space-y-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#7C3AED]">
                  Station 04 · Mind Echo
                </span>
                <h3 className="font-display text-2xl text-[#0E0E0E]">How did the pressure actually feel?</h3>
                <div className="space-y-3">
                  {[
                    { id: 'ambiguityCharge', label: '🚀 Betting on brand-new ideas without all the answers' },
                    { id: 'clockPressure', label: '⚡ Solving big problems under tight midnight deadlines' },
                    { id: 'marketScoreboard', label: '🔍 Digging for clues to prove popular opinions wrong' },
                    { id: 'humanStewardship', label: '🤝 Coaching people calmly through scary moments' },
                  ].map((item) => (
                    <div key={item.id} className="p-3.5 rounded-2xl bg-white border border-black/10">
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>{item.label}</span>
                        <span className="text-[#7C3AED]">{echoFeelings[item.id] ?? 70}%</span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={echoFeelings[item.id] ?? 70}
                        onChange={(e) => onUpdateEcho(item.id, Number(e.target.value))}
                        className="w-full accent-[#7C3AED] cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeStation === 4 && (
              <div className="space-y-5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Station 05 · Career Fit Report
                  </span>
                  <h3 className="font-display text-2xl text-[#0E0E0E]">
                    Your top match right now: {topCareer.name} ({fitScores[topCareerId]}%)
                  </h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {CAREER_LIST.map((c) => (
                    <div key={c.id} className="p-4 rounded-2xl bg-white border border-black/10">
                      <div className="text-xs font-bold text-[#64748B]">{c.shortName}</div>
                      <div className="font-display text-3xl mt-1" style={{ color: c.accentHex }}>
                        {fitScores[c.id]}%
                      </div>
                    </div>
                  ))}
                </div>
                <a href="#fit-report" className="btn-kinetic text-[#0E0E0E]">
                  <Sparkles className="w-4 h-4" /> View Full Fit Report <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
