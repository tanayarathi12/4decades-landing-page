import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StaggerTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  highlightWord?: string;
  highlightClass?: string;
  immediate?: boolean;
  delay?: number;
}

export const StaggerText: React.FC<StaggerTextProps> = ({
  text,
  className = '',
  as: Tag = 'h2',
  highlightWord,
  highlightClass = 'bg-[#FFDA00] text-[#0E0E0E]',
  immediate = false,
  delay = 0,
}) => {
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const wordNodes = el.querySelectorAll('.stagger-word-inner');
    if (!wordNodes.length) return;

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          wordNodes,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.055,
            delay,
            ease: 'power3.out',
          }
        );
      } else {
        gsap.fromTo(
          wordNodes,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [immediate, delay]);

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?—]/g, '');
        const isHighlighted =
          highlightWord && clean.toLowerCase() === highlightWord.toLowerCase();

        return (
          <span key={idx} className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]">
            <span
              className={`stagger-word-inner inline-block ${
                isHighlighted ? `word-highlight ${highlightClass}` : ''
              }`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
};
