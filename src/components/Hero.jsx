
export default function Hero() {
  return (
    <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto my-12">
        
      {/* Scaled-down Hero Text */}
      <p className="text-white text-xl md:text-3xl font-semibold mb-4 leading-relaxed tracking-wide drop-shadow-md">
        Baithak Foundation believes that music exposure and education are as important as mainstream education.
      </p>
      
      <p className="text-white/90 text-sm md:text-xl font-normal mb-8 leading-relaxed max-w-4xl drop-shadow-sm">
        Since 2016, we are working towards creating a society with equitable music access and learning opportunities for children from the most marginalised communities.
      </p>

      {/* Action Button */}
      <button className="bg-rose-500 mt-10 hover:bg-rose-600 text-white font-medium px-8 py-3 rounded-full text-base shadow-xl transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95">
        Support Us
      </button>
    </main>
  );
}