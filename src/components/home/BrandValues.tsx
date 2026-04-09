import { ShieldCheck, Users, Star, Truck } from "lucide-react";

const values = [
  {
    icon: <ShieldCheck className="w-8 h-8 mb-4 text-dark mx-auto" strokeWidth={1.5} />,
    title: "Dermatologist Approved",
    description: "Clinically tested formulas proven to be gentle and effective."
  },
  {
    icon: <Users className="w-8 h-8 mb-4 text-dark mx-auto" strokeWidth={1.5} />,
    title: "Used by 50,000+ Customers",
    description: "Join the global community transforming their daily routines."
  },
  {
    icon: <Star className="w-8 h-8 mb-4 text-dark mx-auto" strokeWidth={1.5} />,
    title: "4.8★ Average Rating",
    description: "Thousands of 5-star reviews from real, verified buyers."
  },
  {
    icon: <Truck className="w-8 h-8 mb-4 text-dark mx-auto" strokeWidth={1.5} />,
    title: "Global Express Delivery",
    description: "Free international shipping on all orders over $50."
  }
];

export default function BrandValues() {
  return (
    <section className="bg-white py-20 border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 sm:gap-8 divide-none md:divide-x divide-gray-100">
          {values.map((val, idx) => (
            <div key={idx} className="flex flex-col text-center px-4">
              {val.icon}
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-dark mb-3">
                {val.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[220px] mx-auto">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
