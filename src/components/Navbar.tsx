import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-light shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold tracking-tighter text-dark hover:text-gold transition-colors duration-300">
              ODILUXE<span className="text-gold">.</span>
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="text-dark hover:text-gold transition-colors text-sm font-medium">Home</Link>
            <Link href="/about" className="text-dark hover:text-gold transition-colors text-sm font-medium">About</Link>
            <Link href="/shop" className="text-dark hover:text-gold transition-colors text-sm font-medium">Shop</Link>
            <Link href="/categories" className="text-dark hover:text-gold transition-colors text-sm font-medium">Categories</Link>
            <Link href="/contact" className="text-dark hover:text-gold transition-colors text-sm font-medium">Contact Us</Link>
          </div>

          <div className="flex items-center space-x-4">
            <button className="text-dark hover:text-gold transition-colors" aria-label="Search">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </button>
            <Link href="/my-account" className="text-dark hover:text-gold transition-colors" aria-label="User Account">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </Link>
            <Link href="/cart" className="text-dark hover:text-gold transition-colors relative" aria-label="Cart">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-bag"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span className="absolute -top-2 -right-2 bg-gold text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">0</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
