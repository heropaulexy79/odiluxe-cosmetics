import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-3xl font-sans font-extrabold uppercase tracking-tighter mb-4 block inline-block">
              ODILUXE
            </Link>
            <p className="text-gray-400 text-sm max-w-xs mb-6 font-medium leading-relaxed">
              Elevating global beauty standards. Luxurious, clean, and fiercely uncompromising.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white hover:text-dark transition-colors" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white hover:text-dark transition-colors" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white hover:text-dark transition-colors" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-extrabold uppercase tracking-widest text-xs mb-6">Shop</h4>
            <ul className="space-y-4">
              <li><Link href="/products?category=Skin Care" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Skincare</Link></li>
              <li><Link href="/products?category=Makeup" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Makeup</Link></li>
              <li><Link href="/products?category=Fragrance" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Fragrance</Link></li>
              <li><Link href="/stores" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Stores & Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold uppercase tracking-widest text-xs mb-6">About</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Our Story</Link></li>
              <li><Link href="/careers" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/sustainability" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Sustainability</Link></li>
              <li><Link href="/press" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Press</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold uppercase tracking-widest text-xs mb-6">Customer Care</h4>
            <ul className="space-y-4">
              <li><Link href="/contact" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/shipping" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/track" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Track Order</Link></li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs font-medium">
            &copy; {new Date().getFullYear()} Odiluxe Cosmetics. All rights reserved.
          </p>
          <div className="flex gap-4 text-gray-500 text-xs font-medium">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
