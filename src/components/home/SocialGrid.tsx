import { Button } from "@/components/ui/Button";

const images = [
  "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=400&fit=crop",
  "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=400&fit=crop",
  "https://images.unsplash.com/photo-1599818815124-77e810ebf1dc?q=80&w=400&fit=crop",
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=400&fit=crop",
  "https://images.unsplash.com/photo-1615397323625-dd48fb29eedf?q=80&w=400&fit=crop",
  "https://images.unsplash.com/photo-1534068590799-09895a701e3e?q=80&w=400&fit=crop",
];

export default function SocialGrid() {
  return (
    <section className="py-20 bg-white overflow-hidden border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center mb-12">
        <div>
          <h2 className="text-3xl md:text-5xl font-sans font-extrabold uppercase tracking-tighter text-dark">
            Seen on real people
          </h2>
          <p className="text-gray-500 font-medium mt-2">Tag @odiluxe to be featured in our gallery.</p>
        </div>
        <Button variant="outline" className="hidden md:flex items-center gap-2 rounded-none mt-4 md:mt-0 font-bold uppercase tracking-widest text-xs px-6 py-3 border-dark text-dark hover:bg-dark hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg> Follow Us
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0">
        {images.map((src, index) => (
          <div key={index} className="relative aspect-square group cursor-pointer overflow-hidden border-r border-b border-gray-100 last:border-r-0">
            <img 
              src={src} 
              alt="UGC Image" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <svg className="text-white w-8 h-8" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center md:hidden">
         <Button variant="outline" className="w-full sm:w-auto items-center gap-2 rounded-none font-bold uppercase tracking-widest text-xs px-6 py-4 border-dark text-dark hover:bg-dark hover:text-white">
           <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg> Follow Us @odiluxe
         </Button>
      </div>
    </section>
  );
}
