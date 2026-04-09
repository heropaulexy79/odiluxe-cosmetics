"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { AnimatePresence, motion } from "framer-motion";

const steps = [
  {
    id: "cleanse",
    title: "1. Cleanse",
    description: "Start with our gentle Purifying Gel to melt away impurities without stripping your skin's natural barrier.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1500&auto=format&fit=crop"
  },
  {
    id: "treat",
    title: "2. Treat",
    description: "Apply the Luminous Glow Serum to target dullness and deliver a concentrated dose of vitamins.",
    image: "https://images.unsplash.com/photo-1615397323625-dd48fb29eedf?q=80&w=1500&auto=format&fit=crop"
  },
  {
    id: "moisturize",
    title: "3. Moisturize",
    description: "Seal it all in with our Rich Barrier Cream for 24-hour hydration and a perfectly plump finish.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1500&auto=format&fit=crop"
  }
];

export default function EditorialBanner() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="bg-white border-b border-gray-100">
      <div className="flex flex-col md:flex-row min-h-[700px]">
        {/* Left Side: Interactive Steps */}
        <div className="w-full md:w-1/2 p-12 lg:p-24 flex flex-col justify-center bg-light">
          <span className="text-xs font-extrabold uppercase tracking-[0.3em] text-gray-500 mb-6">
            The Glass Skin Method
          </span>
          <h2 className="text-4xl md:text-6xl font-sans font-extrabold text-dark tracking-tighter uppercase mb-12">
            Build Your <br/> Routine
          </h2>
          
          <div className="space-y-6 mb-12">
            {steps.map((step, idx) => (
              <button 
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left p-6 transition-all duration-300 border-l-4 ${
                  activeStep === idx 
                    ? "bg-white border-dark shadow-md" 
                    : "border-transparent hover:bg-gray-50"
                }`}
              >
                <h3 className={`text-xl font-extrabold uppercase tracking-tight mb-2 transition-colors ${
                  activeStep === idx ? "text-dark" : "text-gray-400"
                }`}>
                  {step.title}
                </h3>
                <AnimatePresence>
                  {activeStep === idx && (
                    <motion.p 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="text-gray-500 font-medium leading-relaxed"
                    >
                      {step.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>

          <Link href="/products?category=Skin Care">
             <Button variant="primary" size="lg" className="w-full sm:w-auto rounded-none text-sm font-bold uppercase tracking-widest px-12 py-5 bg-dark text-white hover:bg-gray-800 transition-colors">
               Shop The Routine
             </Button>
          </Link>
        </div>

        {/* Right Side: Dynamic Image */}
        <div className="w-full md:w-1/2 relative bg-gray-100 min-h-[400px] md:min-h-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${steps[activeStep].image}')` }}
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
