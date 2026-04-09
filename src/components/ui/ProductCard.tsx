"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Eye, Star } from "lucide-react";
import { motion } from "framer-motion";

export interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  isNew?: boolean;
  rating?: number;
  reviews?: number;
}

export function ProductCard({ id, name, price, category, image, isNew, rating = 4.8, reviews = 124 }: ProductCardProps) {
  return (
    <motion.div 
      className="group relative flex flex-col pointer-events-auto cursor-pointer"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link href={`/products/${id}`} className="block relative w-full aspect-[4/5] bg-gray-100 overflow-hidden mb-4 border border-transparent group-hover:border-gray-200 transition-colors">
        {isNew && (
          <span className="absolute top-2 left-2 z-10 bg-dark text-white px-2 py-1 text-[10px] font-extrabold uppercase tracking-widest">
            Bestseller
          </span>
        )}
        <div className="absolute inset-0 bg-white flex items-center justify-center">
           <img src={image || `https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop`} alt={name} className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
        </div>

        {/* Hover Actions */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transform translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 flex gap-2 justify-center bg-gradient-to-t from-black/20 to-transparent">
           <button className="bg-white text-dark w-12 h-12 rounded-full shadow-lg hover:bg-gray-100 transition-colors flex items-center justify-center" title="Quick View">
             <Eye size={20} strokeWidth={1.5} />
           </button>
           <button className="bg-dark text-white w-12 h-12 rounded-full shadow-lg hover:bg-gray-800 transition-colors flex items-center justify-center" title="Add to Cart">
             <ShoppingBag size={20} strokeWidth={1.5} />
           </button>
        </div>
      </Link>
      
      <div className="text-left">
        <div className="flex items-center gap-1 mb-1">
          <Star className="w-3 h-3 fill-dark text-dark" />
          <span className="text-xs font-bold text-dark">{rating}</span>
          <span className="text-xs text-gray-400">({reviews})</span>
        </div>
        <Link href={`/products/${id}`} className="text-[14px] font-extrabold text-dark hover:underline mb-1 block line-clamp-1">
          {name}
        </Link>
        <p className="text-[11px] text-gray-500 uppercase tracking-widest mb-2 font-bold">{category}</p>
        <p className="text-dark font-extrabold text-sm">₦{price.toLocaleString()}</p>
      </div>
    </motion.div>
  );
}
