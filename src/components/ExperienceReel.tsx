import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import type { CareerId } from '../data/careersData';

interface ExperienceReelProps {
  onOpenSimulation: (careerId: CareerId) => void;
}

const CHAPTERS = [
  {
    id: 0,
    label: '1. The 40-Year Problem',
    headline: 'A career lasts 4 decades. Yet most of us pick one in 10 minutes.',
    subtext: 'We choose based on salary rumors, friends, or college brochures—never seeing what the daily work actually feels like.',
    color: '#FF5A36',
    bg: '#FFF3EE',
    image: '/images/hero-scene.jpg',
  },
  {
    id: 1,
    label: '2. Mind Compass',
    headline: 'First, discover how your brain naturally likes to work.',
    subtext: 'Do you love uncertain startup bets, fast team deadlines, deep detective research, or guiding families calmly?',
    color: '#3730A3',
    bg: '#F2F4FF',
    image: '/images/career-ib.jpg',
  },
  {
    id: 2,
    label: '3. Try the Real Work',
    headline: 'Step into real-world stories before making a commitment.',
    subtext: 'Make decisions in Venture Capital, Investment Banking, Equity Research, and Private Wealth—and see what happens next.',
    color: '#0D9488',
    bg: '#EFFCF9',
    image: '/images/career-er.jpg',
  },
  {
    id: 3,
    label: '4. Your Fit Report',
    headline: 'Walk away knowing which career fits you—and why.',
    subtext: 'Mind Echo combines how you performed with how the work made you feel, giving you crystal-clear direction.',
    color: '#7C3AED',
    bg: '#F7F3FF',
    image: '/images/career-pw.jpg',
  },
];

export const ExperienceReel: React.FC<ExperienceReelProps> = ({ onOpenSimulation }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIdx((idx) => (idx + 1) % CHAPTERS.length);
          return 0;
        }
        return prev + 2.5;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const chapter = CHAPTERS[activeIdx];

  return (
    <section id="reel" className="py-16 lg:py-24 bg-white border-b border-[#E7E2D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF5A36] mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Story Reel
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#141824]">
            Why 4Decades exists, in 4 short scenes.
          </h2>
        </div>

        {/* Interactive Video-Style Story Player */}
        <div
          className="rounded-3xl border border-[#E7E2D8] overflow-hidden shadow-xl transition-colors duration-700"
          style={{ backgroundColor: chapter.bg }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Visual Frame */}
            <div className="lg:col-span-6 relative h-[280px] sm:h-[360px] overflow-hidden">
              <img
                src={chapter.image}
                alt={chapter.label}
                className="w-full h-full object-cover transition-transform duration-1000 scale-105"
              />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-3.5 py-1.5 rounded-full bg-white/95 text-[#141824] text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  {isPlaying ? 'Pause Story' : 'Play Story'}
                </button>
                <button
                  onClick={() => {
                    setActiveIdx(0);
                    setProgress(0);
                    setIsPlaying(true);
                  }}
                  className="p-1.5 rounded-full bg-white/90 text-[#141824] shadow-md cursor-pointer"
                  aria-label="Restart Story"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Caption & Controls */}
            <div className="lg:col-span-6 p-6 sm:p-10 space-y-6">
              <span
                className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white"
                style={{ backgroundColor: chapter.color }}
              >
                {chapter.label}
              </span>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#141824] leading-snug">
                {chapter.headline}
              </h3>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {chapter.subtext}
              </p>

              {/* Progress & Chapter Tabs */}
              <div className="space-y-3 pt-2">
                <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-100"
                    style={{ width: `${progress}%`, backgroundColor: chapter.color }}
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CHAPTERS.map((ch) => (
                    <button
                      key={ch.id}
                      onClick={() => {
                        setActiveIdx(ch.id);
                        setProgress(0);
                      }}
                      className={`text-left px-2.5 py-2 rounded-xl text-[11px] font-semibold transition-all cursor-pointer border ${
                        ch.id === activeIdx
                          ? 'bg-white border-[#141824]/20 text-[#141824] shadow-xs'
                          : 'bg-white/40 border-transparent text-[#64748B] hover:bg-white/70'
                      }`}
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-1">
                <button
                  onClick={() => onOpenSimulation('vc')}
                  className="text-xs font-bold underline underline-offset-4 cursor-pointer"
                  style={{ color: chapter.color }}
                >
                  Skip ahead & try a real simulation right now →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
