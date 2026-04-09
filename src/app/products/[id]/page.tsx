"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, ChevronRight, ShoppingBag, Plus, Minus, Heart } from "lucide-react";
import productsData from "@/data/products.json";
import { Button } from "@/components/ui/Button";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params?.id as string;
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (productId) {
      const found = productsData.find(p => p.id === productId);
      if (found) {
        setProduct(found);
        if (found.colors?.length > 0) setSelectedColor(found.colors[0]);
        if (found.sizes?.length > 0) setSelectedSize(found.sizes[0]);
      }
    }
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-8 w-32 bg-gray-200 mb-4 rounded"></div>
          <div className="h-64 w-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center text-sm text-gray-500 mb-8 py-4">
          <Link href="/" className="hover:text-dark">Home</Link>
          <ChevronRight size={14} className="mx-2" />
          <Link href={`/products?category=${product.category.toLowerCase()}`} className="hover:text-dark">{product.category}</Link>
          <ChevronRight size={14} className="mx-2" />
          <span className="text-dark font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Image Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:w-24 flex-shrink-0 hide-scrollbar pb-2 md:pb-0">
              {product.images.map((img: string, idx: number) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-20 md:w-full aspect-[4/5] bg-gray-100 flex-shrink-0 overflow-hidden ${activeImage === idx ? 'ring-2 ring-gold' : 'opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="object-cover w-full h-full" />
                </button>
              ))}
            </div>
            <div className="flex-1 relative aspect-[4/5] bg-gray-100 overflow-hidden">
               <img src={product.images[activeImage]} alt={product.name} className="object-cover w-full h-full" />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-6">
              <span className="text-sm tracking-widest text-gray-500 uppercase mb-2 block">{product.category}</span>
              <h1 className="text-3xl lg:text-4xl font-serif font-bold text-dark mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-4">
                <span className="text-2xl text-dark font-medium">₦{product.price.toLocaleString()}</span>
                <div className="flex items-center text-sm text-gray-500 border-l pl-4">
                  <div className="flex text-gold mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                    ))}
                  </div>
                  ({product.reviews} reviews)
                </div>
              </div>
              
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="border-t border-gray-200 py-6 space-y-6">
              {/* Variants - Colors */}
              {product.colors && product.colors.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-dark mb-3">Color: <span className="text-gray-500">{selectedColor}</span></h3>
                  <div className="flex gap-3">
                    {product.colors.map((color: string) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-dark' : 'border-transparent ring-1 ring-gray-300'}`}
                        style={{ backgroundColor: color === 'Crimson Red' ? '#990000' : color === 'Rose Dust' ? '#D69E9F' : color === 'Deep Berry' ? '#4A0E1A' : '#ccc' }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Variants - Sizes */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-dark mb-3">Size: <span className="text-gray-500">{selectedSize}</span></h3>
                  <div className="flex gap-3">
                    {product.sizes.map((size: string) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 text-sm border ${selectedSize === size ? 'border-dark bg-dark text-white' : 'border-gray-300 text-gray-700 hover:border-dark'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <h3 className="text-sm font-medium text-dark mb-3">Quantity</h3>
                <div className="flex items-center w-32 border border-gray-300">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-gray-500 hover:text-dark transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="flex-1 text-center font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-gray-500 hover:text-dark transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mt-8">
              <Button variant="primary" size="lg" className="flex-1 rounded-none text-base tracking-wide flex items-center gap-2">
                <ShoppingBag size={20} />
                Add to Cart
              </Button>
              <button className="flex items-center justify-center w-14 h-14 border border-gray-300 hover:border-dark hover:text-gold transition-colors text-gray-400">
                <Heart size={24} />
              </button>
            </div>
            
            {/* Value props */}
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-600 border-t pt-8 text-center md:text-left md:flex md:gap-8">
               <div>
                 <span className="block font-medium text-dark mb-1">Free Shipping</span>
                 On orders over ₦50,000
               </div>
               <div>
                 <span className="block font-medium text-dark mb-1">Authenticity</span>
                 100% Guaranteed
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
