"use client";

import Image from "next/image";
import { Play } from "lucide-react";

export default function BrandStory() {
  return (
    <section className="py-24 bg-dark text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 max-w-xl">
            <h2 className="text-sm font-extrabold uppercase tracking-[0.3em] text-gray-400 mb-6">
              Why Odiluxe?
            </h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-sans font-extrabold tracking-tighter mb-8 leading-tight">
              Beauty without <br/> boundaries.
            </h3>
            <p className="text-lg text-gray-300 leading-relaxed mb-6 font-medium">
              We believe that luxury isn't a price tag—it's a feeling. Odiluxe was founded on the principle that everyone deserves access to uncompromising quality, ethically sourced ingredients, and formulas that actually transform your skin.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-10 font-medium">
              Our products are designed to celebrate your individuality, stripped of the harmful chemicals and noise of traditional cosmetics.
            </p>
            
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-gray-600">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&fit=crop" alt="Founder" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-extrabold text-lg uppercase tracking-wide">Odile Laurent</p>
                <p className="text-sm text-gray-400 uppercase tracking-widest">Founder & CEO</p>
              </div>
            </div>
          </div>

          {/* Image/Video Block */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative aspect-[4/5] w-full max-w-lg mx-auto overflow-hidden group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1542452255191-c85a98f2c5d1?q=80&w=1000&fit=crop" 
                alt="Brand Film" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 group-hover:scale-110 transition-transform">
                  <Play size={28} className="ml-1" fill="currentColor" />
                </div>
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-gray-800 rounded-full blur-3xl opacity-50 pointer-events-none" />
          </div>
          
        </div>
      </div>
    </section>
  );
}
