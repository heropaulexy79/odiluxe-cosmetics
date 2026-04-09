"use client";

import Link from "next/link";
import { Plus, Minus, X, ArrowRight, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

// Using dummy initial cart items
const initialCart = [
  {
    id: "1",
    name: "Luminous Glow Serum",
    price: 85000,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=200",
    variant: "30ml"
  },
  {
    id: "2",
    name: "Velvet Matte Lipstick",
    price: 35000,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=200",
    variant: "Crimson Red"
  }
];

export default function CartPage() {
  const [items, setItems] = useState(initialCart);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setItems(items.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50000 ? 0 : 5000;
  const total = subtotal + shipping;

  return (
    <div className="bg-light min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-dark mb-8">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-white p-8 border border-gray-100">
            <h2 className="text-2xl font-medium text-gray-700 mb-4">Your cart is currently empty.</h2>
            <p className="text-gray-500 mb-8">Discover our newly launched collections to find your perfect match.</p>
            <Link href="/products">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Cart Items List */}
            <div className="flex-1">
              <div className="bg-white border border-gray-100 p-6">
                <div className="hidden md:grid grid-cols-12 text-sm font-medium text-gray-500 border-b pb-4 mb-6">
                  <div className="col-span-6">Product</div>
                  <div className="col-span-3 text-center">Quantity</div>
                  <div className="col-span-3 text-right">Total</div>
                </div>

                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex flex-col md:grid md:grid-cols-12 gap-4 items-center border-b pb-6 last:border-0 last:pb-0">
                      
                      {/* Product Details */}
                      <div className="col-span-6 flex items-center gap-4 w-full">
                        <Link href={`/products/${item.id}`} className="block w-20 h-24 bg-gray-100 flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </Link>
                        <div className="flex-1">
                          <Link href={`/products/${item.id}`} className="font-medium text-dark hover:text-gold block mb-1">
                            {item.name}
                          </Link>
                          <div className="text-sm text-gray-500 mb-2">Variant: {item.variant}</div>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1"
                          >
                            <X size={12} /> Remove
                          </button>
                        </div>
                      </div>

                      {/* Quantity */}
                      <div className="col-span-3 flex justify-center w-full md:w-auto">
                        <div className="flex items-center w-28 border border-gray-300">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 text-gray-500 hover:text-dark transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="flex-1 text-center text-sm font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 text-gray-500 hover:text-dark transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Line Total */}
                      <div className="col-span-3 text-right font-medium text-dark w-full md:w-auto hidden md:block">
                        ₦{(item.price * item.quantity).toLocaleString()}
                      </div>
                      
                      {/* Mobile Total */}
                      <div className="md:hidden w-full flex justify-between font-medium pt-2 border-t mt-2 border-gray-100">
                        <span>Total:</span>
                        <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-96">
              <div className="bg-white border border-gray-100 p-6 sticky top-24">
                <h3 className="text-xl font-medium border-b pb-4 mb-6">Order Summary</h3>
                
                <div className="space-y-4 text-sm mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">₦{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated Shipping</span>
                    <span className="font-medium">{shipping === 0 ? "Free" : `₦${shipping.toLocaleString()}`}</span>
                  </div>
                </div>
                
                <div className="border-t pt-4 mb-8">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total</span>
                    <span>₦{total.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 text-right">Taxes calculated at checkout</p>
                </div>

                <Link href="/checkout">
                  <Button className="w-full text-base py-6 flex items-center justify-center gap-2 mb-4">
                    Secure Checkout
                    <ArrowRight size={18} />
                  </Button>
                </Link>
                
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                  <ShieldCheck size={16} className="text-green-600" />
                  Secure transactions with SSL encryption
                </div>
              </div>
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
}
