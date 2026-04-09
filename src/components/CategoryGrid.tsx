import Link from 'next/link';

const categories = [
  { name: 'Skin Care', href: '/product-category/skin-care', imageBg: 'bg-[url(https://images.unsplash.com/photo-1615397323603-4c919a32c253?q=80&w=600&auto=format&fit=crop)]' },
  { name: 'Fragrance', href: '/product-category/fragrance', imageBg: 'bg-[url(https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600&auto=format&fit=crop)]' },
  { name: 'Makeup', href: '/product-category/makeup', imageBg: 'bg-[url(https://images.unsplash.com/photo-1596462502278-27bf85033e5a?q=80&w=600&auto=format&fit=crop)]' },
  { name: 'Hair Care', href: '/product-category/hair-care', imageBg: 'bg-[url(https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=600&auto=format&fit=crop)]' },
];

export default function CategoryGrid() {
  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold uppercase tracking-widest text-dark mb-4">Shop By Category</h2>
          <div className="w-16 h-1 bg-gold mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link 
              key={category.name} 
              href={category.href}
              className="group relative h-80 overflow-hidden flex items-end shadow-md hover:shadow-xl transition-all duration-500 rounded-sm"
            >
              <div 
                className={`absolute inset-0 ${category.imageBg} bg-cover bg-center transition-transform duration-700 group-hover:scale-110`}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent"></div>
              
              <div className="relative p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-xl text-white font-medium uppercase tracking-wider mb-2">{category.name}</h3>
                <span className="text-gold text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 uppercase tracking-widest flex items-center">
                  Discover <span className="ml-2 group-hover:translate-x-2 transition-transform duration-300">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
