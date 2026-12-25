import { useState } from 'react';
import { ArrowRight, Award, CheckCircle2, Mail, MessageCircle, Sparkles } from 'lucide-react';
import { OdometerPrice } from './OdometerPrice';
import { StaggerText } from './StaggerText';

interface PricingSectionProps {
  onReserveSeat: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onReserveSeat }) => {
  const [contactOpen, setContactOpen] = useState(false);

  const includedItems = [
    'All 4 careers: Career Simulations and Career Insights Videos',
    'Mind Compass and Mind Echo',
    'One Career Fit Report across all four careers',
    'Badges and a certificate',
  ];

  return (
    <section id="pricing" className="py-18 lg:py-26 bg-[#F9FFF6] border-b border-[#0E0E0E]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFDA00] text-[#0E0E0E] text-xs font-extrabold uppercase tracking-wider mb-3">
            Start anytime · Fully online
          </span>
          <StaggerText
            text="Try 4 careers for less than one wrong choice costs you."
            className="font-display text-3xl sm:text-5xl text-[#0E0E0E] leading-[1.03]"
            highlightWord="wrong"
            highlightClass="bg-[#00CCE8]/35 text-[#0E0E0E]"
          />
        </div>

        <div className="rounded-3xl border-2 border-[#0E0E0E] bg-white shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Price Pillar with Mechanical Odometer */}
          <div className="lg:col-span-5 bg-[#0E0E0E] text-[#F9FFF6] p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#FFDA00]">
                Complete 4Decades Access
              </div>
              <div className="mt-3 flex items-baseline gap-3">
                <OdometerPrice className="text-5xl sm:text-6xl text-white" />
                <span className="text-sm text-[#9CB6AE] line-through">₹9,999</span>
              </div>
              <p className="text-xs text-[#9CB6AE] mt-2">
                About ₹1,750 per career · 3 weeks of access · Start anytime
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/15">
              <button
                onClick={onReserveSeat}
                className="btn-kinetic w-full text-[#0E0E0E]"
                style={{ ['--btn-bg' as string]: '#FFDA00' }}
              >
                <Sparkles className="w-4 h-4" />
                Reserve my seat
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-xs text-slate-300">
                Discounts available.{' '}
                <button
                  onClick={() => setContactOpen(!contactOpen)}
                  className="font-bold text-[#00CCE8] underline underline-offset-4 cursor-pointer hover:text-white"
                >
                  Contact our team
                </button>
              </div>

              {contactOpen && (
                <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 text-xs space-y-2">
                  <div className="font-bold text-[#FFDA00]">Reach the 4Decades Team:</div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="mailto:support@4decades.careers"
                      className="inline-flex items-center gap-1.5 text-white hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" /> support@4decades.careers
                    </a>
                    <a
                      href="https://wa.me/918888733330"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#00CCE8] hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> +91 88887 33330
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Included Breakdown */}
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF5A36] mb-4">
                <Award className="w-4 h-4" /> What’s Included
              </div>

              <ul className="space-y-4">
                {includedItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-base font-bold text-[#0E0E0E]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#0E0E0E]/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#334155]">
              <div>
                <strong className="block text-[#0E0E0E]">Start anytime</strong>
                Access opens immediately after confirmation.
              </div>
              <div>
                <strong className="block text-[#0E0E0E]">No background needed</strong>
                Everything starts from the basics.
              </div>
              <div>
                <strong className="block text-[#0E0E0E]">100% Online</strong>
                Self-paced on laptop or desktop.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
