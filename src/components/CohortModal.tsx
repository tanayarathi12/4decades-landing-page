import { useState } from 'react';
import { CheckCircle2, Compass, Sparkles, X } from 'lucide-react';
import { type CareerId, CAREERS } from '../data/careersData';

interface CohortModalProps {
  isOpen: boolean;
  onClose: () => void;
  topCareerId: CareerId;
}

export const CohortModal: React.FC<CohortModalProps> = ({ isOpen, onClose, topCareerId }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [stage, setStage] = useState('College Student');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const topCareer = CAREERS[topCareerId];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#141824]/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-3xl border border-[#E7E2D8] bg-[#FAF8F3] p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          className="absolute top-5 right-5 p-1.5 rounded-full border border-[#E7E2D8] bg-white text-[#64748B] hover:text-[#141824] cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#FF5A36]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A36]">
                4Decades by FinTree
              </span>
            </div>

            <div>
              <h3 className="font-serif text-3xl text-[#141824]">
                Start your career discovery journey.
              </h3>
              <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                Get access to the full Mind Compass, interactive Career Insights, all 4 career simulations, and your personal Career Fit Report.
              </p>
            </div>

            <div
              className="p-3.5 rounded-2xl border text-xs font-semibold"
              style={{ backgroundColor: topCareer.softBgHex, borderColor: topCareer.borderHex }}
            >
              Your Early Match Signal: <span style={{ color: topCareer.accentHex }}>{topCareer.name}</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E2D8] text-sm text-[#141824] focus:outline-none focus:border-[#FF5A36]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aarav@college.edu"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E2D8] text-sm text-[#141824] focus:outline-none focus:border-[#FF5A36]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Where are you right now?
                </label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E2D8] text-sm text-[#141824] focus:outline-none focus:border-[#FF5A36]"
                >
                  <option>College Student</option>
                  <option>MBA / Post-Grad Student</option>
                  <option>CFA Candidate / Analyst</option>
                  <option>Exploring a Career Switch</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full text-sm font-bold bg-[#141824] text-white hover:bg-[#FF5A36] transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Get Started Free
            </button>
          </form>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-serif text-3xl text-[#141824]">You’re in, {name}!</h3>
            <p className="text-sm text-[#475569] max-w-sm mx-auto leading-relaxed">
              We’ve saved your early <strong className="text-[#141824]">{topCareer.name}</strong> match for{' '}
              <span className="font-semibold text-[#FF5A36]">{email}</span>.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#141824] text-white cursor-pointer"
            >
              Back to 4Decades
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
