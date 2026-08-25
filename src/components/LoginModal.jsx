import { useState, useEffect } from 'react';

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
      // Async animation trigger
      animFrame = requestAnimationFrame(() => {
        setAnimateIn(true);
      });
    } else {
      // Asynchronously initiate slide-out, then unmount from DOM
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
        className={`fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300 ease-out ${
          animateIn ? 'opacity-60' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Slide-in Card */}
      <div 
        className={`relative z-10 w-full max-w-sm bg-white rounded-3xl shadow-2xl p-6 md:p-8 text-slate-950 border border-slate-100 transition-all duration-300 ease-out transform ${
          animateIn 
            ? 'translate-x-0 opacity-100 scale-100' 
            : 'translate-x-full opacity-0 scale-95'
        }`}
      >
        {/* Header Section (Corrected Alignment & Class Names) */}
        <div className="flex items-center justify-between mb-6 pb-3 border-b border-gray-100">
          <div className="text-left">
            <p className="text-xl font-bold text-slate-950 ">
              Welcome Back
            </p>
            <p className="text-xs font-semibold text-slate-600">
              Please enter your credentials to log in.
            </p>
          </div>
          
          {/* Vertically Centered Close Button */}
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-all duration-200 cursor-pointer hover:rotate-90 active:scale-90 flex-shrink-0"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5 text-left">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-950 font-medium placeholder-slate-400 text-sm transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 hover:border-slate-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5 text-left">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-950 font-medium placeholder-slate-400 text-sm transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 hover:border-slate-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-rose-500 hover:bg-rose-600 active:scale-[0.98] text-white font-semibold py-3.5 rounded-xl shadow-lg hover:shadow-rose-500/25 transition-all duration-200 text-sm mt-3 cursor-pointer"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}