import { useState } from 'react';
import { ExternalLink, Play, Quote, Video } from 'lucide-react';
import type { CareerId } from '../data/careersData';
import { StaggerText } from './StaggerText';

interface VideoTheaterSectionProps {
  onOpenSimulation: (careerId: CareerId) => void;
}

const VIDEO_PLAYLIST = [
  {
    id: 'main',
    tag: '4Decades Official Film',
    title: 'Don’t Gamble 40 Years — What 4Decades Actually Is',
    duration: 'Watch Full Story',
    youtubeId: '2P3rSqxZVps',
    fallbackThumb: '/images/hero-scene.jpg',
    description:
      'Hear directly from the 4Decades by FinTree team on why trying 4 finance careers in 3 weeks beats guessing for 40 years.',
    careerId: 'vc' as CareerId,
  },
  {
    id: 'short1',
    tag: 'Career Clarity',
    title: 'Why Most Students Pick Finance Careers Blindly',
    duration: '60s Insight',
    youtubeId: 'qfOcI_yOWZ8',
    fallbackThumb: '/images/career-ib.jpg',
    description:
      'The difference between reading job descriptions online and actually sitting inside the workflow.',
    careerId: 'ib' as CareerId,
  },
  {
    id: 'short2',
    tag: 'Inside the Desk',
    title: 'What Real Finance Work Feels Like Day-to-Day',
    duration: '60s Insight',
    youtubeId: 'otdQcQpE-Cg',
    fallbackThumb: '/images/career-er.jpg',
    description:
      'From Venture Capital & Investment Banking to Equity Research & Private Wealth—see how each seat feels.',
    careerId: 'er' as CareerId,
  },
];

const REVIEWS = [
  {
    name: 'Ketan Srivastava',
    quote:
      'The simulations were great and the videos were genuinely insightful. It was interactive and gave me a great degree of clarity related to the career I wanted to choose in Finance.',
  },
  {
    name: 'Viraj Shete',
    quote:
      'Got clarity on how to approach each of the 4 industries. Actually get to experience them by keeping my foot in the shoe of these professionals.',
  },
  {
    name: 'Sarvesh Saraf',
    quote:
      'The simulation exercise helped me to get an idea of how various finance professions vary from each other and what personality traits should I develop for each profession.',
  },
];

export const VideoTheaterSection: React.FC<VideoTheaterSectionProps> = ({
  onOpenSimulation,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlayingEmbed, setIsPlayingEmbed] = useState(false);

  const current = VIDEO_PLAYLIST[activeIdx];

  return (
    <section
      id="videos"
      className="py-18 lg:py-24 bg-[#0E0E0E] text-[#F9FFF6] border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFDA00] text-[#0E0E0E] text-xs font-extrabold uppercase tracking-wider mb-3">
              <Video className="w-3.5 h-3.5" /> Official 4Decades Videos
            </span>
            <StaggerText
              text="Watch the real work before you try it."
              className="font-display text-3xl sm:text-5xl leading-[1.03] text-white"
              highlightWord="real"
              highlightClass="bg-[#FF5A36] text-white"
            />
          </div>

          <a
            href="https://www.youtube.com/@4DecadesCareers"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-kinetic text-[#0E0E0E]"
            style={{ ['--btn-bg' as string]: '#FFDA00' }}
          >
            <Video className="w-4 h-4" />
            4Decades YouTube Channel
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Theater Player + Playlist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-white/15 bg-[#161B26] shadow-2xl relative min-h-[320px] sm:min-h-[430px] flex flex-col justify-between">
            {isPlayingEmbed ? (
              <iframe
                key={current.youtubeId}
                src={`https://www.youtube.com/embed/${current.youtubeId}?autoplay=1&rel=0`}
                title={current.title}
                className="w-full h-full min-h-[320px] sm:min-h-[430px]"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="relative w-full h-full min-h-[320px] sm:min-h-[430px] flex items-center justify-center group">
                <img
                  src={current.fallbackThumb}
                  alt={current.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/45 to-transparent" />

                <button
                  onClick={() => setIsPlayingEmbed(true)}
                  className="relative z-10 w-20 h-20 rounded-full bg-[#FFDA00] text-[#0E0E0E] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform cursor-pointer"
                  aria-label="Play YouTube Video"
                >
                  <Play className="w-8 h-8 fill-current ml-1" />
                </button>

                <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#00CCE8] text-[#0E0E0E]">
                      {current.tag} · {current.duration}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-white mt-2">
                      {current.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                      {current.description}
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenSimulation(current.careerId)}
                    className="px-4 py-2.5 rounded-full bg-white text-[#0E0E0E] text-xs font-extrabold shrink-0 cursor-pointer hover:bg-[#FFDA00] transition-colors"
                  >
                    Try This Simulation →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Video Selector Queue */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {VIDEO_PLAYLIST.map((vid, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={vid.id}
                  onClick={() => {
                    setActiveIdx(idx);
                    setIsPlayingEmbed(true);
                  }}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                    active
                      ? 'bg-white text-[#0E0E0E] border-white shadow-xl scale-[1.02]'
                      : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                  }`}
                >
                  <img
                    src={vid.fallbackThumb}
                    alt={vid.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <div
                      className={`text-[10px] font-extrabold uppercase tracking-wider ${
                        active ? 'text-[#FF5A36]' : 'text-[#FFDA00]'
                      }`}
                    >
                      {vid.tag} · {vid.duration}
                    </div>
                    <div className="font-bold text-sm leading-snug line-clamp-2 mt-0.5">
                      {vid.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Student Voices */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3 hover:border-[#FFDA00]/40 transition-colors"
            >
              <Quote className="w-5 h-5 text-[#FFDA00]" />
              <p className="text-sm text-slate-200 leading-relaxed">“{r.quote}”</p>
              <div className="text-xs font-extrabold text-[#00CCE8]">— {r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
