import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { StaggerText } from './StaggerText';

interface AdvisorProfile {
  id: string;
  career: string;
  accent: string;
  name: string;
  short: string;
  long: string;
  linkedin: string;
  image: string;
}

const TEAM_ADVISORS: AdvisorProfile[] = [
  {
    id: 'shantanu-sudame',
    career: 'Equity Research',
    accent: '#0D9488',
    name: 'Shantanu Sudame, CFA',
    short: 'Investment professional at Oaklane Capital, covering Indian equities.',
    long: 'Shantanu Sudame is a CFA charterholder and a computer science engineer by qualification, with more than three years of experience in Indian equities. He follows a range of sectors and themes and has a keen interest in hunting for new investment ideas with a risk-first mindset. He is also deeply interested in AI and its applications in investing.',
    linkedin: 'https://www.linkedin.com/in/shantanu-sudame-cfa-7b2296198/',
    image: '/img/advisors/shantanu-sudame.webp',
  },
  {
    id: 'siddharth-jain',
    career: 'Investment Banking',
    accent: '#3730A3',
    name: 'Siddharth Jain',
    short: 'Started at Goldman Sachs. Now in India-focused M&A advisory.',
    long: 'Siddharth is an MBA graduate and a CFA Level III cleared candidate (Charter Pending), with experience across Investment Banking. He began his career at Goldman Sachs, supporting global investment banking teams, before transitioning to India-focused M&A advisory. His experience spans the entire transaction lifecycle, including deal origination, pitching, financial modelling, due diligence, negotiations and execution.',
    linkedin: 'https://www.linkedin.com/in/siddharth-jain-11a864157',
    image: '/img/advisors/siddharth-jain.webp',
  },
  {
    id: 'jigar-k-shah',
    career: 'Venture Capital',
    accent: '#FF5A36',
    name: 'Jigar K Shah',
    short: 'Founder, 2718 VC. Ex-head of Avendus Wealth’s VC/PE business ($1.2B AUM). Early investor in Atomberg and Blue Tokai.',
    long: 'Jigar has 20+ years of full capital lifecycle experience. He recently headed Avendus Wealth’s VC/PE business and managed $1.2B AUM. He is the former co-founder of 82°E with Deepika Padukone, and early investor in Mokobara, Atomberg, Blue Tokai, Supertails, Rabitat, Nua and Play Shifu. Earlier at Transit Capital, he invested in Truecaller (IPO), Ixigo (IPO), and Healthify.',
    linkedin: 'https://www.linkedin.com/in/jigar-k-shah-5ab3a38/',
    image: '/img/advisors/jigar-k-shah.webp',
  },
  {
    id: 'aditi-dave-furtado',
    career: 'Private Wealth',
    accent: '#7C3AED',
    name: 'Aditi Dave Furtado, CFA',
    short: '25+ years in wealth at Kotak, HDFC Bank and IndusInd Bank.',
    long: 'A seasoned finance professional with over 25 years of experience, Aditi has held senior leadership positions with the Kotak Group, HDFC Bank and IndusInd Bank. Her expertise spans Private Wealth Management, HNI and UHNI client relationships, business development and strategic leadership.',
    linkedin: 'https://www.linkedin.com/in/aditi-steve-furtado-cfa-9b7654128/',
    image: '/img/advisors/aditi-dave-furtado.webp',
  },
];

export const AboutTeamSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="about-us" className="py-18 lg:py-24 bg-[#FAF5EC] border-b border-[#0E0E0E]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-slide max-w-3xl mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-[#0E0E0E] text-[#FFDA00] text-xs font-extrabold uppercase tracking-wider mb-3">
            About Us · Built by Practitioners
          </span>
          <StaggerText
            text="Shaped by real people on the desk, not textbooks."
            className="font-display text-3xl sm:text-5xl text-[#0E0E0E] leading-[1.03]"
            highlightWord="real"
            highlightClass="bg-[#FFDA00] text-[#0E0E0E]"
          />
          <p className="text-base text-[#475569] mt-3 leading-relaxed">
            4Decades by FinTree is crafted with industry leaders who have closed billion-dollar deals, backed iconic startups, covered public equities, and advised ultra-HNI families.
          </p>
        </div>

        <div className="reveal-slide grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_ADVISORS.map((person) => {
            const isOpen = expandedId === person.id;
            return (
              <div
                key={person.id}
                className="group rounded-3xl bg-white border border-[#0E0E0E]/12 overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 overflow-hidden bg-[#F1EDE4]">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-white shadow"
                      style={{ backgroundColor: person.accent }}
                    >
                      {person.career}
                    </span>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <h3 className="font-display text-xl text-[#0E0E0E] leading-tight">
                      {person.name}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed">{person.short}</p>

                    {isOpen && (
                      <p className="text-xs text-[#1E2F2B] leading-relaxed pt-2 border-t border-black/10">
                        {person.long}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center justify-between pt-2 border-t border-black/5">
                  <button
                    onClick={() => setExpandedId(isOpen ? null : person.id)}
                    className="text-xs font-bold text-[#0E0E0E] hover:text-[#FF5A36] flex items-center gap-1 cursor-pointer"
                  >
                    {isOpen ? 'Show less' : 'Read bio'}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold flex items-center gap-1 hover:underline"
                    style={{ color: person.accent }}
                  >
                    LinkedIn <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
