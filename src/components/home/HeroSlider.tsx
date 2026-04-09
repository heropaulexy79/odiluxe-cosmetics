"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const slides = [
  {
    id: 1,
    title: "Reveal Your True Radiance",
    subtitle: "A transformative, multi-molecular formula that hydrates deeply for a flawless, lit-from-within glow.",
    image: "https://images.unsplash.com/photo-1615397323625-dd48fb29eedf?q=80&w=2000&auto=format&fit=crop",
    cta: "Shop The Routine",
    link: "/products?category=Skin Care"
  },
  {
    id: 2,
    title: "The Perfect Canvas",
    subtitle: "Weightless coverage meets skincare. Experience foundations crafted to let your natural beauty breathe.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2000&auto=format&fit=crop",
    cta: "Explore Complexion",
    link: "/products?category=Makeup"
  },
  {
    id: 3,
    title: "Your Signature Aura",
    subtitle: "Exquisite, long-lasting fragrances designed to leave an unforgettable trail wherever you go.",
    image: "https://images.unsplash.com/photo-1557170334-a9632e77c6e4?q=80&w=2000&auto=format&fit=crop",
    cta: "Discover Scents",
    link: "/products?category=Fragrance"
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 7000); // Slower, more luxurious pacing
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[100vh] min-h-[700px] w-full bg-dark overflow-hidden mt-[130px] md:mt-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {/* Background Image with slow parallax pan */}
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 8, ease: "linear" }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          {/* Subtle Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
          
          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center text-center px-4">
            <div className="max-w-4xl w-full pt-16">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-5xl md:text-7xl lg:text-[5rem] font-sans font-extrabold text-white mb-6 uppercase tracking-tighter leading-none"
              >
                {slides[current].title}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-lg md:text-xl text-white/90 mb-10 font-medium max-w-2xl mx-auto leading-relaxed"
              >
                {slides[current].subtitle}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Link href={slides[current].link}>
                  <Button variant="primary" size="lg" className="rounded-none text-sm font-bold tracking-widest px-12 py-5 w-full sm:w-auto">
                    {slides[current].cta}
                  </Button>
                </Link>
                {/* Secondary CTA Placeholder */}
                <Button variant="outline" size="lg" className="rounded-none text-sm font-bold tracking-widest px-12 py-5 border-white text-white hover:bg-white hover:text-dark w-full sm:w-auto">
                  Take Skin Quiz
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slider Controls */}
      <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-4 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-16 h-1 mt-auto transition-all duration-500 rounded-full ${
              idx === current ? "bg-white" : "bg-white/40 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
