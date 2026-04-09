"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import productsData from "@/data/products.json";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const TABS = [
  { id: "featured", label: "Editor's Picks" },
  { id: "new", label: "New Arrivals" },
  { id: "bestsellers", label: "Best Sellers" }
];

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState("featured");

  const filteredProducts = useMemo(() => {
    switch (activeTab) {
      case "new":
        return productsData.filter(p => p.isNew).slice(0, 8);
      case "bestsellers":
        // Fallback to featured if no explicit bestsellers flag, or just take different slice
        return productsData.filter(p => p.rating >= 4.8).slice(0, 8);
      case "featured":
      default:
        return productsData.filter(p => p.isFeatured).slice(0, 8);
    }
  }, [activeTab]);

  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-sans font-extrabold text-dark uppercase tracking-tighter mb-6">
            Curated Collections
          </h2>
          
          {/* Modern Tabs */}
          <div className="flex gap-4 md:gap-8 border-b border-gray-100 w-full justify-center mb-8">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 text-xs md:text-sm font-bold uppercase tracking-widest transition-all relative ${
                  activeTab === tab.id ? "text-dark" : "text-gray-400 hover:text-dark"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="activeTab" 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-dark" 
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="relative min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={`${activeTab}-${product.id}`}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  category={product.category}
                  image={product.images[0]}
                  isNew={product.isNew}
                  rating={product.rating}
                  reviews={product.reviews}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 text-gray-500 font-medium">
              No products found in this category.
            </div>
          )}
        </div>

        <div className="mt-20 text-center">
           <Link href="/products" className="inline-block relative z-10">
             <Button variant="outline" className="border-dark text-dark hover:bg-dark hover:text-white transition-all rounded-none px-12 py-4 font-bold uppercase tracking-widest text-sm shadow-sm hover:shadow-xl translate-y-0 hover:-translate-y-1">
               Shop All Products
             </Button>
           </Link>
        </div>
      </div>
    </section>
  );
}
