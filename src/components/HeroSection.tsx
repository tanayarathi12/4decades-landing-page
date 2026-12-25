import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { CAREER_LIST, CAREERS, type CareerId } from '../data/careersData';
import { StaggerText } from './StaggerText';
import { ThreeGyroCompass } from './ThreeGyroCompass';

interface HeroSectionProps {
  activeCareer: CareerId;
  onSelectCareer: (id: CareerId) => void;
  onOpenSimulation: (id: CareerId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeCareer,
  onSelectCareer,
  onOpenSimulation,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const career = CAREERS[activeCareer];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-jump', {
        y: 44,
        scale: 0.9,
        opacity: 0,
        duration: 0.9,
        delay: 2.35,
        stagger: 0.09,
        ease: 'back.out(1.65)',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#FAF8F3] border-b border-[#0E0E0E]/10"
    >
      <div
        className="pointer-events-none absolute -top-28 right-0 w-[560px] h-[560px] rounded-full blur-[140px] opacity-25 transition-colors duration-700"
        style={{ backgroundColor: career.accentHex }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Stage */}
          <div className="lg:col-span-6 space-y-6">
            <div className="hero-jump inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#0E0E0E]/15 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#FF5A36]" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#0E0E0E]">
                4Decades by FinTree · 2,080 Weeks
              </span>
            </div>

            <div className="space-y-4">
              <StaggerText
                as="h1"
                text="Don’t guess your next 40 years."
                className="font-display text-4xl sm:text-5xl lg:text-[4rem] leading-[0.98] tracking-tight text-[#0E0E0E]"
                highlightWord="40"
                highlightClass="bg-[#FFDA00] text-[#0E0E0E]"
                immediate
                delay={2.3}
              />
              <p className="hero-jump text-base sm:text-lg text-[#334155] leading-relaxed max-w-xl">
                Most students pick a finance career from a brochure.{' '}
                <strong className="text-[#0E0E0E] font-extrabold">4Decades</strong> puts you inside four real finance worlds—so you can feel the work, make real decisions, and discover what fits before committing.
              </p>
            </div>

            {/* Interactive Career Bearings */}
            <div className="hero-jump space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                Lock the 3D Gyroscope onto a career:
              </div>
              <div className="flex flex-wrap gap-2">
                {CAREER_LIST.map((c) => {
                  const selected = c.id === activeCareer;
                  return (
                    <button
                      key={c.id}
                      onClick={() => onSelectCareer(c.id)}
                      className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer border ${
                        selected
                          ? 'text-white shadow-md scale-[1.05]'
                          : 'bg-white text-[#1E2F2B] border-[#0E0E0E]/15 hover:border-[#0E0E0E]'
                      }`}
                      style={
                        selected
                          ? { backgroundColor: c.accentHex, borderColor: c.accentHex }
                          : undefined
                      }
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hero-jump flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onOpenSimulation(activeCareer)}
                className="btn-kinetic text-white shadow-lg"
                style={{ ['--btn-bg' as string]: career.accentHex }}
              >
                <Play className="w-4 h-4 fill-current" />
                Try {career.name}
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#journey"
                className="btn-kinetic text-[#0E0E0E]"
                style={{
                  ['--btn-bg' as string]: '#FFFFFF',
                  ['--btn-line' as string]: '#0E0E0E',
                }}
              >
                Explore the 5-Step Loop
              </a>
            </div>
          </div>

          {/* Right Stage: 3D Gyroscope Compass */}
          <div className="hero-jump lg:col-span-6 relative h-[430px] sm:h-[490px] flex items-center justify-center">
            <div className="absolute inset-0">
              <ThreeGyroCompass activeCareer={activeCareer} />
            </div>

            <div className="absolute bottom-2 left-3 right-3 sm:left-8 sm:right-8 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-[#0E0E0E]/12 shadow-xl">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: career.softBgHex, color: career.accentHex }}
                >
                  {career.name} · {career.badgeLabel}
                </span>
                <span className="text-xs font-extrabold text-[#64748B]">
                  {career.heroPreview.statValue}
                </span>
              </div>
              <p className="font-serif text-lg text-[#0E0E0E] leading-snug">
                “{career.heroPreview.question}”
              </p>
              <div className="mt-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#475569]">{career.superpower}</span>
                <button
                  onClick={() => onOpenSimulation(activeCareer)}
                  className="text-xs font-extrabold flex items-center gap-1 cursor-pointer hover:underline"
                  style={{ color: career.accentHex }}
                >
                  Enter Seat <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
