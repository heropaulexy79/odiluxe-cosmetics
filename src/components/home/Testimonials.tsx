"use client";

import { Star, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Elena R.",
    handle: "@elenaglows",
    text: "The Luminous Glow Serum completely transformed my skin texture. I've never felt so confident going makeup-free.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&fit=crop"
  },
  {
    id: 2,
    name: "Sarah M.",
    handle: "@sarah.mua",
    text: "As a makeup artist, I demand a lot from my foundations. The velvet matte line is exquisite. Flawless coverage that lasts all day.",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=400&fit=crop"
  },
  {
    id: 3,
    name: "Jessica T.",
    handle: "@jesst.beauty",
    text: "I was hesitant about the price point, but after 3 weeks of using the barrier cream, my skin is completely repaired. Unbelievable.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&fit=crop"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  return (
    <section className="bg-light py-24 border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-extrabold text-dark uppercase tracking-tighter text-center mb-16">
          Real Results
        </h2>
        
        <div className="max-w-4xl mx-auto relative min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div 
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center p-8 bg-white border border-gray-100 shadow-xl"
            >
              <div className="flex text-dark mb-6 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} fill="currentColor" />
                ))}
              </div>
              <p className="text-xl md:text-2xl font-medium leading-relaxed text-dark mb-8">
                "{testimonials[current].text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <img src={testimonials[current].image} alt={testimonials[current].name} className="w-full h-full object-cover" />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1">
                    <p className="font-extrabold uppercase tracking-wide text-dark">{testimonials[current].name}</p>
                    <CheckCircle2 size={16} className="text-dark" />
                  </div>
                  <p className="text-gray-500 text-sm font-medium">{testimonials[current].handle}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center mt-8 gap-3">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  idx === current ? "bg-dark" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
