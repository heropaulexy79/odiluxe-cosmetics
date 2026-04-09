import Link from "next/link";
import { ArrowRight } from "lucide-react";

const visualCategories = [
  {
    name: "Skin Care",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop",
    style: "col-span-1 md:col-span-2 md:row-span-2 h-[400px] md:h-[600px]" // Massive left block
  },
  {
    name: "Makeup",
    image: "https://images.unsplash.com/photo-1512496115851-a90fb38ba796?q=80&w=800&auto=format&fit=crop",
    style: "col-span-1 h-[250px] md:h-[288px]"
  },
  {
    name: "Fragrance",
    image: "https://images.unsplash.com/photo-1595425970377-c9703bc48b2d?q=80&w=800&auto=format&fit=crop",
    style: "col-span-1 h-[250px] md:h-[288px]"
  },
  {
    name: "Hair Care",
    image: "https://images.unsplash.com/photo-1534068590799-09895a701e3e?q=80&w=800&auto=format&fit=crop",
    style: "col-span-1 h-[250px] md:h-[288px]"
  },
  {
    name: "Body Wash",
    image: "https://images.unsplash.com/photo-1608248593842-8d76c7c2593b?q=80&w=800&auto=format&fit=crop",
    style: "col-span-1 h-[250px] md:h-[288px]"
  }
];

export default function CategoriesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-end mb-12">
           <h2 className="text-4xl md:text-6xl font-sans font-extrabold text-dark uppercase tracking-tighter">
             Shop The Collections
           </h2>
           <Link href="/products" className="hidden md:flex font-bold uppercase tracking-widest text-xs hover:text-gray-500 transition-colors border-b-2 border-dark pb-1 hover:border-gray-500">
             View All Categories
           </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
          {visualCategories.map((category) => (
            <Link 
              key={category.name} 
              href={`/products?category=${category.name}`}
              className={`group relative flex flex-col bg-light overflow-hidden ${category.style}`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/60" />
              
              <div className="relative mt-auto p-6 md:p-8 flex justify-between items-end w-full">
                <h3 className="text-2xl md:text-4xl font-sans font-extrabold text-white uppercase tracking-tighter">
                  {category.name}
                </h3>
                <div className="w-12 h-12 rounded-full bg-white text-dark flex items-center justify-center opacity-0 transform translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  <ArrowRight size={24} strokeWidth={1.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
           <Link href="/products" className="font-bold uppercase tracking-widest text-xs border-b-2 border-dark pb-1 text-dark">
             View All Categories
           </Link>
        </div>
      </div>
    </section>
  );
}
