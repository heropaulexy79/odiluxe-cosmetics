"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, ArrowRight } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";

export default function SlideCart() {
  const { isCartOpen, setIsCartOpen } = useUI();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 z-[100]"
          />

          {/* Cart Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-[90%] sm:w-[400px] bg-white shadow-2xl z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-extrabold uppercase tracking-tighter text-dark flex items-center gap-2">
                <ShoppingBag /> Your Cart (2)
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-dark transition">
                <X size={24} />
              </button>
            </div>

            {/* Cart Items (Mocked) */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="flex gap-4">
                <div className="w-20 h-24 bg-gray-100 flex-shrink-0 relative overflow-hidden">
                   <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=400&fit=crop" alt="Serum" className="object-cover w-full h-full" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-dark uppercase tracking-tight">Luminous Glow Serum</h3>
                    <p className="text-xs text-gray-500 mt-1">50ml / Single</p>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <p className="font-bold text-sm text-dark">₦{ (85000).toLocaleString() }</p>
                    <div className="flex items-center border border-gray-200">
                      <button className="px-2 py-0.5 text-gray-500 hover:text-dark">-</button>
                      <span className="text-xs font-bold px-2">1</span>
                      <button className="px-2 py-0.5 text-gray-500 hover:text-dark">+</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-20 h-24 bg-gray-100 flex-shrink-0 relative overflow-hidden">
                   <img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=400&fit=crop" alt="Perfume" className="object-cover w-full h-full" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-dark uppercase tracking-tight">Elegance Eau de Parfum</h3>
                    <p className="text-xs text-gray-500 mt-1">100ml / Default</p>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <p className="font-bold text-sm text-dark">₦{ (120000).toLocaleString() }</p>
                    <div className="flex items-center border border-gray-200">
                      <button className="px-2 py-0.5 text-gray-500 hover:text-dark">-</button>
                      <span className="text-xs font-bold px-2">1</span>
                      <button className="px-2 py-0.5 text-gray-500 hover:text-dark">+</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50">
               <div className="flex justify-between text-sm font-bold text-dark mb-4 uppercase tracking-wide">
                 <span>Subtotal</span>
                 <span>₦{ (205000).toLocaleString() }</span>
               </div>
               <p className="text-xs text-gray-500 mb-6 tracking-wide">Shipping & taxes calculated at checkout.</p>
               
               <Button variant="primary" className="w-full mb-3 flex items-center justify-center gap-2 font-bold uppercase tracking-widest py-4">
                 Checkout <ArrowRight size={16} />
               </Button>
               
               <Link href="/cart" onClick={() => setIsCartOpen(false)}>
                 <span className="block text-center text-xs font-bold text-dark uppercase tracking-widest hover:underline underline-offset-4">
                   View Full Cart
                 </span>
               </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
