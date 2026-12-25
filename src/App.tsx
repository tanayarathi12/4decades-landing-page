import { useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AboutTeamSection } from './components/AboutTeamSection';
import { CareerComparator } from './components/CareerComparator';
import { CareerFitReportSection } from './components/CareerFitReportSection';
import { CareerPrismShowcase } from './components/CareerPrismShowcase';
import { CohortModal } from './components/CohortModal';
import { ExperienceReel } from './components/ExperienceReel';
import { FortyYearHorizon } from './components/FortyYearHorizon';
import { HeroSection } from './components/HeroSection';
import { InfiniteArtifactMarquee } from './components/InfiniteArtifactMarquee';
import { IntroCurtain } from './components/IntroCurtain';
import { LoginModal } from './components/LoginModal';
import { Navbar } from './components/Navbar';
import { OrbitalJourney } from './components/OrbitalJourney';
import { PricingSection } from './components/PricingSection';
import { type SimCompletionResult, SimulationModal } from './components/SimulationModal';
import { VideoTheaterSection } from './components/VideoTheaterSection';
import type { CareerId } from './data/careersData';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeCareer, setActiveCareer] = useState<CareerId>('vc');
  const [activeSimCareer, setActiveSimCareer] = useState<CareerId | null>(null);
  const [cohortModalOpen, setCohortModalOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);

  const [compassValues, setCompassValues] = useState<Record<string, number>>({
    ambiguity: 74,
    conviction: 76,
    human: 62,
    horizon: 68,
  });

  const [echoFeelings, setEchoFeelings] = useState<Record<string, number>>({
    ambiguityCharge: 78,
    clockPressure: 64,
    marketScoreboard: 70,
    humanStewardship: 60,
  });

  const [completedResults, setCompletedResults] = useState<
    Partial<Record<CareerId, SimCompletionResult>>
  >({});

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Smooth blur-to-sharp & slide-in choreography across sections
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-slide').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0, filter: 'blur(8px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleUpdateCompass = (id: string, value: number) => {
    setCompassValues((prev) => ({ ...prev, [id]: value }));
  };

  const handleUpdateEcho = (id: string, value: number) => {
    setEchoFeelings((prev) => ({ ...prev, [id]: value }));
  };

  const handleSimComplete = (result: SimCompletionResult) => {
    setCompletedResults((prev) => ({ ...prev, [result.careerId]: result }));
  };

  const fitScores = useMemo<Record<CareerId, number>>(() => {
    const amb = compassValues.ambiguity ?? 70;
    const conv = compassValues.conviction ?? 70;
    const hum = compassValues.human ?? 60;
    const hor = compassValues.horizon ?? 65;

    const base: Record<CareerId, number> = {
      vc: 0.45 * amb + 0.35 * conv + 0.2 * hor + (echoFeelings.ambiguityCharge ?? 70) * 0.15,
      ib: 0.35 * (100 - amb * 0.35) + 0.35 * (100 - hor * 0.4) + 0.3 * hum + (echoFeelings.clockPressure ?? 64) * 0.15,
      er: 0.4 * conv + 0.35 * (100 - hum * 0.3) + 0.25 * (100 - hor * 0.35) + (echoFeelings.marketScoreboard ?? 70) * 0.15,
      pw: 0.5 * hum + 0.3 * hor + 0.2 * (100 - amb * 0.3) + (echoFeelings.humanStewardship ?? 60) * 0.15,
    };

    (Object.values(completedResults) as SimCompletionResult[]).forEach((res) => {
      if (!res) return;
      (Object.keys(res.affinityBoosts) as CareerId[]).forEach((k) => {
        base[k] += (res.affinityBoosts[k] ?? 0) * 0.35;
      });
    });

    return {
      vc: Math.min(97, Math.max(42, Math.round(base.vc))),
      ib: Math.min(97, Math.max(42, Math.round(base.ib))),
      er: Math.min(97, Math.max(42, Math.round(base.er))),
      pw: Math.min(97, Math.max(42, Math.round(base.pw))),
    };
  }, [compassValues, echoFeelings, completedResults]);

  const topCareerId = (Object.keys(fitScores) as CareerId[]).reduce((a, b) =>
    fitScores[a] >= fitScores[b] ? a : b
  );

  const completedSims = Object.keys(completedResults) as CareerId[];

  return (
    <div className="min-h-screen bg-[#F9FFF6] text-[#0E0E0E]">
      <IntroCurtain />

      <Navbar
        onOpenSimulation={(id) => setActiveSimCareer(id)}
        onOpenCohortModal={() => setCohortModalOpen(true)}
        onOpenLoginModal={() => setLoginModalOpen(true)}
        completedSimsCount={completedSims.length}
        loggedInUser={loggedInUser}
      />

      <main>
        <HeroSection
          activeCareer={activeCareer}
          onSelectCareer={setActiveCareer}
          onOpenSimulation={(id) => setActiveSimCareer(id)}
        />

        <FortyYearHorizon onOpenSimulation={(id) => setActiveSimCareer(id)} />

        <VideoTheaterSection onOpenSimulation={(id) => setActiveSimCareer(id)} />

        <ExperienceReel onOpenSimulation={(id) => setActiveSimCareer(id)} />

        <InfiniteArtifactMarquee onOpenSimulation={(id) => setActiveSimCareer(id)} />

        <OrbitalJourney
          compassValues={compassValues}
          onUpdateCompass={handleUpdateCompass}
          echoFeelings={echoFeelings}
          onUpdateEcho={handleUpdateEcho}
          onOpenSimulation={(id) => setActiveSimCareer(id)}
          completedSims={completedSims}
          fitScores={fitScores}
        />

        <CareerPrismShowcase
          activeCareer={activeCareer}
          onSelectCareer={setActiveCareer}
          onOpenSimulation={(id) => setActiveSimCareer(id)}
          completedSims={completedSims}
        />

        <CareerComparator onOpenSimulation={(id) => setActiveSimCareer(id)} />

        <AboutTeamSection />

        <CareerFitReportSection
          fitScores={fitScores}
          completedResults={completedResults}
          onOpenSimulation={(id) => setActiveSimCareer(id)}
          onOpenCohortModal={() => setCohortModalOpen(true)}
        />

        <PricingSection onReserveSeat={() => setCohortModalOpen(true)} />
      </main>

      <footer className="bg-[#0E0E0E] text-[#F9FFF6] py-14 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <img src="/logo-4decades.svg" alt="4Decades" className="w-9 h-9 rounded-lg border border-white/15" />
              <span className="font-display text-2xl text-white">
                4Decades <span className="text-[#FFDA00] text-sm font-sans">by FinTree</span>
              </span>
            </div>
            <p className="text-xs text-[#9CB6AE] max-w-md">
              Don’t guess your next 40 years. Experience the work before choosing one.
            </p>
            <p className="text-xs text-slate-300 pt-1">
              Contact:{' '}
              <a href="tel:+918888733330" className="font-bold text-[#FFDA00] hover:underline">
                +91 88887 33330
              </a>{' '}
              ·{' '}
              <a href="mailto:support@4decades.careers" className="font-bold text-[#00CCE8] hover:underline">
                support@4decades.careers
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-xs font-bold text-slate-300">
            <button onClick={() => setActiveSimCareer('vc')} className="hover:text-[#FF5A36] cursor-pointer">
              Venture Capital
            </button>
            <button onClick={() => setActiveSimCareer('ib')} className="hover:text-[#FFDA00] cursor-pointer">
              Investment Banking
            </button>
            <button onClick={() => setActiveSimCareer('er')} className="hover:text-[#00CCE8] cursor-pointer">
              Equity Research
            </button>
            <button onClick={() => setActiveSimCareer('pw')} className="hover:text-[#9CB6AE] cursor-pointer">
              Private Wealth
            </button>
            <button onClick={() => setLoginModalOpen(true)} className="text-[#00CCE8] hover:underline cursor-pointer">
              Log In
            </button>
            <button onClick={() => setCohortModalOpen(true)} className="text-[#FFDA00] hover:underline cursor-pointer">
              Reserve my seat →
            </button>
          </div>
        </div>
      </footer>

      <SimulationModal
        careerId={activeSimCareer}
        onClose={() => setActiveSimCareer(null)}
        onComplete={handleSimComplete}
        onSwitchCareer={(id) => setActiveSimCareer(id)}
      />

      <CohortModal
        isOpen={cohortModalOpen}
        onClose={() => setCohortModalOpen(false)}
        topCareerId={topCareerId}
      />

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={(name) => setLoggedInUser(name)}
      />
    </div>
  );
}

export default App;
