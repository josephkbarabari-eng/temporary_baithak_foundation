import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LoginModal from './components/LoginModal';

export default function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Post-Login Mock Screen
  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-md w-full">
          <p className="text-2xl font-bold text-gray-900 mb-4">Welcome Back!</p>
          <p className="text-gray-600 text-sm">
            You are viewing the authenticated state placeholder.
          </p>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="w-full my-4 bg-rose-500 hover:bg-rose-600 text-white font-medium py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden">
      {/* Full Screen Background Image */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: "url('/bg.jpg')" }}
      >
        {/* Dark overlay (Increased opacity to 75% for strong contrast) */}
        <div className="absolute inset-0 bg-black/75" />
      </div>

      {/* Main Layout Layers */}
      <Navbar onOpenLogin={() => setIsLoginOpen(true)} />

      <Hero />

      <footer className="relative z-10 py-4 text-center text-white/50 text-xs">
        &copy; {new Date().getFullYear()} Baithak Foundation
      </footer>

      {/* Floating Login Modal Component */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLoginSuccess={() => {
          setIsLoginOpen(false);
          setIsLoggedIn(true);
        }}
      />
    </div>
  );
}