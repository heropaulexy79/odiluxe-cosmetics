"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-white">
      {/* Checkout Navbar */}
      <div className="border-b py-4 px-6 md:px-12 flex justify-between items-center bg-white sticky top-0 z-50">
        <Link href="/cart" className="text-sm font-medium text-gray-500 hover:text-dark flex items-center gap-1 transition-colors">
          <ChevronLeft size={16} /> Return to Cart
        </Link>
        <Link href="/" className="text-2xl font-serif font-bold tracking-tight text-dark">
          ODILUXE
        </Link>
        <div className="flex items-center gap-2 text-sm font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full">
          <Lock size={14} /> Secure
        </div>
      </div>

      <div className="flex flex-col-reverse lg:flex-row max-w-7xl mx-auto h-[calc(100vh-73px)]">
        
        {/* Left Form Area */}
        <div className="flex-1 p-6 md:p-12 lg:pr-24 overflow-y-auto">
          
          <div className="mb-10 flex gap-4 text-sm font-medium">
             <span className={`${step >= 1 ? 'text-dark border-b-2 border-dark' : 'text-gray-400'} pb-1`}>1. Shipping</span>
             <span className={`${step >= 2 ? 'text-dark border-b-2 border-dark' : 'text-gray-400'} pb-1`}>2. Payment</span>
          </div>

          {step === 1 ? (
             <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <h2 className="text-2xl font-medium mb-6">Shipping Address</h2>
               
               <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">First Name</label>
                        <input type="text" className="w-full border p-3 focus:outline-none focus:border-gold" required />
                     </div>
                     <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Last Name</label>
                        <input type="text" className="w-full border p-3 focus:outline-none focus:border-gold" required />
                     </div>
                  </div>
                  <div>
                     <label className="block text-xs font-medium text-gray-700 mb-1">Address</label>
                     <input type="text" className="w-full border p-3 focus:outline-none focus:border-gold" required />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                     <div className="col-span-2">
                        <label className="block text-xs font-medium text-gray-700 mb-1">City</label>
                        <input type="text" className="w-full border p-3 focus:outline-none focus:border-gold" required />
                     </div>
                     <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Postal Code</label>
                        <input type="text" className="w-full border p-3 focus:outline-none focus:border-gold" required />
                     </div>
                  </div>
                  <div>
                     <label className="block text-xs font-medium text-gray-700 mb-1">Phone</label>
                     <input type="tel" className="w-full border p-3 focus:outline-none focus:border-gold" required />
                  </div>
                  
                  <div className="pt-6">
                     <Button type="submit" className="w-full py-6 text-lg">Continue to Payment</Button>
                  </div>
               </form>
             </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
               <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-medium">Payment Method</h2>
                <button onClick={() => setStep(1)} className="text-sm text-gold hover:underline">Edit Shipping</button>
               </div>
               
               <div className="border p-4 rounded bg-gray-50 mb-6 flex items-start gap-4">
                  <input type="radio" checked readOnly className="mt-1" />
                  <div>
                    <span className="block font-medium">Credit Card</span>
                    <span className="text-sm text-gray-500">Safe money transfer using your bank account. We support Mastercard, Visa, Discover and Stripe.</span>
                  </div>
               </div>

               <form className="space-y-4 border p-6">
                  <div>
                     <label className="block text-xs font-medium text-gray-700 mb-1">Card Number</label>
                     <input type="text" placeholder="0000 0000 0000 0000" className="w-full border p-3 focus:outline-none focus:border-gold" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Expiry Date</label>
                        <input type="text" placeholder="MM/YY" className="w-full border p-3 focus:outline-none focus:border-gold" required />
                     </div>
                     <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">CVC</label>
                        <input type="text" placeholder="123" className="w-full border p-3 focus:outline-none focus:border-gold" required />
                     </div>
                  </div>
                  
                  <div className="pt-6">
                     <Button className="w-full py-6 text-lg">Complete Order (₦155,000)</Button>
                  </div>
               </form>
             </div>
          )}
        </div>

        {/* Right Summary Sidebar */}
        <div className="w-full lg:w-[450px] bg-light p-6 md:p-12 border-l overflow-y-auto">
          <h3 className="text-lg font-medium mb-6">Order Summary</h3>
          
          <div className="space-y-4 mb-6 border-b pb-6">
             {/* Dummy Items matching the Cart component default */}
             <div className="flex items-center justify-between gap-4">
               <div className="flex items-center gap-4">
                 <div className="relative w-16 h-16 bg-white border">
                   <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=150" className="w-full h-full object-cover" alt="Serum"/>
                   <span className="absolute -top-2 -right-2 bg-gray-500 text-white w-5 h-5 rounded-full flex justify-center items-center text-xs">1</span>
                 </div>
                 <div className="text-sm">
                   <div className="font-medium text-dark line-clamp-1">Luminous Glow Serum</div>
                   <div className="text-gray-500">30ml</div>
                 </div>
               </div>
                <div className="font-medium text-sm">₦85,000</div>
             </div>

             <div className="flex items-center justify-between gap-4">
               <div className="flex items-center gap-4">
                 <div className="relative w-16 h-16 bg-white border">
                   <img src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=150" className="w-full h-full object-cover" alt="Lipstick"/>
                   <span className="absolute -top-2 -right-2 bg-gray-500 text-white w-5 h-5 rounded-full flex justify-center items-center text-xs">2</span>
                 </div>
                 <div className="text-sm">
                   <div className="font-medium text-dark line-clamp-1">Velvet Matte Lipstick</div>
                   <div className="text-gray-500">Crimson Red</div>
                 </div>
               </div>
                <div className="font-medium text-sm">₦70,000</div>
             </div>
          </div>

          <div className="space-y-3 text-sm text-gray-600 mb-6 pb-6 border-b">
             <div className="flex justify-between">
               <span>Subtotal</span>
                <span className="font-medium text-dark">₦155,000</span>
             </div>
             <div className="flex justify-between">
               <span>Shipping</span>
               <span className="font-medium text-dark">Free</span>
             </div>
          </div>

          <div className="flex justify-between items-end text-lg font-bold text-dark">
             <span>Total</span>
              <span>₦155,000</span>
          </div>
        </div>

      </div>
    </div>
  );
}
