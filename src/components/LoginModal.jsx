import { useState, useEffect } from 'react';
import { X, Mail, Lock, LogIn } from 'lucide-react';

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [isRendered, setIsRendered] = useState(isOpen);
  const [animateIn, setAnimateIn] = useState(false);

  // Sync state during render phase to safely initiate mounting
  if (isOpen && !isRendered) {
    setIsRendered(true);
  }

  useEffect(() => {
    let animFrame;
    let timer;

    if (isOpen) {
      animFrame = requestAnimationFrame(() => {
        setAnimateIn(true);
      });
    } else {
      timer = setTimeout(() => {
        setAnimateIn(false);
        const unmountTimer = setTimeout(() => {
          setIsRendered(false);
        }, 300);
        return () => clearTimeout(unmountTimer);
      }, 0);
    }

    return () => {
      if (animFrame) cancelAnimationFrame(animFrame);
      if (timer) clearTimeout(timer);
    };
  }, [isOpen]);

  if (!isRendered) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onLoginSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end p-4 md:p-8 overflow-hidden pointer-events-auto">
      {/* Dark Dimming Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity duration-300 ease-out ${
          animateIn ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Glassmorphism Card */}
      <div 
        className={`relative z-10 w-full max-w-sm bg-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 text-white border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-all duration-300 ease-out transform ${
          animateIn 
            ? 'translate-x-0 opacity-100 scale-100' 
            : 'translate-x-full opacity-0 scale-95'
        }`}
      >
        {/* Glow Accent Effect */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-rose-500/30 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-indigo-500/30 rounded-full blur-2xl pointer-events-none" />

        {/* Header Section */}
        <div className="relative z-10 flex items-center justify-between mb-6 pb-3 border-b border-white/10">
          <div className="text-left">
            <p className="text-xl font-bold text-white tracking-wide">
              Welcome Back
            </p>
            <p className="text-xs font-medium text-slate-300/80 mt-0.5">
              Please enter your credentials to log in.
            </p>
          </div>
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all duration-200 cursor-pointer hover:rotate-90 active:scale-90 flex-shrink-0 border border-white/10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5 text-left">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/15 rounded-xl text-white font-medium placeholder-slate-400 text-sm transition-all duration-200 focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-white/40 hover:border-white/30"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5 text-left">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/15 rounded-xl text-white font-medium placeholder-slate-400 text-sm transition-all duration-200 focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-white/40 hover:border-white/30"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-rose-500/80 hover:bg-rose-500 active:scale-[0.98] text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-rose-500/20 backdrop-blur-md border border-rose-400/30 transition-all duration-200 text-sm mt-3 cursor-pointer flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            <span>Log In</span>
          </button>
        </form>
      </div>
    </div>
  );
}