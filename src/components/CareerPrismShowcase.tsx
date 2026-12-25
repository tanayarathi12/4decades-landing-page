import { ArrowRight, CheckCircle2, Play, Quote, RotateCw } from 'lucide-react';
import { CAREER_LIST, CAREERS, type CareerId } from '../data/careersData';
import { StaggerText } from './StaggerText';

interface CareerPrismShowcaseProps {
  activeCareer: CareerId;
  onSelectCareer: (id: CareerId) => void;
  onOpenSimulation: (id: CareerId) => void;
  completedSims: CareerId[];
}

export const CareerPrismShowcase: React.FC<CareerPrismShowcaseProps> = ({
  activeCareer,
  onSelectCareer,
  onOpenSimulation,
  completedSims,
}) => {
  const activeIdx = CAREER_LIST.findIndex((c) => c.id === activeCareer);
  const career = CAREERS[activeCareer];
  const isDone = completedSims.includes(activeCareer);

  const handleNext = () => {
    const nextIdx = (activeIdx + 1) % CAREER_LIST.length;
    onSelectCareer(CAREER_LIST[nextIdx].id);
  };

  // 4-sided 3D prism rotation: each face is 90deg apart, translateZ = half width (~160px)
  const prismRotY = -activeIdx * 90;

  return (
    <section id="careers" className="py-18 lg:py-26 bg-[#FAF8F3] border-b border-[#0E0E0E]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#3730A3] text-white text-xs font-extrabold uppercase tracking-wider mb-3">
              3D Career Prism · Spin to Explore
            </span>
            <StaggerText
              text="Four worlds. Spin the prism."
              className="font-display text-3xl sm:text-5xl text-[#0E0E0E] leading-[1.03]"
              highlightWord="prism"
              highlightClass="bg-[#FFDA00] text-[#0E0E0E]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CAREER_LIST.map((c) => (
              <button
                key={c.id}
                onClick={() => onSelectCareer(c.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold cursor-pointer border transition-all ${
                  c.id === activeCareer
                    ? 'text-white shadow-md'
                    : 'bg-white text-[#475569] border-black/10 hover:border-black/30'
                }`}
                style={
                  c.id === activeCareer
                    ? { backgroundColor: c.accentHex, borderColor: c.accentHex }
                    : undefined
                }
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: 3D Rotating 4-Face Architectural Prism */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="perspective-1400 w-[280px] sm:w-[320px] h-[360px] sm:h-[400px] relative">
              <div
                className="w-full h-full relative preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateZ(-160px) rotateY(${prismRotY}deg)` }}
              >
                {CAREER_LIST.map((c, idx) => {
                  const faceAngle = idx * 90;
                  const done = completedSims.includes(c.id);
                  return (
                    <div
                      key={c.id}
                      onClick={handleNext}
                      style={{
                        transform: `rotateY(${faceAngle}deg) translateZ(160px)`,
                        borderColor: c.accentHex,
                      }}
                      className="absolute inset-0 rounded-3xl border-2 bg-white shadow-2xl overflow-hidden cursor-pointer flex flex-col justify-between backface-hidden"
                    >
                      <div className="h-[62%] relative">
                        <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                        <div
                          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase text-white shadow"
                          style={{ backgroundColor: c.accentHex }}
                        >
                          {c.badgeLabel}
                        </div>
                        {done && (
                          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-emerald-700 text-[10px] font-bold flex items-center gap-1 shadow">
                            <CheckCircle2 className="w-3 h-3" /> Done
                          </div>
                        )}
                      </div>

                      <div className="p-5 h-[38%] flex flex-col justify-between bg-white">
                        <div>
                          <h3 className="font-display text-2xl text-[#0E0E0E]">{c.name}</h3>
                          <p className="text-xs text-[#475569] mt-1 line-clamp-2">{c.superpower}</p>
                        </div>
                        <div className="flex items-center justify-between text-[11px] font-bold" style={{ color: c.accentHex }}>
                          <span>Click prism to spin next</span>
                          <RotateCw className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={handleNext}
              className="mt-6 px-4 py-2 rounded-full bg-white border border-black/15 text-xs font-bold text-[#0E0E0E] hover:border-black cursor-pointer inline-flex items-center gap-1.5 shadow-xs"
            >
              <RotateCw className="w-3.5 h-3.5" /> Spin Prism ({activeIdx + 1} / 4)
            </button>
          </div>

          {/* Right: Active Career World Details */}
          <div className="lg:col-span-7 rounded-3xl border border-[#0E0E0E]/12 bg-white p-6 sm:p-9 shadow-xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider text-white"
                style={{ backgroundColor: career.accentHex }}
              >
                {career.superpower}
              </span>
              <span className="text-xs font-bold text-[#64748B]">{career.salaryAndGrowth}</span>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-4xl text-[#0E0E0E]">{career.name}</h3>
              <p className="text-base text-[#334155] mt-2 leading-relaxed">{career.simpleSummary}</p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                What You Actually Do
              </div>
              <ul className="space-y-2">
                {career.whatYouActuallyDo.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#1E2F2B]">
                    <span
                      className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                      style={{ backgroundColor: career.accentHex }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="p-4 rounded-2xl border space-y-1.5"
              style={{ backgroundColor: career.softBgHex, borderColor: career.borderHex }}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: career.accentHex }}>
                <Quote className="w-4 h-4" /> Real Mentor Perspective
              </div>
              <p className="font-serif text-lg italic text-[#0E0E0E] leading-snug">
                “{career.mentorQuote.quote}”
              </p>
              <div className="text-[11px] font-semibold text-[#475569]">
                — {career.mentorQuote.person}
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenSimulation(activeCareer)}
                className="btn-kinetic text-white shadow-lg"
                style={{ ['--btn-bg' as string]: career.accentHex }}
              >
                <Play className="w-4 h-4 fill-current" />
                {isDone ? `Replay ${career.name} Simulation` : `Try ${career.name} Simulation`}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
