"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export default function ExitIntentPopup() {
  const { isExitIntentOpen, setIsExitIntentOpen } = useUI();
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasTriggered) {
        setIsExitIntentOpen(true);
        setHasTriggered(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasTriggered, setIsExitIntentOpen]);

  return (
    <AnimatePresence>
      {isExitIntentOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsExitIntentOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Popup Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white w-full max-w-3xl flex flex-col md:flex-row overflow-hidden shadow-2xl z-[151]"
          >
            <button 
              onClick={() => setIsExitIntentOpen(false)}
              className="absolute top-4 right-4 z-10 p-1 bg-white/50 hover:bg-white rounded-full text-dark transition"
            >
              <X size={20} />
            </button>

            {/* Image Side */}
            <div 
              className="w-full md:w-1/2 h-48 md:h-auto bg-cover bg-center"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800')" }}
            />

            {/* Content Side */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center text-center">
              <h2 className="text-3xl md:text-4xl font-sans font-extrabold uppercase tracking-tight text-dark mb-4">
                Wait! Before <br/> You Go...
              </h2>
              <p className="text-gray-600 mb-6 text-sm">
                Unlock <span className="font-bold text-dark">10% OFF</span> your first purchase and discover the secret to flawless, glowing skin.
              </p>
              
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-dark text-sm font-medium"
                />
                <Button variant="primary" className="w-full uppercase tracking-widest font-bold py-4">
                  Reveal My 10% Off
                </Button>
              </div>
              
              <button 
                onClick={() => setIsExitIntentOpen(false)}
                className="mt-6 text-xs text-gray-400 uppercase tracking-widest hover:text-dark transition underline-offset-4 hover:underline"
              >
                No thanks, I prefer paying full price
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
