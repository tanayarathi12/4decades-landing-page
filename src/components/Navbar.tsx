import { useState } from 'react';
import { LogIn, Menu, Play, Sparkles, X } from 'lucide-react';
import type { CareerId } from '../data/careersData';

interface NavbarProps {
  onOpenSimulation: (careerId: CareerId) => void;
  onOpenCohortModal: () => void;
  onOpenLoginModal: () => void;
  completedSimsCount: number;
  loggedInUser: string | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSimulation,
  onOpenCohortModal,
  onOpenLoginModal,
  completedSimsCount,
  loggedInUser,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'How It Works', href: '#journey' },
    { label: 'Videos', href: '#videos' },
    { label: '4 Careers', href: '#careers' },
    { label: 'About Us', href: '#about-us' },
    { label: 'Pricing', href: '#pricing' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#0E0E0E]/10 bg-[#F9FFF6]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 group shrink-0">
          <img
            src="/logo-4decades.svg"
            alt="4Decades by FinTree"
            className="w-10 h-10 rounded-xl shadow-sm group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-xl tracking-tight text-[#0E0E0E]">
              4Decades
              <span className="text-[11px] font-sans font-semibold text-[#64748B] ml-1.5">
                by FinTree
              </span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A36]">
              Experience Before Choosing
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-bold uppercase tracking-wider text-[#334155] hover:text-[#0E0E0E] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={() => onOpenSimulation('vc')}
            className="px-3.5 py-2 rounded-full text-xs font-bold border border-[#0E0E0E]/15 bg-white hover:border-[#0E0E0E] text-[#0E0E0E] transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Play className="w-3 h-3 fill-[#FF5A36] text-[#FF5A36]" />
            Sim Lab {completedSimsCount > 0 ? `(${completedSimsCount}/4)` : ''}
          </button>

          <button
            onClick={onOpenLoginModal}
            className="px-3.5 py-2 rounded-full text-xs font-bold border border-[#0E0E0E]/20 bg-[#FAF5EC] hover:bg-[#FFDA00] text-[#0E0E0E] transition-all cursor-pointer flex items-center gap-1.5"
          >
            <LogIn className="w-3.5 h-3.5" />
            {loggedInUser ? loggedInUser : 'Log In'}
          </button>

          <button
            onClick={onOpenCohortModal}
            className="px-4 py-2 rounded-full text-xs font-bold bg-[#0E0E0E] text-[#F9FFF6] hover:bg-[#FF5A36] transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FFDA00]" />
            Reserve Seat
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl border border-[#0E0E0E]/15 bg-white text-[#0E0E0E]"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#0E0E0E]/10 bg-[#F9FFF6] px-4 py-5 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-bold text-[#0E0E0E]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-[#0E0E0E]/10 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenLoginModal();
              }}
              className="w-full py-2.5 rounded-full text-xs font-bold border border-[#0E0E0E]/20 bg-white text-[#0E0E0E]"
            >
              {loggedInUser ? `Signed in: ${loggedInUser}` : 'Log In'}
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenCohortModal();
              }}
              className="w-full py-2.5 rounded-full text-xs font-bold bg-[#0E0E0E] text-white"
            >
              Reserve My Seat
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
