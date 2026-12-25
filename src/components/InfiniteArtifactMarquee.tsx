import { ArrowUpRight } from 'lucide-react';
import { CAREERS, type CareerId, MARQUEE_CARDS } from '../data/careersData';

interface InfiniteArtifactMarqueeProps {
  onOpenSimulation: (careerId: CareerId) => void;
}

export const InfiniteArtifactMarquee: React.FC<InfiniteArtifactMarqueeProps> = ({
  onOpenSimulation,
}) => {
  const items = [...MARQUEE_CARDS, ...MARQUEE_CARDS, ...MARQUEE_CARDS];

  return (
    <section className="py-14 bg-[#FAF8F3] border-b border-[#E7E2D8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
            Real Situations · Zero Jargon
          </span>
          <h2 className="font-serif text-3xl text-[#141824] mt-1">
            Click any story below to step into that role.
          </h2>
        </div>
        <span className="text-xs font-medium text-[#64748B]">
          Hover to pause · Click to play
        </span>
      </div>

      <div className="marquee-container">
        <div className="animate-marquee-left gap-5 px-4">
          {items.map((item, idx) => {
            const career = CAREERS[item.career];
            return (
              <button
                key={`${item.id}-${idx}`}
                onClick={() => onOpenSimulation(item.career)}
                className="group text-left w-[320px] sm:w-[350px] shrink-0 rounded-2xl bg-white border border-[#E7E2D8] hover:border-[#141824]/30 p-5 shadow-sm hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-[11px] font-bold px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: career.softBgHex,
                      color: career.accentHex,
                    }}
                  >
                    {item.tag}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#141824] transition-colors" />
                </div>

                <h3 className="font-serif text-xl text-[#141824] mb-1.5">{item.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed mb-4">{item.story}</p>

                <div className="text-xs font-bold" style={{ color: career.accentHex }}>
                  {item.highlight}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
