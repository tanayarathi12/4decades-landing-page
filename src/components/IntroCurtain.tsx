import { useEffect, useState } from 'react';

interface IntroCurtainProps {
  onComplete?: () => void;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'logo' | 'walk' | 'split' | 'done'>('logo');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('walk'), 550);
    const t2 = setTimeout(() => setPhase('split'), 2150);
    const t3 = setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2850);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden ${
        phase === 'split' ? 'pointer-events-none' : ''
      }`}
    >
      {/* Top & Bottom Curtain Panels */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#0E0E0E] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          phase === 'split' ? '-translate-y-full' : 'translate-y-0'
        }`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#0E0E0E] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          phase === 'split' ? 'translate-y-full' : 'translate-y-0'
        }`}
      />

      {/* Center Stage */}
      <div
        className={`relative z-10 flex flex-col items-center gap-6 px-6 transition-all duration-500 ${
          phase === 'split' ? 'scale-110 opacity-0 blur-md' : 'scale-100 opacity-100'
        }`}
      >
        {/* Official 4Decades Logo */}
        <div className="flex items-center gap-3.5">
          <img
            src="/logo-4decades.svg"
            alt="4Decades Logo"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shadow-2xl border border-white/15"
          />
          <div>
            <div className="font-display text-2xl sm:text-3xl text-[#F9FFF6]">
              4Decades <span className="text-[#FFDA00]">by FinTree</span>
            </div>
            <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9CB6AE]">
              2,080 Weeks · Try 3 First
            </div>
          </div>
        </div>

        {/* Confused Mind -> 4Decades Portal -> Clear Mind Animation */}
        <div className="relative w-[300px] sm:w-[380px] h-28 rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center">
          {/* Left Label: Confused */}
          <div className="absolute left-4 top-2.5 text-[10px] font-bold uppercase tracking-wider text-rose-400">
            Confused Mind
          </div>

          {/* Center 4Decades Clarity Beam */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-transparent via-[#FFDA00] to-transparent shadow-[0_0_18px_#FFDA00]" />

          {/* Right Label: Clear */}
          <div className="absolute right-4 top-2.5 text-[10px] font-bold uppercase tracking-wider text-[#00CCE8]">
            Clear Direction
          </div>

          {/* Walking Character */}
          {phase !== 'logo' && (
            <div className="animate-walk-cross flex items-center gap-3">
              {/* Confused Swirl Thought -> Clear Diamond */}
              <svg viewBox="0 0 120 72" className="w-28 h-16 overflow-visible">
                {/* Left side: Tangled Question Cloud */}
                <g opacity={phase === 'walk' ? 0.95 : 1}>
                  <path
                    d="M20 18 C12 8, 32 4, 28 18 C25 28, 38 14, 34 24"
                    fill="none"
                    stroke="#FB7185"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <text x="12" y="16" fill="#FFDA00" fontSize="11" fontWeight="800">
                    ?
                  </text>
                </g>

                {/* Person Silhouette */}
                <circle cx="60" cy="24" r="9" fill="#F9FFF6" />
                <path
                  d="M48 56 C48 40, 72 40, 72 56"
                  fill="none"
                  stroke="#F9FFF6"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Walking legs */}
                <line x1="55" y1="54" x2="48" y2="68" stroke="#9CB6AE" strokeWidth="4" strokeLinecap="round" />
                <line x1="65" y1="54" x2="73" y2="68" stroke="#FFDA00" strokeWidth="4" strokeLinecap="round" />

                {/* Right side: Radiant Clarity Spark */}
                <polygon points="96,10 101,20 111,22 101,26 96,36 91,26 81,22 91,20" fill="#00CCE8" />
              </svg>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={() => {
          setPhase('done');
          onComplete?.();
        }}
        className="absolute bottom-6 right-6 z-20 text-xs font-bold uppercase tracking-wider text-white/60 hover:text-white cursor-pointer"
      >
        Skip Intro →
      </button>
    </div>
  );
};
