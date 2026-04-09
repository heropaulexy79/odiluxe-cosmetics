import Link from 'next/link';

const products = [
  {
    id: 1,
    name: 'Victoria’s Secret Fine Fragrance Mist (VERY SEXY) (US)',
    price: '₦85,500.00',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=400&auto=format&fit=crop',
    href: '/product/victorias-secret',
    badge: 'Trending'
  },
  {
    id: 2,
    name: 'Good Molecules Discoloration Correcting Serum (US)',
    price: '₦38,900.00',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400&auto=format&fit=crop',
    href: '/product/good-molecules',
    badge: 'Out of Stock'
  },
  {
    id: 3,
    name: 'Hempz Age Defying Herbal Moisturizer Lotion (US)',
    price: '₦39,900.00',
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=400&auto=format&fit=crop',
    href: '/product/hempz-lotion'
  },
  {
    id: 4,
    name: 'Nature’s Bounty Zinc 50mg, 400 Caplets (US)',
    price: '₦32,900.00',
    originalPrice: '₦42,900.00',
    image: 'https://images.unsplash.com/photo-1550572017-edb789eeb030?q=80&w=400&auto=format&fit=crop',
    href: '/product/natures-bounty',
    badge: '-23%'
  }
];

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12 border-b border-light pb-4">
          <div>
            <h2 className="text-3xl font-bold uppercase tracking-widest text-dark mb-2">Featured Products</h2>
            <div className="w-16 h-1 bg-gold"></div>
          </div>
          <Link href="/shop" className="hidden sm:inline-flex text-dark hover:text-gold uppercase tracking-wider text-sm font-bold items-center transition-colors">
            View All <span className="ml-2">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group flex flex-col bg-white">
              <div className="relative aspect-[4/5] overflow-hidden bg-light mb-4 flex items-center justify-center p-4">
                {product.badge && (
                  <span className={`absolute top-4 left-4 text-[10px] font-bold uppercase tracking-widest px-3 py-1 z-10 ${
                    product.badge === 'Out of Stock' ? 'bg-dark text-white' : 'bg-gold text-dark'
                  }`}>
                    {product.badge}
                  </span>
                )}
                
                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white p-2 rounded-full shadow hover:bg-gold hover:text-white transition-colors" aria-label="Add to Wishlist">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                  </button>
                </div>

                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105 mix-blend-multiply" 
                  style={{ backgroundImage: `url(${product.image})` }}
                ></div>

                {/* Quick Add Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                  <button className="w-full bg-dark text-white hover:bg-gold hover:text-dark py-3 font-medium uppercase tracking-wider text-sm transition-colors shadow-lg">
                    {product.badge === 'Out of Stock' ? 'Read More' : 'Add to Cart'}
                  </button>
                </div>
              </div>

              <div className="flex flex-col flex-grow">
                <Link href={product.href} className="text-sm text-dark hover:text-gold transition-colors font-medium mb-2 line-clamp-2 leading-relaxed">
                  {product.name}
                </Link>
                <div className="mt-auto flex items-center gap-2">
                  <span className="font-bold text-dark">{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-gray-400 line-through">{product.originalPrice}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center sm:hidden">
            <Link href="/shop" className="inline-block border border-dark text-dark px-8 py-3 hover:bg-dark hover:text-white uppercase tracking-wider text-sm font-bold transition-colors">
              View All Products
            </Link>
        </div>
      </div>
    </section>
  );
}
