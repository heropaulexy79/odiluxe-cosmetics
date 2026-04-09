import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="text-2xl font-bold tracking-tighter text-white inline-block mb-6">
              ODILUXE<span className="text-gold">.</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your gateway to glamour in Ikeja, Lagos. Step into a realm where quick delivery meets genuine products, ensuring you experience glamour without compromise.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons Placeholder */}
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-dark transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-dark transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-gold font-bold uppercase tracking-widest text-sm mb-6">Explore</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm">About Us</Link></li>
              <li><Link href="/shop" className="text-gray-400 hover:text-white transition-colors text-sm">Shop Cosmetics</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact Us</Link></li>
              <li><Link href="/my-account" className="text-gray-400 hover:text-white transition-colors text-sm">My Account</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-gold font-bold uppercase tracking-widest text-sm mb-6">Policies</h3>
            <ul className="space-y-4">
              <li><Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link href="/refund_returns" className="text-gray-400 hover:text-white transition-colors text-sm">Returns Policy</Link></li>
              <li><Link href="/shipping-policy" className="text-gray-400 hover:text-white transition-colors text-sm">Shipping Policy</Link></li>
              <li><Link href="/terms-of-service" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gold font-bold uppercase tracking-widest text-sm mb-6">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-transparent border border-gray-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                required
              />
              <button 
                type="submit" 
                className="bg-gold text-dark font-bold uppercase tracking-widest text-sm py-3 hover:bg-white transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Odiluxe Cosmetics. All rights reserved.
          </p>
          <div className="flex space-x-4">
             {/* Payment Icons Placeholder */}
             <div className="h-8 w-12 bg-white rounded flex items-center justify-center text-dark text-xs font-bold">VISA</div>
             <div className="h-8 w-12 bg-white rounded flex items-center justify-center text-dark text-xs font-bold">MC</div>
          </div>
        </div>
      </div>
      
      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/something" className="fixed bottom-6 right-6 bg-accent text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center justify-center" aria-label="Chat on WhatsApp">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
      </a>
    </footer>
  );
}
