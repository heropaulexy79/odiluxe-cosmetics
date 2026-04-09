"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, User, Menu, X, Heart, MapPin } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";
import { useUI } from "@/context/UIContext";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { setIsCartOpen } = useUI();


  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      {/* Announcement Bar */}
      <div className="bg-dark text-white text-xs font-medium py-2 px-4 flex justify-between items-center hide-scrollbar overflow-x-auto">
        <div className="flex gap-6 whitespace-nowrap opacity-90 mx-auto md:mx-0">
          <span>FREE SHIPPING ON ORDERS OVER ₦50,000</span>
        </div>
        <div className="hidden md:flex gap-4 opacity-90">
          <Link href="/stores" className="flex items-center gap-1 hover:text-gold transition-colors"><MapPin size={12}/> Find a Store</Link>
          <Link href="/help" className="hover:text-gold transition-colors">Customer Service</Link>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden flex-shrink-0 text-dark"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* Logo */}
          <Link href="/" className="text-2xl md:text-3xl font-sans font-extrabold tracking-tighter text-dark uppercase flex-shrink-0">
            ODILUXE
          </Link>

          {/* High-Contrast Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-3xl relative">
            <input 
              type="text" 
              placeholder="Search products, brands, or categories..." 
              className="w-full bg-light border border-gray-300 rounded-full py-3 px-6 pr-12 text-sm focus:outline-none focus:border-dark transition-colors font-medium text-dark"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-dark">
              <Search size={20} />
            </button>
          </div>

          {/* Global Icons */}
          <div className="flex items-center gap-5 flex-shrink-0 text-dark">
            <button className="hidden lg:flex items-center gap-2 hover:text-gray-600 transition-colors">
              <User size={24} strokeWidth={1.5} />
              <div className="text-left leading-none hidden xl:block">
                <span className="text-[10px] font-bold text-gray-500 block">Sign In</span>
                <span className="text-xs font-bold">My Account</span>
              </div>
            </button>
            <button className="hover:text-gray-600 transition-colors hidden sm:block">
              <Heart size={24} strokeWidth={1.5} />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="hover:text-gray-600 transition-colors relative flex items-center gap-1 cursor-pointer"
            >
              <ShoppingBag size={24} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-2 w-5 h-5 bg-dark text-white text-xs font-bold flex items-center justify-center rounded-full">
                2
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="mt-4 relative md:hidden">
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-full bg-light border border-gray-200 rounded-full py-2.5 px-4 pr-10 text-sm focus:outline-none focus:border-dark"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search size={18} />
          </button>
        </div>
      </div>

      {/* Secondary Nav Bar - Categories (Desktop) */}
      <div className="hidden md:block border-t border-gray-100 bg-white relative">
        <nav className="container mx-auto px-4 md:px-6 py-3 flex gap-8 items-center justify-center">
          {["Skin Care", "Makeup", "Fragrance", "Hair Care", "Body Wash", "Baby Care"].map(category => (
            <Link 
              key={category} 
              href={`/products?category=${category}`} 
              className="text-[13px] font-bold text-dark hover:text-gold transition-colors uppercase tracking-wide"
            >
              {category}
            </Link>
          ))}
          
          {/* Dropdown for More Categories */}
          <div className="relative group cursor-pointer">
            <span className="text-[13px] font-bold text-gray-500 hover:text-dark uppercase tracking-wide flex items-center gap-1 py-2">
              More Categories
            </span>
            <div className="absolute top-full left-0 mt-0 w-56 bg-white border border-gray-200 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="py-2 grid grid-cols-1">
                {CATEGORIES.filter(c => !["Skin Care", "Makeup", "Fragrance", "Hair Care", "Body Wash", "Baby Care"].includes(c)).map(category => (
                  <Link 
                    key={category} 
                    href={`/products?category=${category}`}
                    className="px-4 py-2 text-[12px] font-bold text-dark hover:bg-gray-50 uppercase tracking-wide block"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t p-0 h-[calc(100vh-130px)] overflow-y-auto z-50">
          <div className="flex flex-col py-2">
            <Link href="/cart" className="flex items-center gap-3 px-6 py-4 font-bold border-b border-gray-100 uppercase tracking-wide" onClick={() => setIsMobileMenuOpen(false)}>
              <ShoppingBag size={20} /> View Cart & Checkout
            </Link>
            <div className="bg-light py-2 px-6 font-bold text-xs text-gray-500 uppercase tracking-widest">
              Shop Categories
            </div>
            {CATEGORIES.map(category => (
              <Link 
                key={category} 
                href={`/products?category=${category}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-4 border-b border-gray-100 font-bold text-sm uppercase tracking-wide hover:bg-gray-50 flex justify-between text-dark"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
