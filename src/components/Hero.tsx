import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative bg-dark h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-dark to-transparent z-10 opacity-90"></div>
      
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold opacity-10 rounded-full blur-3xl z-0"></div>

      <div className="relative z-20 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-light text-white mb-6 uppercase tracking-wider">
          Unveil <span className="font-bold text-gold">Opulence</span>
        </h1>
        <p className="text-lg md:text-xl text-light mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Your gateway to glamour in Ikeja, Lagos. Discover genuine imported skincare, luxurious fragrances, and beauty perfection.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/shop" className="bg-gold text-dark border border-gold hover:bg-transparent hover:text-gold px-8 py-4 uppercase tracking-widest text-sm font-bold transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(217,165,1,0.3)]">
            Explore Collection
          </Link>
          <Link href="/contact" className="bg-transparent border border-white text-white hover:bg-white hover:text-dark px-8 py-4 uppercase tracking-widest text-sm font-bold transition-all duration-300 transform hover:-translate-y-1">
            Visit Store
          </Link>
        </div>
      </div>
    </div>
  );
}
