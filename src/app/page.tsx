import HeroSlider from "@/components/home/HeroSlider";
import BrandValues from "@/components/home/BrandValues";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import EditorialBanner from "@/components/home/EditorialBanner";
import CategoriesSection from "@/components/home/CategoriesSection";
import Testimonials from "@/components/home/Testimonials";
import BrandStory from "@/components/home/BrandStory";
import SocialGrid from "@/components/home/SocialGrid";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSlider />
      <BrandValues />
      <FeaturedProducts />
      <BrandStory />
      <CategoriesSection />
      <EditorialBanner />
      <Testimonials />
      <SocialGrid />
      
      {/* Newsletter CTA */}
      <section className="py-24 bg-dark text-white text-center border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-sans font-extrabold uppercase tracking-tighter mb-4">Get 10% Off Your First Order</h2>
          <p className="text-gray-400 mb-10 max-w-md mx-auto text-lg font-medium">
            Join the Odiluxe inner circle for VIP early access to new collections and daily beauty inspiration.
          </p>
          <form className="flex flex-col sm:flex-row gap-0 max-w-xl mx-auto shadow-2xl">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-6 py-5 bg-white text-dark focus:outline-none placeholder-gray-500 font-bold"
              required
            />
            <button 
              type="submit"
              className="bg-gray-200 hover:bg-gray-300 text-dark font-extrabold px-10 py-5 transition-colors uppercase tracking-widest text-sm"
            >
              Sign Up
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
