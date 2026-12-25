import { useState } from 'react';
import { CheckCircle2, Lock, Mail, X } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (nameOrEmail: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'forgot'>('login');
  const [done, setDone] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (mode === 'login') {
      onLoginSuccess(email.split('@')[0]);
      setDone(true);
    } else {
      setDone(true);
    }
  };

  const handleGoogleContinue = () => {
    setEmail('google.student@4decades.careers');
    onLoginSuccess('Google User');
    setDone(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0E0E]/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-3xl border-2 border-[#0E0E0E]/15 bg-[#F9FFF6] p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={() => {
            setDone(false);
            setMode('login');
            onClose();
          }}
          className="absolute top-5 right-5 p-1.5 rounded-full border border-[#0E0E0E]/15 bg-white text-[#64748B] hover:text-[#0E0E0E] cursor-pointer"
          aria-label="Close Login Modal"
        >
          <X className="w-4 h-4" />
        </button>

        {!done ? (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <img src="/logo-4decades.svg" alt="4Decades" className="w-9 h-9 rounded-lg" />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#FF5A36]">
                  4Decades Student Portal
                </div>
                <h3 className="font-display text-2xl text-[#0E0E0E]">
                  {mode === 'login' ? 'Welcome back' : 'Reset your password'}
                </h3>
              </div>
            </div>

            {mode === 'login' && (
              <>
                <button
                  type="button"
                  onClick={handleGoogleContinue}
                  className="w-full py-3 px-4 rounded-xl bg-white border-2 border-[#0E0E0E]/15 hover:border-[#0E0E0E] text-sm font-bold text-[#0E0E0E] flex items-center justify-center gap-3 shadow-xs transition-all cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.14H1.02v3.14C3.03 21.16 7.19 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.03 14.03c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.17H1.02C.37 7.47 0 8.94 0 11.67c0 2.73.37 4.2 1.02 5.5l4.01-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.19 0 3.03 2.84 1.02 6.83l4.01 3.14c.98-2.95 3.73-5.22 6.97-5.22Z"
                    />
                  </svg>
                  Continue with Google
                </button>

                <div className="flex items-center gap-3 text-[11px] font-bold uppercase text-[#94A3B8]">
                  <span className="h-px flex-1 bg-[#0E0E0E]/10" />
                  or with email
                  <span className="h-px flex-1 bg-[#0E0E0E]/10" />
                </div>
              </>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#0E0E0E]/15 text-sm text-[#0E0E0E] focus:outline-none focus:border-[#0E0E0E]"
                    />
                  </div>
                </div>

                {mode === 'login' && (
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#0E0E0E]/15 text-sm text-[#0E0E0E] focus:outline-none focus:border-[#0E0E0E]"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setMode(mode === 'login' ? 'forgot' : 'login')}
                  className="font-bold text-[#3730A3] hover:underline cursor-pointer"
                >
                  {mode === 'login' ? 'Forgot password?' : 'Back to Log In'}
                </button>
              </div>

              <button
                type="submit"
                className="btn-kinetic w-full text-[#0E0E0E]"
                style={{ ['--btn-bg' as string]: '#FFDA00' }}
              >
                {mode === 'login' ? 'Log In to My Workspace' : 'Send Reset Link'}
              </button>
            </form>
          </div>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-display text-2xl text-[#0E0E0E]">
              {mode === 'login' ? 'Signed in!' : 'Reset link sent!'}
            </h3>
            <p className="text-xs text-[#475569]">
              {mode === 'login'
                ? `Welcome back, ${email}. Your progress and simulations are synced.`
                : `Check ${email} for instructions to reset your password.`}
            </p>
            <button
              onClick={() => {
                setDone(false);
                setMode('login');
                onClose();
              }}
              className="btn-kinetic text-white"
              style={{ ['--btn-bg' as string]: '#0E0E0E' }}
            >
              Continue Exploring
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
