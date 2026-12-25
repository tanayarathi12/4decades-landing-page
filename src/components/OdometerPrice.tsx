import { useEffect, useRef, useState } from 'react';

interface OdometerDigitProps {
  target: number;
  triggered: boolean;
  delayMs: number;
  cycles?: number;
}

const OdometerDigit: React.FC<OdometerDigitProps> = ({
  target,
  triggered,
  delayMs,
  cycles = 2,
}) => {
  const digits = Array.from({ length: cycles * 10 + target + 1 }, (_, i) => i % 10);
  const finalIndex = cycles * 10 + target;

  return (
    <span className="inline-block h-[1.08em] overflow-hidden align-top relative">
      <span
        className="flex flex-col transition-transform ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: triggered
            ? `translateY(-${(finalIndex / digits.length) * 100}%)`
            : 'translateY(0%)',
          transitionDuration: '1700ms',
          transitionDelay: `${delayMs}ms`,
        }}
      >
        {digits.map((d, idx) => (
          <span key={idx} className="h-[1.08em] leading-[1.08em] block text-center">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
};

interface OdometerPriceProps {
  className?: string;
}

export const OdometerPrice: React.FC<OdometerPriceProps> = ({ className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`inline-flex items-baseline font-display tabular-nums ${className}`}>
      <span>₹</span>
      <OdometerDigit target={6} triggered={triggered} delayMs={0} cycles={1} />
      <span className="mx-[0.04em]">,</span>
      <OdometerDigit target={9} triggered={triggered} delayMs={120} cycles={2} />
      <OdometerDigit target={9} triggered={triggered} delayMs={220} cycles={2} />
      <OdometerDigit target={9} triggered={triggered} delayMs={320} cycles={3} />
    </div>
  );
};
