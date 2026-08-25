
export default function Navbar({ onOpenLogin }) {
  return (
    // Replaced large padding with full-width layout and edge-to-edge padding
    <nav className="relative z-10 w-full flex items-center justify-between px-4 py-4 md:px-6">
      {/* Brand Logo & Name */}
      <div className="flex items-center space-x-3">
        <img 
          src="/logo.png" 
          alt="Baithak Logo" 
          className="h-16 w-16 md:h-20 md:w-20 object-contain rounded-lg drop-shadow-md" 
        />
        <span className="text-white text-2xl md:text-3xl font-semibold tracking-wide drop-shadow-sm">
          Baithak Foundation
        </span>
      </div>

      {/* Login Action */}
      <button
        onClick={onOpenLogin}
        className="bg-white/20 hover:bg-white/30 border border-white/40 text-white text-base md:text-lg px-6 py-2 rounded-full font-medium transition-all duration-200 cursor-pointer backdrop-blur-md shadow-lg hover:scale-105 active:scale-95"
      >
        Login
      </button>
    </nav>
  );
}