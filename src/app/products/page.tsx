"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/ui/ProductCard";
import productsData from "@/data/products.json";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams?.get("category") || "all";
  
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  // Sync category state with URL if it changes externally
  useEffect(() => {
    if (searchParams?.get("category")) {
      setCategory(searchParams.get("category")!);
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let result = [...productsData];
    
    if (category !== "all") {
        result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [category, sort]);

  return (
    <div className="bg-white min-h-screen pt-[160px] pb-20">
      {/* Header */}
      <div className="bg-light py-12 mb-12 border-y border-gray-200">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-sans font-extrabold tracking-tighter text-dark mb-4 uppercase">
            {category === "all" ? "All Products" : category}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto font-medium">
            Discover our full range of luxurious beauty essentials, crafted with the finest ingredients.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row gap-12">
        
        {/* Mobile Filter Toggle */}
        <div className="md:hidden flex justify-between items-center mb-6 border-b pb-4">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-dark font-bold uppercase tracking-wide text-sm"
          >
            <SlidersHorizontal size={20} />
            Filters
          </button>
          <div className="relative">
            <select 
              value={sort} 
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none bg-transparent pr-8 py-1 font-bold text-sm uppercase text-dark focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Sidebar */}
        <aside className={`md:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="sticky top-[180px]">
            <div className="mb-10">
              <h3 className="text-sm font-extrabold uppercase tracking-widest border-b-2 border-dark pb-3 mb-4">Category</h3>
              <ul className="space-y-2 max-h-[40vh] overflow-y-auto hide-scrollbar pr-2">
                <li>
                  <button
                      onClick={() => setCategory("all")}
                      className={`text-[13px] font-bold text-left uppercase w-full transition-colors ${
                        category === "all" ? "text-dark" : "text-gray-500 hover:text-dark"
                      }`}
                  >
                    All Products
                  </button>
                </li>
                {CATEGORIES.map((cat: string) => (
                  <li key={cat}>
                    <button
                      onClick={() => setCategory(cat)}
                      className={`text-[13px] font-bold text-left uppercase w-full transition-colors ${
                        category.toLowerCase() === cat.toLowerCase() ? "text-dark" : "text-gray-500 hover:text-dark"
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            
            <div className="hidden md:block">
              <h3 className="text-sm font-extrabold uppercase tracking-widest border-b-2 border-dark pb-3 mb-4">Sort By</h3>
              <ul className="space-y-3">
                <li>
                  <button onClick={() => setSort("featured")} className={`text-[13px] font-bold uppercase transition-colors ${sort === "featured" ? "text-dark" : "text-gray-500 hover:text-dark"}`}>Featured</button>
                </li>
                <li>
                  <button onClick={() => setSort("price-low")} className={`text-[13px] font-bold uppercase transition-colors ${sort === "price-low" ? "text-dark" : "text-gray-500 hover:text-dark"}`}>Price: Low to High</button>
                </li>
                <li>
                  <button onClick={() => setSort("price-high")} className={`text-[13px] font-bold uppercase transition-colors ${sort === "price-high" ? "text-dark" : "text-gray-500 hover:text-dark"}`}>Price: High to Low</button>
                </li>
                <li>
                  <button onClick={() => setSort("rating")} className={`text-[13px] font-bold uppercase transition-colors ${sort === "rating" ? "text-dark" : "text-gray-500 hover:text-dark"}`}>Top Rated</button>
                </li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="hidden md:flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
            <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">{filteredProducts.length} Results</span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  category={product.category}
                  image={product.images[0]}
                  isNew={product.isNew}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-gray-50 border border-gray-100">
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-gray-500">We couldn't find anything matching your current filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { Suspense } from "react";

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen py-32 text-center font-bold uppercase tracking-widest text-gray-400">Loading Products...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
