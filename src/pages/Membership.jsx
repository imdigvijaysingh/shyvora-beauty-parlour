import React from "react";
import { Check, Star, Diamond, Crown } from "lucide-react";
import { Button } from "../components/ui/Button";
import BottomCTA from "../components/layout/BottomCTA";

const TIERS = [
  {
    name: "Classic Glow",
    price: "₹4,999",
    period: "/ month",
    icon: Star,
    description: "Perfect for routine maintenance and essential care.",
    features: [
      "2 Basic Facials per month",
      "1 Hair Spa session",
      "Basic Manicure & Pedicure",
      "10% off on additional services",
      "Priority booking (48h advance)",
    ],
    popular: false,
    buttonStyle:
      "variant='outline' className='w-full border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all'",
  },
  {
    name: "Signature Glamour",
    price: "₹12,499",
    period: "/ month",
    icon: Diamond,
    description:
      "Our most popular tier for the modern woman who loves to shine.",
    features: [
      "2 Advanced Skin Treatments",
      "Unlimited Blowouts",
      "Gel Manicure & Spa Pedicure",
      "1 Signature Body Massage",
      "20% off on additional services",
      "Priority booking (24h advance)",
      "Complimentary consultation",
    ],
    popular: true,
    buttonStyle:
      "className='w-full bg-parlor-burgundy hover:bg-pink-900 text-white transition-all'",
  },
  {
    name: "VIP Elite",
    price: "₹24,999",
    period: "/ month",
    icon: Crown,
    description: "The ultimate luxury experience with complete VIP access.",
    features: [
      "Weekly Advanced Treatments",
      "Unlimited Styling & Blowouts",
      "Unlimited Nail Care Services",
      "2 Signature Body Massages",
      "Bridal prep discount (30%)",
      "Same-day priority booking",
      "Private VIP room access",
      "Complimentary champagne",
    ],
    popular: false,
    buttonStyle:
      "className='w-full bg-gray-900 hover:bg-black text-white transition-all'",
  },
];

export default function Membership() {
  return (
    <div className="fade-in pt-[88px]">
      {/* Page Header */}
      <section className="bg-parlor-burgundy py-16 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-parlor-gold/10 rounded-full mix-blend-screen filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full mix-blend-screen filter blur-2xl"></div>

        <div className="container mx-auto px-5 max-w-4xl relative z-10 slide-up">
          <span className="text-parlor-gold font-bold tracking-widest uppercase text-sm mb-4 block">
            Save Money. Live Beautifully.
          </span>
          <h1 className="text-3xl md:text-5xl font-serif mb-2 text-[#e7b1b6]">
            Membership Plans
          </h1>
          <p className="text-gray-300 text-sm md:text-lg max-w-5xl mx-auto">
            Exclusive benefits, priority booking, and significant savings.
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-12 bg-parlor-offwhite">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8 md:gap-6 lg:gap-10 shadow rounded">
            {TIERS.map((tier, idx) => (
              <div
                key={idx}
                className={`relative bg-white rounded-3xl p-8 flex flex-col h-full shadow-lg transition-transform duration-300 hover:-translate-y-2 ${
                  tier.popular
                    ? "border-2 border-parlor-gold scale-105 md:-mt-8 shadow-2xl z-10"
                    : "border border-gray-100"
                }`}
              > 
                {tier.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-parlor-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${tier.popular ? "bg-parlor-gold/20" : "bg-gray-100"}`}
                  >
                    <tier.icon
                      className={`w-7 h-7 ${tier.popular ? "text-parlor-gold" : "text-gray-600"}`}
                    />
                  </div>
                  <h3 className="text-2xl font-serif text-gray-900 mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-6 min-h-[40px]">
                    {tier.description}
                  </p>
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold text-gray-900">
                      {tier.price}
                    </span>
                    <span className="text-gray-500 ml-2">{tier.period}</span>
                  </div>
                </div>

                <div className="flex-grow">
                  <ul className="space-y-4 mb-8">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start">
                        <Check className="w-5 h-5 text-parlor-gold shrink-0 mr-3 mt-0.5" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto">
                  {tier.popular ? (
                    <Button
                      size="lg"
                      className="w-full bg-parlor-burgundy hover:bg-pink-900 text-white transition-all shadow-md"
                    >
                      Choose Signature
                    </Button>
                  ) : (
                    <Button
                      size="lg"
                      variant={idx === 0 ? "outline" : "default"}
                      className={`w-full transition-all ${idx === 2 ? "bg-gray-900 hover:bg-black text-white" : ""}`}
                    >
                      Choose {tier.name.split(" ")[0]}
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <BottomCTA
        title="Need Help Choosing?"
        subtitle="Contact our concierge team for a personalized recommendation based on your beauty goals."
        buttonText="Contact Us"
      />
    </div>
  );
}
